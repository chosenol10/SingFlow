const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const path=require('node:path')
const assert=require('node:assert/strict')

async function check(){
  const browser=await chromium.launch({channel:'msedge',args:['--use-fake-device-for-media-stream']})
  try{
    const page=await browser.newPage({offline:true})
    await page.goto(pathToFileURL(path.resolve(__dirname,'../PROTOTYPE/phrase.html')).href)
    for(const speed of [.5,.75,1]){
      const result=await page.evaluate(async rate=>{
        const fs=48000
        // Render the actual page's two scheduled cycles with no speaker or microphone.
        const audio=new OfflineAudioContext(1,Math.ceil((12/rate+.1)*fs),fs)
        window.AudioContext=function(){return Object.assign(audio,{resume:async()=>{}})}
        document.querySelector('#sample-speed').value=String(rate)
        document.querySelector('#loop-sample').checked=true
        await document.querySelector('#sample').onclick()
        clearInterval(audio.timer)
        const pcm=(await audio.startRendering()).getChannelData(0)
        const index=t=>Math.round((.03+t/rate)*fs)
        const cycles=[]
        for(const base of [0,6]){
          const hz=[.5,1.55,2.3,3.5,5.3].map(t=>{
            const mid=index(base+t),edges=[]
            for(let i=mid-9600;i<mid+9600;i++)
              if(pcm[i]<=0&&pcm[i+1]>0)edges.push(i)
            return fs*(edges.length-1)/(edges.at(-1)-edges[0])
          })
          const silent=pcm.subarray(index(base+4.41),index(base+4.59)).every(x=>x===0)
          cycles.push({hz,silent})
        }
        return cycles
      },speed)
      console.log(JSON.stringify({speed,result}))
      for(const cycle of result){
        assert.ok(cycle.silent)
        for(const [i,f] of [261.626,311.127,349.228,293.665,329.628].entries())
          assert.ok(Math.abs(cycle.hz[i]-f)<.1)
      }
      await page.reload()
    }
  }finally{await browser.close()}
}
check().catch(error=>{console.error(error);process.exitCode=1})
