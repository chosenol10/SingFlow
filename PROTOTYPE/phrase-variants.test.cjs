'use strict'
const { chromium } = require('playwright')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '../test-results/swarm05/06')
fs.mkdirSync(root, { recursive: true })
const dir = fs.mkdtempSync(path.join(root, 'edge-'))
console.log(dir)
const hashes = () => Object.fromEntries(['phrase.html','phrase.js','compare.js','lab/pitch.cjs',
  'lab/evaluate.cjs','lab/take-contract.cjs','phrase-variants.test.cjs'].map(file =>
  [file, require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(__dirname,file))).digest('hex')]))
// Hand-calculated signed offsets. No imports from the scoring pipeline.
const cases = [
  ['bay',1,'raise',-90,-35,'Giảm 55','đúng hướng'],
  ['rest',3,'lower',90,35,'Giảm 55','đúng hướng'],
  ['wrong',1,'lower',-90,-35,'Giảm 55','chưa khớp'],
  ['worse',3,'lower',80,115,'Tăng 35','Chưa đạt'],
  ['below',3,'lower',90,71,'Giảm 19','Chưa đạt'],
  ['above',3,'lower',90,69,'Giảm 21','đúng hướng'],
  ['partial',1,'raise',-90,-35,'Thiếu dữ liệu','Chưa đủ giọng']
]
const log = { utc:new Date().toISOString(), node:process.version, os:require('node:os').release(),
  playwright:require('playwright/package.json').version, before:hashes(), runs:[] }

async function run(browser, [id,word,direction,a,b,change,verdict]) {
  const r = { id,word,direction,a,b,change,verdict,events:[],errors:[] }
  log.runs.push(r)
  const p = await browser.newPage({offline:true,viewport:{width:390,height:844}})
  p.setDefaultTimeout(12500)
  p.on('pageerror', e=>r.errors.push(e.message))
  p.on('request', req=>{ if (!req.url().startsWith('file:')) r.errors.push('external request') })
  try {
    await p.addInitScript(()=>{
      window.qaTracks=[]
      navigator.mediaDevices.getUserMedia=async()=>{
        const ctx=new AudioContext({sampleRate:48000})
        const dest=ctx.createMediaStreamDestination()
        await ctx.resume()
        const t=ctx.currentTime+2
        for(const [from,to,hz] of window.signal){
          const osc=ctx.createOscillator()
          osc.frequency.value=hz
          osc.connect(dest)
          osc.start(t+from)
          osc.stop(t+to)
        }
        const track=dest.stream.getAudioTracks()[0]
        track.getSettings=()=>({deviceId:'qa05'})
        const stop=track.stop.bind(track)
        track.stop=()=>{stop();ctx.close()}
        qaTracks.push(track)
        return dest.stream
      }
    })
    await p.goto(pathToFileURL(path.join(__dirname,'phrase.html')).href)
    for(const [i,cents] of [a,b].entries()){
      if(i){
        assert.ok(await p.isDisabled('#start'))
        await p.selectOption('#word',String(word))
        await p.selectOption('#direction',direction)
      }
      const notes=word===3?[[4.6,6,329.627557]]:[[1.1,2,311.126984],[2,2.6,349.228231]]
      if(id==='partial' && i) notes.shift()
      const signal=notes.map(([x,y,hz])=>[x,y,hz*2**(cents/1200)])
      await p.evaluate(s=>{window.signal=s},signal)
      await p.click('#start')
      await p.getByText('Dừng mic',{exact:true}).waitFor()
      const states=()=>p.evaluate(()=>qaTracks.map(t=>t.readyState))
      const e={signal,live:await states(),ui:[]}
      r.events.push(e)
      assert.equal(e.live.at(-1),'live')
      for(const note of word===1?['Mi♭ 4','Fa 4']:['Lấy hơi','Mi 4']){
        await p.waitForFunction(n=>document.querySelector('#note').textContent.includes(n),note)
        await p.waitForTimeout(60)
        const ui=await p.evaluate(()=>({word:document.querySelector('[aria-current]')?.textContent??null,
          note:document.querySelector('#note').textContent,cue:document.querySelector('#cue').textContent}))
        e.ui.push(ui)
        assert.equal(ui.word,note==='Lấy hơi'?null:word===1?'bay':'đồi')
        if(note==='Lấy hơi')assert.equal(ui.cue,'Nghỉ')
      }
      await p.getByText('Hết câu',{exact:true}).waitFor()
      e.end=await states()
      assert.deepEqual(e.end,Array(i+1).fill('ended'))
    }
    r.result=await p.innerText('#result')
    r.metrics=await p.locator('#metrics strong').allTextContents()
    const headline=await p.innerText('#headline')
    const message=await p.innerText('#verdict')
    await p.screenshot({path:path.join(dir,id+'.png'),fullPage:true})
    assert.ok(headline.startsWith(word===1?'bay · ':'đồi · '),headline)
    assert.ok(message.includes(verdict),message)
    assert.equal(r.metrics.length,2)
    assert.ok(Math.abs(parseFloat(r.metrics[0])-Math.abs(a))<1)
    if(id==='partial'){
      assert.ok(headline.includes(change))
      assert.equal(r.metrics[1],'—')
    }else{
      assert.ok(Math.abs(parseFloat(r.metrics[1])-Math.abs(b))<1)
      const [label,delta]=change.split(' ')
      assert.ok(headline.includes(label) && Math.abs(parseFloat(headline.split(label)[1])-Number(delta))<1,headline)
    }
    assert.deepEqual(r.errors,[])
    r.status='PASS'
  }catch(err){
    r.status='FAIL'
    r.failure=err.stack
    process.exitCode=1
  }finally{
    console.log(id,r.status,r.result,r.failure)
    await p.close()
  }
}
async function main(){
  const browser=await chromium.launch({channel:'msedge',headless:true,args:['--use-fake-device-for-media-stream']})
  log.edge=browser.version()
  try{
    for(let i=0;i<cases.length;i+=3)await Promise.all(cases.slice(i,i+3).map(c=>run(browser,c)))
  }finally{await browser.close()}
}
main().catch(e=>{log.failure=e.stack;process.exitCode=1}).finally(()=>{
  log.after=hashes()
  log.stable=JSON.stringify(log.before)===JSON.stringify(log.after)
  if(!log.stable)process.exitCode=1
  log.exitCode=process.exitCode||0
  fs.writeFileSync(path.join(dir,'run.json'),JSON.stringify(log,null,2))
})
