'use strict'

const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const {pathToFileURL} = require('node:url')
const {createHash} = require('node:crypto')
const {chromium} = require('playwright')
const {estimatePitch} = require('./pitch.cjs')

const root = path.resolve(__dirname, '../..')
const seed = 42005
const size = 4096
function randomSource() {
  let n = seed
  return () => ((n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 2 ** 32)
}
const cases = [
  ['harmonics', 220], ['missing', 220], ['weak', 220], ['vibrato', 220],
  ['snr20', 220], ['snr10', 220], ['snr0', 220],
  ['up', 220], ['down', 440], ['noise', 0], ['silence', 0],
  ...[65, 80, 1000, 1100, 2400].map(f => ['sine' + f, f])
]

function frame(name, base, rate, index, random) {
  const jump = name === 'up' || name === 'down'
  const split = Math.round(size * (index + 0.5) / 40)
  const next = name === 'up' ? 440 : 220
  const phase0 = random() * 2 * Math.PI
  const vibrato = i => 2 ** (50 * Math.sin(2 * Math.PI * 5 * i / rate + phase0) / 1200)
  const frequency = i => name === 'vibrato' ? base * vibrato(i)
    : jump && i >= split ? next : base
  const expected = base < 80 || base > 1000 ? null : frequency((size - 1) / 2)
  let phase = phase0
  const x = new Float32Array(size)
  const noise = new Float32Array(size)
  let signalPower = 0, noisePower = 0
  for (let i = 0; i < size; i++) {
    const fundamental = Math.sin(phase)
    x[i] = !base ? 0 : name.startsWith('sine') ? 0.3 * fundamental
      : name === 'weak' ? 0.01 * fundamental + 0.4 * Math.sin(2 * phase)
      : (name === 'missing' ? 0 : 0.25 * fundamental) +
        0.125 * Math.sin(2 * phase) + 0.075 * Math.sin(3 * phase) + 0.05 * Math.sin(4 * phase)
    phase += 2 * Math.PI * frequency(i) / rate
    noise[i] = random() - 0.5
    signalPower += x[i] ** 2
    noisePower += noise[i] ** 2
  }
  if (name.startsWith('snr')) {
    const gain = Math.sqrt(signalPower / noisePower) * 10 ** (-Number(name.slice(3)) / 20)
    for (let i = 0; i < size; i++) x[i] += gain * noise[i]
  }
  return {samples: name === 'noise' ? noise : x, expected, split: jump ? split : undefined}
}

function stats(values) {
  if (!values.length) return null
  const a = values.slice().sort((x,y) => x-y)
  return {median: (a[Math.floor((a.length-1)/2)] + a[Math.floor(a.length/2)]) / 2,
    p95: a[Math.ceil(a.length * 0.95)-1], max: a.at(-1)}
}

function measure(rate) {
  const random = randomSource()
  const jobs = []
  for (let i = 0; i < 40; i++) {
    for (const [name, base] of cases) jobs.push({name, ...frame(name, base, rate, i, random)})
  }
  for (const j of jobs.slice(0, 64)) estimatePitch(j.samples, rate)
  const rows = jobs.map(({name, samples, expected, split}) => {
    const start = process.hrtime.bigint()
    const hz = estimatePitch(samples, rate)
    const ms = Number(process.hrtime.bigint() - start) / 1e6
    assert.ok(hz === null || (Number.isFinite(hz) && hz >= 80 && hz <= 1000))
    const cents = expected && hz ? 1200 * Math.log2(hz / expected) : null
    return {name, expected, split, hz, cents, ms}
  })
  const summary = cases.map(([name]) => {
    const a = rows.filter(r => r.name === name)
    const errors = a.filter(r => r.cents !== null).map(r => Math.abs(r.cents))
    return {name, count:a.length, detected:a.filter(r => r.hz !== null).length,
      correct:a.filter(r => r.expected === null ? r.hz === null :
        r.cents !== null && Math.abs(r.cents) <= 50).length,
      octave:errors.filter(e => Math.abs(e-1200) <= 50).length,
      absCents: stats(errors), ms:stats(a.map(r => r.ms))}
  })
  return {rate, summary, ms:stats(rows.map(r => r.ms)), rows}
}

async function virtualMic(dir) {
  const rate = 48000
  const count = rate * 5
  const wav = Buffer.alloc(44 + count * 2)
  wav.write('RIFF'); wav.writeUInt32LE(wav.length-8,4); wav.write('WAVEfmt ',8)
  wav.writeUInt32LE(16,16); wav.writeUInt16LE(1,20); wav.writeUInt16LE(1,22)
  wav.writeUInt32LE(rate,24); wav.writeUInt32LE(rate*2,28)
  wav.writeUInt16LE(2,32); wav.writeUInt16LE(16,34)
  wav.write('data',36); wav.writeUInt32LE(count*2,40)
  for (let i=0; i<count; i++) {
    const p = 2*Math.PI*220*i/rate
    wav.writeInt16LE(Math.round(8192*Math.sin(p)+4096*Math.sin(2*p)+2458*Math.sin(3*p)+1638*Math.sin(4*p)),44+2*i)
  }
  const file = path.join(dir,'harmonics.wav')
  fs.writeFileSync(file,wav)
  const browser = await chromium.launch({channel:'msedge', headless:true, args:[
    '--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream',
    '--use-file-for-fake-audio-capture='+file]})
  try {
    const page = await browser.newPage({offline:true, viewport:{width:390,height:844}})
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.setDefaultTimeout(8000)
    await page.goto(pathToFileURL(path.join(root,'PROTOTYPE/mic.html')).href)
    await page.selectOption('#target','57')
    await page.click('#start')
    await page.waitForFunction(() => document.querySelector('#cue').innerText.includes('Đúng cao độ'))
    const info = await page.evaluate(() => {
      window.testTrack = session.stream.getAudioTracks()[0]
      return {rate:session.audio.sampleRate, size:session.samples.length,
        text:document.querySelector('#hz').innerText}
    })
    await page.screenshot({path:path.join(dir,'virtual.png')})
    await page.click('#start')
    assert.equal(await page.evaluate(() => window.testTrack.readyState),'ended')
    assert.deepEqual(errors,[])
    assert.ok(Math.abs(parseFloat(info.text)-220)<2)
    return {edge:browser.version(), ...info, stopped:true}
  } finally { await browser.close() }
}

function hashes() {
  return Object.fromEntries(['lab/voice-benchmark.cjs','lab/pitch.cjs','mic.html','mic.js','mic.test.cjs']
    .map(f => [f,createHash('sha256').update(fs.readFileSync(path.join(root,'PROTOTYPE',f))).digest('hex')]))
}

async function main() {
  const parent = path.join(root,'test-results/swarm04/05')
  fs.mkdirSync(parent,{recursive:true})
  const dir = fs.mkdtempSync(path.join(parent,'run-'))
  console.log(path.relative(root,dir))
  const result = {seed,size, node:process.version, os:os.type()+' '+os.release(), cpu:os.cpus()[0].model,
    playwright:require('playwright/package.json').version, before:hashes()}
  try {
    result.measurements = [44100,48000].map(measure)
    result.virtual = await virtualMic(dir)
    result.after = hashes()
    assert.deepEqual(result.after,result.before)
    console.log(result.virtual)
  } catch (error) {
    result.error = error.message
    throw error
  } finally {
    fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(result,null,2))
  }
}
main().catch(error => { console.error(error); process.exitCode=1 })
