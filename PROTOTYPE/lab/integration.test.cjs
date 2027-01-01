const {test} = require('node:test')
const assert = require('node:assert/strict')
const {measureTake,evaluate} = require('./evaluate.cjs')
const cases = require('../../docs/qa/two-takes.test.cjs')
for(const item of cases) test('integrated '+item.id,()=>{
  assert.equal(evaluate(item),item.expected)
})
for (const rate of [44100,48000]) test('PCM to correction '+rate,()=>{
  function take(cents) {
    const targetHz=220
    const freq=targetHz*2**(cents/1200)
    const pcm=Float32Array.from({length:Math.round(rate*.046)},(_,i)=>
      cents===null?0:Math.sin(2*Math.PI*freq*i/rate)*.3)
    return measureTake('demo/v1/phrase1/word2',[{pcm,targetHz}],rate)
  }
  const first=take(-90), second=take(-35)
  assert.ok(Math.abs(first.bins[0]+90)<1 && Math.abs(second.bins[0]+35)<1)
  assert.equal(evaluate({first,second,direction:'raise'}),'improved')
  assert.equal(evaluate({first,second:take(null),direction:'raise'}),'insufficient')
  assert.throws(()=>measureTake('x',[{targetHz:0}],rate),RangeError)
})
