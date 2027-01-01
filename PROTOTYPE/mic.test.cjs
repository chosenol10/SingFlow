const {chromium}=require('playwright')
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
async function main(){
 const dir=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'sf-tone-'))
 const file=path.join(dir,'test.wav')
 const rate=48000, size=rate*2*5
 const wav=Buffer.alloc(44+size)
 wav.write('RIFF');wav.writeUInt32LE(size+36,4);wav.write('WAVEfmt ',8)
 wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22)
 wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*2,28);wav.writeUInt16LE(2,32)
 wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(size,40)
 for(let i=0;i<size/2;i++)wav.writeInt16LE(Math.round(9000*Math.sin(2*Math.PI*220*i/rate)),44+i*2)
 fs.writeFileSync(file,wav)
 const browser=await chromium.launch({channel:'msedge',args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-file-for-fake-audio-capture='+file]})
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},offline:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('network')})
  p.setDefaultTimeout(6000)
  await p.goto(pathToFileURL(path.join(__dirname,'mic.html')).href)
  assert.equal(await p.evaluate(()=>typeof estimatePitch),'function')
  await p.click('#play')
  await p.waitForFunction(()=>session===null)
  for(const [note,cue] of [['57','Đúng cao độ'],['60','Nâng giọng'],['54','Hạ giọng']]){
   await p.selectOption('#target',note)
   await p.click('#start')
   await p.waitForFunction(c=>document.querySelector('#cue').innerText.includes(c),cue)
   console.log(cue,await p.innerText('#hz'))
   assert.ok(Math.abs(parseFloat(await p.innerText('#hz'))-220)<2)
   await p.evaluate(()=>{window.track=session.stream.getAudioTracks()[0]})
   if(note==='57'){
    await p.waitForTimeout(900)
    fs.mkdirSync('test-results/screenshots',{recursive:true})
    await p.screenshot({path:'test-results/screenshots/mic-virtual.png'})
   }
   if(note==='54')await p.evaluate(()=>window.dispatchEvent(new Event('pagehide')))
   else await p.click('#start')
   assert.equal(await p.evaluate(()=>track.readyState),'ended')
  }
  await p.evaluate(()=>{navigator.mediaDevices.getUserMedia=()=>Promise.reject(new DOMException('denied','NotAllowedError'))})
  await p.click('#start')
  await p.getByText(/Mic chưa được phép/).waitFor()
  assert.deepEqual(errors,[])
  console.log('PASS Edge virtual input, stop, pagehide, denied, offline')
 }finally{await browser.close();fs.unlinkSync(file);fs.rmdirSync(dir)}
}
main().catch(e=>{console.error(e);process.exitCode=1})
