'use strict'
const {chromium}=require('playwright')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'../..'),out=fs.mkdtempSync(path.join(root,'test-results/swarm05/09/run-'))
const files=['phrase.html','phrase.js','compare.js','lab/pitch.cjs','lab/evaluate.cjs','lab/take-contract.cjs']
const hashes=()=>files.map(f=>[f,require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,'PROTOTYPE',f))).digest('hex')])
async function main(){
const before=hashes()
const b=await chromium.launch({channel:'msedge',args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']})
try{
 console.log(new Date().toISOString(),path.basename(out),process.version,b.version(),require('playwright/package.json').version,before)
 const p=await b.newPage({offline:true,viewport:{width:390,height:844}})
 p.setDefaultTimeout(4000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(require('node:url').pathToFileURL(path.join(root,'PROTOTYPE/phrase.html')).href)
 await p.evaluate(()=>{
 window.pair=(mode)=>{
 resetPair()
 wordSelect.value='0';directionSelect.value='lower'
 const build=second=>{
 const bins=Array(600).fill(null)
 for(let i=0;i<110;i++){
 const miss=mode==='gap'&&(second?i<44:i>=66)
 if(!miss&&!(second&&mode==='silent'))bins[i]=mode==='round'?(second?60.04:80):i<55?100:10
 }
 return {input:second&&mode==='route'?'b':'a',bins,token:Symbol()}
 }
 comparePair(build(false),build(true))
 return [el('result').hidden,el('headline').innerText,el('metrics').innerText,el('verdict').innerText,el('status').innerText]
 }
 })
 for(const mode of ['same','gap','round','silent','route']){
 const r=await p.evaluate(m=>window.pair(m),mode)
 console.log(mode,r)
 if(mode==='route')assert.equal(r[0],true)
 if(mode==='silent')assert.match(r[1],/Thiếu/)
 if(mode==='same')assert.match(r[1],/Không đổi/)
 if(mode==='gap'||mode==='round')await p.screenshot({path:path.join(out,mode+'.png'),fullPage:true})
 }
 await p.evaluate(()=>resetPair())
 await p.click('#start')
 await p.waitForFunction(()=>session?.stream)
 console.log('late',await p.evaluate(()=>{
 const s=session;window.tr=s.stream.getAudioTracks()[0]
 const before=s.elapsed
 const until=performance.now()+2350
 while(performance.now()<until){}
 tick(s)
 return {before,after:s.elapsed,empty:s.bins.slice(0,Math.floor(s.elapsed/10)).every(x=>x===null)}
 }))
 await p.evaluate(()=>tr.dispatchEvent(new Event('mute')))
 const lost=await p.evaluate(()=>[tr.readyState,!!session,!!previous,el('result').hidden,el('status').innerText])
 console.log('mute',lost)
 assert.deepEqual(lost.slice(0,4),['ended',false,false,true])
 assert.deepEqual(errors,[])
 assert.deepEqual(hashes(),before)
 console.log('controls OK, findings require review')
}finally{await b.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
