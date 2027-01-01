const {chromium} = require('playwright')
const assert = require('node:assert/strict')
const {resolve} = require('node:path')
const {pathToFileURL} = require('node:url')
const fs = require('node:fs')

async function test(){
  const browser = await chromium.launch({channel:'msedge',headless:true})
  try {
    const p = await browser.newPage({offline:true,viewport:{width:390,height:844}})
    const errors=[], requests=[]
    p.setDefaultTimeout(3000)
    p.on('pageerror', e=>errors.push(e.message))
    p.on('request', r=>{if(/^https?:/.test(r.url())) requests.push(r.url())})
    await p.addInitScript(()=>{
      window.micCalls=0
      navigator.mediaDevices.getUserMedia=()=>{window.micCalls++;throw Error('Unexpected mic')}
      const resume=AudioContext.prototype.resume
      let failed=false
      AudioContext.prototype.resume=function(){
        if(!failed){failed=true;return Promise.reject(Error('test denial'))}
        return resume.call(this)
      }
    })
    console.log(new Date().toISOString(),browser.version(),process.version)
    await p.goto(pathToFileURL(resolve('PROTOTYPE/index.html')).href)
    const click=name=>p.getByRole('button',{name}).click()
    await click(/Tập từ đầu/)
    await click(/Nghe mẫu/)
    await p.getByText('Không phát được âm thanh').waitFor()
    await click(/Thử lại/)
    await p.locator('#pause').waitFor()
    console.log('P01 PASS rejected resume and retry')
    await p.waitForFunction(()=>t>150)
    await p.evaluate(()=>context.suspend())
    await p.getByRole('button',{name:'Tiếp tục'}).waitFor()
    assert.equal(await p.evaluate(()=>sources.length),0)
    await click(/Tiếp tục/)
    await p.waitForFunction(()=>context.state==='running'&&!paused&&t>250)
    console.log('P05 PASS interrupted audio pauses and resumes on request')
    for(let i=0;i<3;i++)await click(/Phát lại/)
    await p.waitForFunction(()=>t>300)
    await click(/Tạm dừng/)
    const time=await p.evaluate(()=>t)
    await p.waitForTimeout(250)
    assert.equal(await p.evaluate(()=>t),time)
    assert.equal(await p.evaluate(()=>sources.length),0)
    await click(/Tiếp tục/)
    await p.waitForFunction(()=>t>1250)
    assert.equal(await p.locator('u').innerText(),'bay')
    fs.mkdirSync('test-results/screenshots',{recursive:true})
    await p.screenshot({path:'test-results/screenshots/playback.png'})
    console.log('P02 PASS replay x3, pause/resume and lyric')
    const delta=await p.evaluate(()=>{
      const before=context.currentTime, until=performance.now()+350
      while(performance.now()<until){}
      return new Promise(done=>requestAnimationFrame(()=>done([context.currentTime-before,Math.abs(t-position())])))
    })
    console.log('P03 audio clock elapsed seconds, display delta ms',delta)
    assert.ok(delta[0]>.2 && delta[1]<50)
    await p.waitForFunction(()=>page==='setup',null,{timeout:7500})
    assert.deepEqual(await p.evaluate(()=>[sources.length,window.micCalls]),[0,0])
    assert.deepEqual(errors,[])
    assert.deepEqual(requests,[])
    console.log('P03 PASS playback ended, no mic, no HTTP or page errors')
    const levels=await p.evaluate(async()=>{
      const rate=48000
      await context.close()
      context=new OfflineAudioContext(1,rate*7,rate)
      t=0
      schedule()
      const pcm=(await context.startRendering()).getChannelData(0)
      return [.4,1.4,2.3,3,4.5,5,6.3].map(sec=>{
        const start=Math.round((sec+.025)*rate)
        return Math.max(...pcm.slice(start,start+2400).map(Math.abs))
      })
    })
    levels.forEach((level,i)=>assert.ok([4,6].includes(i)?level===0:level>.06&&level<.08))
    console.log('P04 PASS offline PCM peak levels',levels)
  } finally {await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
