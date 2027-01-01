'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const {createHash} = require('node:crypto')
const {pathToFileURL} = require('node:url')
const {chromium} = require('playwright')
const base = require('./pitch.cjs').estimatePitch
const candidate = require('./pitch-candidate.cjs').estimatePitch
const rate = 48000, size = 2048
const frequency = midi => 440 * 2 ** ((midi - 69) / 12)
const first = frequency(63), second = frequency(65)
const labels = ['plain','strong2','weak','weakNoise','missing','vibrato','silence','bay','bayWeak','upper']
function build(name, index) {
  const center = name.startsWith('bay') ? 2000 + index - 24 : index * 9
  const phase0 = index * 2 * Math.PI / 48
  let phase = phase0, seed = 5005 + index
  const f = ms => name.startsWith('bay') ? (ms < 2000 ? first : second)
    : name === 'vibrato' ? first * 2 ** (50 * Math.sin(ms * Math.PI / 100) / 1200)
    : name === 'upper' ? first * 2 : first
  const samples = Float32Array.from({length:size}, (_, i) => {
    const ms = center + (i - size / 2) / 48
    const a = Math.sin(phase), b = Math.sin(2 * phase)
    const c = Math.sin(3 * phase)
    phase += 2 * Math.PI * f(ms) / rate
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0
    const noise = (seed / 2 ** 32 - 0.5) * 0.02
    switch (name) {
      case 'silence': return 0
      case 'strong2': return 0.1*a + 0.4*b
      case 'weakNoise': return 0.01*a + 0.4*b + noise
      case 'weak': case 'bayWeak': return 0.01*a + 0.4*b
      case 'missing': return 0.2*b + 0.1*c
      case 'upper': return 0.4*a
      default: return 0.25*a + 0.125*b + 0.075*c
    }
  })
  return {center, samples, target:name === 'silence' ? null : f(center)}
}
function score(rows, key) {
  const errors = rows.filter(r => r.target && r[key]).map(r => Math.abs(1200*Math.log2(r[key]/r.target))).sort((a,b)=>a-b)
  return {correct:errors.filter(e=>e<=50).length + rows.filter(r=>!r.target && r[key]===null).length,
    octave:errors.filter(e=>Math.abs(e-1200)<=50).length,
    missing:rows.filter(r=>r.target && r[key]===null).length,
    p95:errors[Math.ceil(errors.length*.95)-1] ?? null}
}
function hashes() {
  return Object.fromEntries(['pitch.cjs','pitch-candidate.cjs','phrase-benchmark.cjs','../phrase.js','../phrase.html','../compare.js'].map(file=>
    [file,createHash('sha256').update(fs.readFileSync(path.join(__dirname,file))).digest('hex')]))
}
async function main() {
  const before = hashes()
  const parent = path.resolve(__dirname,'../../test-results/swarm05/05')
  fs.mkdirSync(parent,{recursive:true})
  const dir = fs.mkdtempSync(path.join(parent,'run-'))
  console.log(dir)
  const browser = await chromium.launch({channel:'msedge',args:['--use-fake-device-for-media-stream']})
  try {
    const page = await browser.newPage({offline:true,permissions:[]})
    await page.goto(pathToFileURL(path.resolve(__dirname,'../phrase.html')).href)
    const timeline = await page.evaluate(()=>[starts[1], starts[2], ends[2], pitches[1], pitches[2],syllables[1],syllables[2]])
    assert.deepEqual(timeline,[1100,2000,2600,63,65,1,1])
    const results = {}
    for (const name of labels) {
      const frames = Array.from({length:48},(_,i)=>build(name,i))
      const edge = await page.evaluate(frames => frames.map(x=>estimatePitch(Float32Array.from(x),48000)),
        frames.map(x=>Array.from(x.samples)))
      const rows = frames.map(({center,target,samples},i)=>{
        const hz = base(samples,rate)
        assert.ok(hz===edge[i] || (hz && edge[i] && Math.abs(hz-edge[i])<1e-6))
        return {center,target,base:hz,candidate:candidate(samples,rate),edge:edge[i]}
      })
      const summary = {base:score(rows,'base'),candidate:score(rows,'candidate')}
      results[name] = {summary,rows}
      console.log(name,JSON.stringify(summary))
    }
    const after = hashes()
    assert.deepEqual(after,before)
    const report = {before,after,node:process.version,edge:browser.version(),playwright:require('playwright/package.json').version,
      os:require('node:os').release(),timeline,rate,size,results}
    fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(report,null,2))
    for (const name of labels) assert.ok(results[name].summary.candidate.correct>=results[name].summary.base.correct,name)
    assert.ok(results.weak.summary.candidate.correct>results.weak.summary.base.correct)
  } finally {await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
