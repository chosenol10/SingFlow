'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const fs = require('node:fs')
const path = require('node:path')
const root = path.resolve(__dirname,'../../PROTOTYPE')
const read = file => fs.readFileSync(path.join(root,file),'utf8')

// Run the page scripts in HTML order. No browser permissions or hardware APIs.
function page(){
  const events = {}, elements = new Map()
  function element(){
    return {hidden:true,value:'',max:6000,append(){},add(){},replaceChildren(){},
      setAttribute(){},removeAttribute(){}}
  }
  function get(id){
    if(!elements.has(id)) elements.set(id,element())
    return elements.get(id)
  }
  const target={addEventListener(name,fn){events[name]=fn}}
  const ctx=vm.createContext({document:{...target,getElementById:get,
    createElement:element,querySelector:get},window:target,navigator:{mediaDevices:target},
    Option:class {},clearInterval})
  const run=code=>vm.runInContext(code,ctx)
  const scripts=Array.from(read('phrase.html').matchAll(/<script src="([^"]+)"/g),m=>m[1])
  assert.deepEqual(scripts,['lab/pitch.cjs','lab/evaluate.cjs','lab/take-contract.cjs','phrase.js','compare.js'])
  for(const file of scripts) vm.runInContext(read(file),ctx,{filename:file})
  run(`const originalEvaluate=evaluator.evaluate, calls=[]
    evaluator.evaluate=args=>{calls.push(args);return originalEvaluate(args)}`)
  get('word').value='1'
  get('direction').value='raise'
  return {run,get,events}
}
function take(cents,input='fake-a'){
  const bins=Array(600).fill(null)
  bins.fill(cents,110,260)
  return {bins,input,token:Symbol()}
}
function pair(a,b){
  const p=page()
  p.run('endAttempt')(a,true)
  p.run('endAttempt')(b,true)
  return p
}
test('two notes form one 150-bin word, excluding adjacent notes',()=>{
  const a=take(-90), b=take(-35)
  a.bins[109]=a.bins[260]=999
  a.bins.fill(-80,200,260)
  const {run,get}=pair(a,b)
  const bins=run('calls[0].first.bins')
  assert.deepEqual([...bins],[...Array(90).fill(-90),...Array(60).fill(-80)])
  assert.equal(run('calls[0].first.key'),'["may",1,"p1","w1"]')
  assert.match(get('verdict').textContent,/sát nốt/)
  assert.ok(!run('JSON.stringify(calls)').includes('fake-a'))
})
for(const n of [89,90])test('explicit missing frames, voiced '+n+'/150',()=>{
  const a=take(-90),b=take(-35)
  for(const s of [a,b])s.bins.fill(null,110+n,260)
  const {run,get}=pair(a,b)
  assert.equal(run('calls[0].second.bins.length'),150)
  assert.match(get('verdict').textContent,n===89?/Chưa đủ/:/sát nốt/)
})
test('sparse hole in both takes rejected before scoring',()=>{
  const {run}=page()
  const a=take(-90),b=take(-35)
  delete a.bins[200]; delete b.bins[200]
  assert.throws(()=>run('comparePair')(a,b),/Invalid cents/)
  assert.equal(run('calls.length'),0)
})
for(const input of ['', 'fake-b'])test('reject '+(input?'changed':'missing')+' mic',()=>{
  const {get,run}=pair(take(-90),take(-35,input))
  assert.match(get('status').textContent,/cùng mic/)
  assert.equal(run('previous'),null)
  assert.equal(run('calls.length'),0)
})
test('devicechange between attempts invalidates first even with reused default alias',()=>{
  const {run,events}=page()
  const finish=run('endAttempt')
  finish(take(-90,'default'),true)
  assert.ok(run('previous'))
  events.devicechange()
  assert.equal(run('previous'),null)
  finish(take(-35,'default'),true)
  assert.equal(run('calls.length'),0)
})
test('same alias without an event passes, physical identity remains unknown',()=>{
  assert.equal(pair(take(-90,'default'),take(-35,'default')).run('calls.length'),1)
})
test('diagnostic: deleting a slot by shifting loses timestamps before makeTake',()=>{
  const a=take(-90),b=take(-35)
  for(const s of [a,b])s.bins.splice(200,1)
  const {run}=pair(a,b)
  assert.equal(a.bins.length,599)
  assert.equal(run('calls.length'),1)
  assert.equal(run('calls[0].first.bins[149]'),null)
})
test('reject reusing one completed token',()=>{
  const {run}=page(),a=take(-90)
  assert.throws(()=>run('comparePair')(a,a),/Invalid tokens/)
  assert.equal(run('calls.length'),0)
})
test('stale tick ignored, current tick measures synthetic notes on each side of 2 s',()=>{
  const {run}=page()
  const s=run(`session={audio:{state:'running',sampleRate:48000},start:0,
    bins:Array(600).fill(null),samples:new Float32Array(2208)}`)
  const tick=run('tick')
  tick({get audio(){throw Error('stale read')}})
  for(const [ms,midi] of [[1995,63],[2005,65]]){
    s.audio.currentTime=(ms+23)/1000
    s.analyser={getFloatTimeDomainData(buf){
      const hz=440*2**((midi-69)/12)
      for(let i=0;i<buf.length;i++)buf[i]=.3*Math.sin(2*Math.PI*i*hz/48000)
    }}
    tick(s)
    const value=s.bins[Math.floor(ms/10)]
    assert.ok(Number.isFinite(value)&&Math.abs(value)<1)
  }
  assert.equal(s.bins.filter(Number.isFinite).length,2)
})
