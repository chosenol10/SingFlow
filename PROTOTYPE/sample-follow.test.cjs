const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const path=require('node:path')
const assert=require('node:assert/strict')

async function run(){
  const browser=await chromium.launch({channel:'msedge',args:['--use-fake-device-for-media-stream']})
  try{
    const page=await browser.newPage({offline:true,viewport:{width:320,height:568}})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
    await page.addInitScript(()=>{
      window.micCalls=0
      navigator.mediaDevices.getUserMedia=()=>{
        window.micCalls++
        throw new Error('Playback requested mic')
      }
      // Observe actual Web Audio scheduling without changing playback time.
      const start=OscillatorNode.prototype.start,stop=OscillatorNode.prototype.stop
      const nodes=new WeakMap()
      OscillatorNode.prototype.start=function(at){
        if(window.probe){
          const note={at,hz:this.frequency.value}
          nodes.set(this,note)
          probe.notes.push(note)
          probe.audio=this.context
        }
        return start.apply(this,arguments)
      }
      OscillatorNode.prototype.stop=function(at){
        if(nodes.has(this)&&Number.isFinite(at))nodes.get(this).end=at
        return stop.apply(this,arguments)
      }
      new MutationObserver(()=>{
        const q=window.probe
        if(!q?.audio)return
        const word=document.querySelector('#words [aria-current]')?.textContent??null
        if((q.changes.at(-1)?.word??null)!==word)
          q.changes.push({word,ms:1000*(q.audio.currentTime-q.notes[0].at)})
      }).observe(document,{attributes:true,subtree:true,attributeFilter:['aria-current']})
    })
    await page.goto(pathToFileURL(path.join(__dirname,'phrase.html')).href)
    await page.click('#sample')
    const word=text=>page.waitForFunction(t=>document.querySelector('#words [aria-current]')?.textContent===t,text)
    await word('Mây')
    await page.waitForFunction(()=>progress.value>=850)
    await page.locator('#pause-sample').focus()
    await page.evaluate(()=>{
      const until=sampleAudio.currentTime+.35
      while(sampleAudio.currentTime<until){}
      el('pause-sample').click()
    })
    await page.getByText('Tiếp tục mẫu',{exact:true}).waitFor()
    assert.equal(await page.evaluate(()=>document.activeElement.id),'pause-sample')
    await word('bay')
    const paused=await page.locator('progress').evaluate(node=>node.value)
    await page.waitForTimeout(300)
    assert.equal(await page.locator('progress').evaluate(node=>node.value),paused)
    assert.ok(await page.isDisabled('#start'))
    await page.click('#pause-sample')
    await word('bay')
    await word('qua')
    await page.waitForFunction(()=>sampleAudio&&progress.value>=4400&&progress.value<4600&&!document.querySelector('#words [aria-current]'))
    await word('đồi')
    await page.getByText(/Hết câu mẫu/).waitFor()
    assert.ok(await page.isEnabled('#start'))
    await page.click('#sample')
    await word('Mây')
    await page.click('#sample')
    assert.ok(await page.isHidden('#pause-sample'))
    assert.equal(await page.evaluate(()=>sampleAudio),null)
    await page.check('#loop-sample')
    await page.click('#sample')
    await word('đồi')
    await word('Mây')
    assert.ok(await page.isDisabled('#start'))
    await page.uncheck('#loop-sample')
    await page.getByText(/Hết câu mẫu/).waitFor()
    assert.equal(await page.evaluate(()=>sampleAudio),null)
    await slowPlayback(page,word)
    assert.equal(await page.evaluate(()=>micCalls),0)
    assert.deepEqual(errors,[])
    console.log('PASS pause/resume, lyrics, rest, completion, replay, loop, disable loop, no mic/network')
  }finally{await browser.close()}
}
async function slowPlayback(page,word){
  const speed=page.locator('#sample-speed')
  assert.equal(await speed.count(),1,'Expected one sample speed selector')
  assert.equal(await speed.inputValue(),'1')
  const checkLock=async locked=>assert.equal(await speed.isDisabled(),locked)
  const begin=async value=>{
    await checkLock(false)
    await speed.selectOption(value)
    await page.evaluate(()=>{window.probe={notes:[],changes:[]}})
    await page.click('#sample')
    await word('Mây')
    await checkLock(!await page.isChecked('#loop-sample'))
    assert.equal(await speed.inputValue(),value)
  }
  const finish=async(rate,cycles)=>{
    await page.getByText(/Hết câu mẫu/).waitFor({timeout:19000})
    await checkLock(false)
    assert.ok(await page.isEnabled('#start'))
    const {notes,changes}=await page.evaluate(()=>({notes:probe.notes,changes:probe.changes}))
    const timeline=[[0,'Mây'],[1100,'bay'],[2600,'qua'],[4400,null],[4600,'đồi']]
    const expected=[]
    for(let j=0;j<cycles;j++){
      for(const [ms,text] of timeline)expected.push([(6000*j+ms)/rate,text])
      const pitches=[261.626,311.127,349.228,293.665,329.628]
      for(const [i,ms] of [0,1100,2000,2600,4600].entries()){
        const note=notes[5*j+i]
        assert.ok(Math.abs((note.at-notes[0].at)*1000-(6000*j+ms)/rate)<1)
        const endMs=[1100,2000,2600,4400,6000][i]
        assert.ok(Math.abs((note.end-notes[0].at)*1000-(6000*j+endMs)/rate)<1)
        assert.ok(Math.abs(note.hz-pitches[i])<0.01)
      }
    }
    const duration=(notes[cycles*5-1].end-notes[0].at)*1000
    expected.push([cycles*6000/rate,null])
    assert.ok(Math.abs(duration-cycles*6000/rate)<1)
    assert.deepEqual(changes.map(x=>x.word),expected.map(x=>x[1]))
    const delta=changes.map((x,i)=>x.ms-expected[i][0])
    console.log({rate,cycles,duration,deltaMs:delta.map(x=>+x.toFixed(2))})
    assert.ok(delta.every(x=>Math.abs(x)<50),'DOM transition outside 50 ms')
  }
  await page.uncheck('#loop-sample')
  await begin('0.5')
  await finish(.5,1)
  await page.check('#loop-sample')
  await begin('0.75')
  await word('bay')
  await page.click('#pause-sample')
  await page.getByText('Tiếp tục mẫu',{exact:true}).waitFor()
  await checkLock(true)
  const position=()=>page.locator('progress').evaluate(n=>n.value)
  const frozen=await position()
  await page.waitForTimeout(300)
  assert.equal(await position(),frozen)
  assert.equal(await page.locator('#words [aria-current]').innerText(),'bay')
  await page.click('#pause-sample')
  await word('qua')
  await checkLock(false)
  await word('đồi')
  await word('Mây')
  await page.uncheck('#loop-sample')
  await checkLock(true)
  await finish(.75,2)
  await page.check('#loop-sample')
  await begin('1')
  await word('bay')
  await speed.selectOption('0.5')
  await word('Mây')
  assert.ok(await page.isChecked('#loop-sample'))
  assert.ok(await position()<1100)
  const restarted=await page.evaluate(()=>probe.notes.slice(-10))
  assert.equal(restarted.length,10)
  assert.ok(Math.abs(restarted[5].at-restarted[0].at-12)<.001)
  await page.click('#sample')
  await page.uncheck('#loop-sample')
  await begin('0.75')
  await page.click('#sample')
  await checkLock(false)
  await begin('1')
  await finish(1,1)
  console.log('PASS slow loop, pause, speed lock, stop and return to 1x')
}
run().catch(e=>{console.error(e);process.exitCode=1})
