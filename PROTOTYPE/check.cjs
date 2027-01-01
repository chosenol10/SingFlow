const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true})
 try {
 const p=await browser.newPage()
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(pathToFileURL(__dirname+'/index.html').href)
 const click=name=>p.getByRole('button',{name,exact:true}).click({timeout:3000})
 for(const width of [320,390,430]){
 await p.setViewportSize({width,height:720})
 for(const size of [100,200]){
 await p.evaluate(size=>document.documentElement.style.fontSize=size+'%',size)
 for(const view of ['home','library','detail','setup','permission','denied','settings','progress','loading','error','practice','results']){
 const extra=await p.evaluate(view=>{
 if(view==='practice'){run('sing');toggle()}else show(view)
 return document.documentElement.scrollWidth-innerWidth
 },view)
 assert.equal(extra,0,view+' '+width+' '+size)
 }
 }}
 await p.evaluate(()=>{document.documentElement.style.fontSize='100%';show('home')})
 await click('Tập từ đầu　→');await click('▷　Nghe mẫu');await click('Tạm dừng');await click('Tiếp tục');await click('‹ Chuẩn bị')
 await click('Bắt đầu hát');await click('Từ chối');await click('‹ Quay lại');await click('Bắt đầu hát');await click('Cho phép')
 await p.setViewportSize({width:390,height:844})
 await p.evaluate(()=>{stop();t=3510;draw(t,index,true)})
 await p.screenshot({path:process.env.SINGFLOW_SCREENSHOT||__dirname+'/practice.png'})
 const checks=await p.evaluate(()=>{
 const advance=ms=>{stop();t=ms;tick(last)}
 advance(2100);let syllable=document.querySelector('u').textContent
 advance(4500);let rest=document.querySelector('#cue').textContent
 loop();advance(6000);let same=index;loop();advance(6000);advance(6000);advance(6000)
 let count=results.length
 scenario.selectedIndex=2;retry(2,.75,-2);advance(6000)
 return [syllable,rest,same,count,results[0].score,page,speed,key]
 })
 assert.deepEqual(checks,['bay','Nghỉ',0,4,null,'results',.75,-2])
 assert.deepEqual(errors,[])
 console.log('72 width checks + flow OK',checks)
 }finally{await browser.close()}
})()
