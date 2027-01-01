'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const { estimatePitch } = require('./pitch.cjs')

test('phrase scoring drops ambiguous octaves but keeps a pure upper note',()=>{
  for(const [low,expected] of [[0,440],[.004,null],[.008,null],[.02,220]]){
    const pcm=Float32Array.from({length:2048},(_,i)=>{
      const p=2*Math.PI*220*i/48000
      return low*Math.sin(p)+.8*Math.sin(2*p)
    })
    const hz=estimatePitch(pcm,48000,true)
    if(expected===null)assert.equal(hz,null)
    else assert.ok(hz!==null&&Math.abs(hz-expected)<2,hz)
  }
})

test('weak fundamental survives a dominant second harmonic without halving a pure tone',()=>{
  for(const rate of [44100,48000]){
    for(const fundamental of [0,.01]){
      const pcm=Float32Array.from({length:2048},(_,i)=>{
        const phase=2*Math.PI*220*i/rate
        return fundamental*Math.sin(phase)+.4*Math.sin(2*phase)
      })
      assert.ok(Math.abs(estimatePitch(pcm,rate)-(fundamental?220:440))<2)
    }
  }
})

test('coherent weak fundamental survives seeded noise',()=>{
  let seed=705
  for(const fundamental of [0,.01]){
    for(let frame=0;frame<20;frame++){
      const pcm=Float32Array.from({length:2048},(_,i)=>{
        seed=(Math.imul(1664525,seed)+1013904223)>>>0
        const phase=2*Math.PI*261.626*(i+480*frame)/48000
        return fundamental*Math.sin(phase)+.4*Math.sin(2*phase)+.02*(seed/2**32-.5)
      })
      assert.ok(Math.abs(estimatePitch(pcm,48000)-(fundamental?261.626:523.252))<2)
    }
  }
})

function median(sorted) {
  const m = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[m] : (sorted[m - 1] + sorted[m]) / 2
}

for (const rate of [44100, 48000]) {
  const length = Math.round(rate * 0.046)
  for (const hz of [110, 220, 440, 880]) {
    test(`T01 ${rate} Hz PCM / ${hz} Hz`, t => {
      const pcm = Float32Array.from({ length: rate * 3 },
        (_, i) => 0.5 * Math.sin(2 * Math.PI * hz * i / rate))
      const errors = []
      let count = 0
      for (let i = rate / 5; i + length <= pcm.length; i += rate / 100) {
        count++
        const pitch = estimatePitch(pcm.subarray(i, i + length), rate)
        if (pitch !== null) errors.push(Math.abs(1200 * Math.log2(pitch / hz)))
      }
      errors.sort((a, b) => a - b)
      t.diagnostic(JSON.stringify({rate, hz, count, voiced: errors.length,
        medianAbsCents: median(errors), maxAbsCents: errors.at(-1)}))
      assert.equal(errors.length, count)
      assert.ok(median(errors) < 15)
      assert.ok(errors.at(-1) < 15)
    })
  }

  test(`Dominant second harmonic / ${rate}`, t => {
    const tone = Float32Array.from({length}, (_, i) =>
      0.1 * Math.sin(440 * Math.PI * i / rate) + 0.8 * Math.sin(880 * Math.PI * i / rate))
    const hz = estimatePitch(tone, rate)
    t.diagnostic(JSON.stringify({rate, hz, cents: 1200 * Math.log2(hz / 220)}))
    assert.ok(Math.abs(1200 * Math.log2(hz / 220)) < 15)
  })

  test(`Quiet and DC / ${rate}`, () => {
    for (const value of [0, 0.25]) {
      assert.equal(estimatePitch(new Float32Array(length).fill(value), rate), null)
    }
  })

  test(`Seeded noise / ${rate}`, () => {
    let state = 42
    for (let n = 0; n < 100; n++) {
      const noise = Float32Array.from({length}, () => {
        state = (Math.imul(1664525, state) + 1013904223) >>> 0
        return state / 2 ** 32 - 0.5
      })
      assert.equal(estimatePitch(noise, rate), null)
    }
  })

  test(`Short and invalid frames / ${rate}`, () => {
    const tone = Float32Array.from({length}, (_, i) => Math.sin(880 * Math.PI * i / rate))
    for (const n of [0, 1, 128, Math.ceil(rate * 0.035) - 1]) {
      assert.equal(estimatePitch(tone.subarray(0, n), rate), null)
    }
    for (const invalid of [0, NaN, Infinity, -rate]) {
      assert.equal(estimatePitch(tone, invalid), null)
    }
    tone[length - 1] = NaN
    assert.equal(estimatePitch(tone, rate), null)
  })
}
