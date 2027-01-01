const {chromium}=require('playwright')
const path=require('node:path')
const fs=require('node:fs')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {once}=require('node:events')
const {serveMic}=require('../tools/serve-mic.cjs')

// Test a changing pitch through actual Web Audio nodes without a physical device.
async function main(){
  const out=fs.mkdtempSync(path.resolve('test-results/pair-'))
  const browser=await chromium.launch({channel:'msedge',args:['--use-fake-device-for-media-stream']})
  try{
    const p=await browser.newPage({offline:!origin,viewport:{width:390,height:844}})
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    p.on('request',r=>{if(origin?!r.url().startsWith(origin+'/'):!r.url().startsWith('file:'))errors.push('unexpected external request')})
    await p.addInitScript(()=>{
      window.tracks=[]
      navigator.mediaDevices.getUserMedia=async()=>{
        const ctx=new AudioContext(),osc=ctx.createOscillator()
        const dest=ctx.createMediaStreamDestination()
        osc.frequency.value=window.testHz
        if(window.testHz)osc.connect(dest)
        await ctx.resume()
        osc.start()
        const track=dest.stream.getAudioTracks()[0]
        track.getSettings=()=>({deviceId:'synthetic'})
        const stop=track.stop.bind(track)
        track.stop=()=>{stop();ctx.close()}
        window.tracks.push(track)
        return dest.stream
      }
    })
    await p.goto(origin?origin+'/phrase.html':pathToFileURL(path.resolve('PROTOTYPE/phrase.html')).href)
    await p.click('#sample')
    await p.waitForFunction(()=>sampleAudio===null)
    assert.equal(await p.evaluate(()=>tracks.length),0)
    async function sing(hz){
      await p.evaluate(f=>{window.testHz=f},hz)
      await p.click('#start')
      if(origin){
        await p.waitForFunction(()=>session?.capture)
        await p.evaluate(()=>{
          const until=performance.now()+2550
          while(performance.now()<until){}
        })
      }
      await p.waitForFunction(()=>session===null&&el('cue').textContent==='Hết câu',null,{timeout:12000})
      assert.equal(await p.evaluate(()=>tracks.at(-1).readyState),'ended')
    }
    for(const f of [261.63,0]){
      await sing(300)
      await p.selectOption('#word','0')
      await p.selectOption('#direction','lower')
      await sing(f)
      console.log(out,await p.innerText('#result'))
      if(f){
        assert.match(await p.innerText('#verdict'),/đúng hướng/)
        assert.match(await p.innerText('#headline'),/Giảm/)
        if(origin){
          const coverage=(await p.innerText('#metrics')).match(/Có giọng \d+%/g)
          assert.equal(coverage?.length,2)
          assert.ok(coverage.every(s=>Number(s.match(/\d+/)[0])>=95))
        }
      }else{
        assert.match(await p.innerText('#headline'),/Thiếu dữ liệu/)
        assert.equal(await p.locator('#metrics strong').last().textContent(),'—')
      }
      await p.screenshot({path:path.join(out,f?'better.png':'silent.png'),fullPage:true})
      assert.match(await p.locator('#common-coverage').textContent(),
        f?/Có giọng ở cả hai lượt trong [1-9]\d*%/:/Có giọng ở cả hai lượt trong 0%/)
      await p.click('#reset')
      assert.equal(await p.locator('#common-coverage').textContent(),'')
      assert.equal(await p.evaluate(()=>document.activeElement.id),'start')
      assert.equal(await p.locator('#headline').textContent(),'')
      assert.equal(await p.locator('#verdict').textContent(),'')
    }
    if(origin){
      // Drop one frame from a normally complete take, independent of voicing.
      await p.evaluate(()=>{window.testHz=300})
      await p.click('#start')
      await p.waitForFunction(()=>session?.capture)
      await p.evaluate(()=>{
        const port=session.capture.port
        const receive=port.onmessage
        let dropped=false
        port.onmessage=event=>{
          if(event.data.pcm&&!dropped){
            dropped=true
            event.data.pcm.fill(0)
            return
          }
          receive(event)
        }
      })
      await p.getByText(/Thiếu khung thu âm do gián đoạn kỹ thuật/).waitFor({timeout:12000})
      assert.equal(await p.evaluate(()=>tracks.at(-1).readyState),'ended')
      assert.ok(await p.locator('#result').isHidden())
      assert.equal(await p.evaluate(()=>previous),null)
      console.log('PASS dropped capture frame blocks scoring and ends the mic')
    }
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
}
let origin
async function run(){
  if(!process.argv.includes('--http'))return main()
  const server=serveMic()
  try{
    await once(server,'listening')
    origin='http://127.0.0.1:'+server.address().port
    await main()
  }finally{await new Promise(resolve=>server.close(resolve))}
}
run().catch(e=>{console.error(e);process.exitCode=1})
