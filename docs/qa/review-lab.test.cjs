'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const {estimatePitch} = require('../../PROTOTYPE/lab/pitch.cjs')
const {evaluate, measureTake} = require('../../PROTOTYPE/lab/evaluate.cjs')
const key = 'a/v1/p/s'
const compare = (a,b,k=key) => evaluate({
  first:{key:k,bins:a},second:{key:k,bins:b},direction:'lower'
})
const tone = (rate,hz,phase=0,amp=.4) => Float32Array.from(
  {length:Math.round(rate*.046)},(_,i)=>amp*Math.sin(2*Math.PI*hz*i/rate+phase))
test('C01 frozen inputs vs exported vectors',()=>{
  const rows = require('./two-takes.test.cjs')
  assert.equal(new Set(rows.map(x=>x.id)).size,27)
  assert.deepEqual(rows,require('../../test-results/swarm02/06/vectors.json'))
  assert.equal(new Set(rows.map(({first,second,direction})=>JSON.stringify([first,second,direction]))).size,27)
})
test('C02 independent median, coverage and threshold controls',()=>{
  assert.equal(compare([100,-200,51,0,99],[79,79,79,79,79]),'improved')
  assert.equal(compare([51,51,51,null,null],[31,31,31,null,null]),'improved')
  assert.equal(compare([51,51,null,null,null],[31,31,31,31,31]),'insufficient')
  assert.equal(compare([50],[30]),'not-eligible-word')
  assert.equal(compare([50.125],[30.25]),'too-small')
  assert.equal(compare([-90,10,90],[0,0,0]),'review')
})
for(const rate of [44100,48000]){
  test('C03 phase sweep '+rate,t=>{
    for(const hz of [80,81,333,999,1000,1100]){
      const values=Array.from({length:12},(_,n)=>estimatePitch(tone(rate,hz,n*Math.PI/6),rate))
      const errors=values.filter(Number.isFinite).map(v=>Math.abs(1200*Math.log2(v/hz)))
      t.diagnostic(JSON.stringify({hz,voiced:errors.length,maxCents:errors.length?Math.max(...errors):null,example:values.find(Number.isFinite)}))
      if([81,333,999].includes(hz)) assert.ok(errors.length===12 && Math.max(...errors)<15)
    }
  })
  test('C04 PCM coverage and malformed frames '+rate,()=>{
    const take = (hz,n)=>measureTake(key,Array.from({length:5},(_,i)=>({
      targetHz:200,pcm:tone(rate,hz,0,i<n?.4:0)
    })),rate)
    const first=take(210,3)
    assert.equal(evaluate({first,second:take(200,3),direction:'lower'}),'improved')
    assert.equal(evaluate({first,second:take(200,2),direction:'lower'}),'insufficient')
    for(const bad of [Infinity,NaN,-Infinity]){
      const pcm=tone(rate,200)
      pcm[10]=bad
      assert.equal(estimatePitch(pcm,rate),null)
      assert.throws(()=>measureTake(key,[{pcm,targetHz:bad}],rate),RangeError)
    }
  })
  test('C05 sensitivity at nominal 20 cents '+rate,t=>{
    const result=[]
    for(const targetHz of [110,220,440,880]){
      const take=c=>measureTake(key,[{targetHz,pcm:tone(rate,targetHz*2**(c/1200))}],rate)
      const first=take(80),second=take(60)
      result.push({targetHz,gain:first.bins[0]-second.bins[0],label:evaluate({first,second,direction:'lower'})})
    }
    t.diagnostic(JSON.stringify(result))
  })
}
// Proposed integration guards. A failing case records missing validation in the lab.
for(const [id,a,b,k] of [
  ['G01 blank identity',[90],[0],'   '],
  ['G02 mismatched target counts',[90,90,90],[0],key],
  ['G03 corrupt bins',[90,90,90,NaN,Infinity],[0,0,0,0,0],key]
]) test(id,()=>{
  let label
  try { label=compare(a,b,k) } catch(e) {
    if(e instanceof TypeError || e instanceof RangeError) return
    throw e
  }
  assert.notEqual(label,'improved')
})
test('G04 finite cents or rejected target',()=>{
  let take
  try { take=measureTake(key,[{targetHz:Number.MIN_VALUE,pcm:tone(48000,220)}],48000) }
  catch(e){ if(e instanceof RangeError) return; throw e }
  assert.ok(take.bins[0]===null || Number.isFinite(take.bins[0]),String(take.bins[0]))
})
