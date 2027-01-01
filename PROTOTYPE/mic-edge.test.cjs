'use strict'
const { chromium } = require('playwright')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { createHash } = require('node:crypto')
const assert = require('node:assert/strict')

const parent = path.resolve(__dirname, '../test-results/swarm04/06')
fs.mkdirSync(parent, { recursive: true })
const dir = fs.mkdtempSync(path.join(parent, Date.now() + '-'))
console.log(dir)
const wav = path.join(dir, 'synthetic.wav')
const hashes = () => Object.fromEntries(['mic.html', 'mic.js', 'lab/pitch.cjs', 'mic-edge.test.cjs']
  .map(name => [name, createHash('sha256').update(fs.readFileSync(path.join(__dirname, name))).digest('hex')]))
const report = { utc: new Date().toISOString(), node: process.version, os: require('node:os').release(),
  playwright: require('playwright/package.json').version, before: hashes(), cases: [] }

function makeInput() {
  const rate = 48000
  const data = Buffer.alloc(44 + 9 * rate * 2)
  data.write('RIFF')
  data.writeUInt32LE(data.length - 8, 4)
  data.write('WAVEfmt ', 8)
  data.writeUInt32LE(16, 16)
  data.writeUInt16LE(1, 20)
  data.writeUInt16LE(1, 22)
  data.writeUInt32LE(rate, 24)
  data.writeUInt32LE(rate * 2, 28)
  data.writeUInt16LE(2, 32)
  data.writeUInt16LE(16, 34)
  data.write('data', 36)
  data.writeUInt32LE(data.length - 44, 40)
  for (let i = rate * 2; i < rate * 5; i++) {
    const hz = i < rate * 3.5 ? 220 : 330
    data.writeInt16LE(Math.round(9000 * Math.sin(2 * Math.PI * i * hz / rate)), 44 + i * 2)
  }
  fs.writeFileSync(wav, data)
}

async function scenario(browser, id, exercise) {
  const result = { id, errors: [], observations: [] }
  report.cases.push(result)
  const p = await browser.newPage({ offline: true, viewport: { width: 390, height: 844 } })
  p.setDefaultTimeout(5500)
  p.on('pageerror', e => result.errors.push(e.message))
  p.on('console', e => { if (e.type() === 'error') result.errors.push(e.text()) })
  try {
    await p.addInitScript(() => {
      // Browser launched exclusively with fake capture. Retain every returned track.
      const devices = navigator.mediaDevices
      const capture = devices.getUserMedia.bind(devices)
      const qa = window.qa = { calls: 0, tracks: [], pending: false }
      devices.getUserMedia = async options => {
        qa.calls++
        if (options.video || !options.audio) throw Error('Unexpected capture constraints')
        if (qa.pending) await new Promise(resolve => { qa.release = resolve })
        if (qa.revoked) throw new DOMException('Synthetic revocation', 'NotAllowedError')
        const stream = await capture(options)
        qa.tracks.push(...stream.getTracks())
        return stream
      }
      qa.rightEdge = () => {
        const canvas = document.querySelector('canvas')
        return canvas.getContext('2d').getImageData(canvas.width - 20, 0, 20, canvas.height).data
      }
      qa.read = () => {
        const text = id => document.getElementById(id).textContent
        return { ms: performance.now(), calls: qa.calls, tracks: qa.tracks.map(t => t.readyState),
          state: text('state'), status: text('status'), cue: text('cue'), note: text('note'),
          hz: text('hz'), start: text('start'), target: document.querySelector('#target').value,
          recentTrace: qa.rightEdge().some((v, i) => v !== qa.edge[i]),
          blank: qa.pixels().every((v,i)=>v===qa.baseline[i]) }
      }
    })
    await p.goto(pathToFileURL(path.join(__dirname, 'mic.html')).href)
    await p.evaluate(() => {
      const canvas=document.querySelector('canvas')
      qa.pixels=()=>canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data
      qa.baseline = qa.pixels()
      qa.edge = qa.rightEdge()
    })
    const observe = async label => {
      const snapshot = await p.evaluate(() => qa.read())
      result.observations.push({ label, ...snapshot })
      return snapshot
    }
    const click = () => p.click('#start')
    const live = async () => {
      await click()
      await p.waitForFunction(() => qa.tracks.length && document.querySelector('#start').textContent === 'Dừng mic')
      assert.deepEqual((await observe('live')).tracks, ['live'])
    }
    assert.equal((await observe('initial')).calls, 0)
    await exercise({ p, live, click, observe })
    await p.waitForTimeout(200)
    const end = await observe('after stop')
    assert.equal(end.calls, id === 'QA04-04-ended' ? 2 : 1)
    assert.deepEqual(end.tracks, ['ended'])
    assert.equal(end.state, 'Mic đang tắt')
    assert.equal(end.start, 'Bắt đầu hát')
    assert.equal(end.note, '—')
    assert.ok(end.blank)
    assert.deepEqual(result.errors, [])
    result.status = 'PASS'
  } catch (err) {
    result.status = 'FAIL'
    result.failure = err.stack
    result.last = await p.evaluate(() => qa.read()).catch(() => null)
    await p.screenshot({ path: path.join(dir, id + '-failure.png') }).catch(() => {})
    console.error(err)
    process.exitCode = 1
  } finally {
    console.log(id, result.status)
    await p.close()
  }
}

async function main() {
  makeInput()
  const browser = await chromium.launch({ channel: 'msedge', headless: true, args: [
    '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream',
    '--use-file-for-fake-audio-capture=' + wav
  ] })
  report.edge = browser.version()
  try {
    await scenario(browser, 'QA04-01-silence', async ({ p, live, click, observe }) => {
      await live()
      await p.waitForFunction(() => document.querySelector('#cue').textContent.includes('Ngân'))
      for (let i = 0; i < 10; i++) {
        await p.waitForTimeout(75)
        const s = await observe('silence')
        assert.equal(s.note, '—')
        assert.equal(s.hz, 'Chưa có giọng')
        assert.ok(s.blank)
        assert.deepEqual(s.tracks, ['live'])
      }
      await p.screenshot({ path: path.join(dir, 'silence.png') })
      await click()
    })
    await scenario(browser, 'QA04-02-transition', async ({ p, live, click, observe }) => {
      await p.selectOption('#target', '57')
      await live()
      for (const [hz, note, cue] of [[220, 'La 3', 'Đúng cao độ'], [330, 'Mi 4', 'Hạ giọng']]) {
        const snapshot = await p.waitForFunction(f => {
          const state = qa.read()
          return Math.abs(parseFloat(state.hz)-f)<2 && state.recentTrace ? state : null
        }, hz)
        const s = await snapshot.jsonValue()
        await snapshot.dispose()
        assert.equal(s.target, '57')
        assert.equal(s.note, note)
        assert.ok(Math.abs(parseFloat(s.hz) - hz) < 2)
        assert.ok(s.cue.includes(cue))
        assert.ok(!s.blank)
        assert.ok(s.recentTrace)
      }
      await p.screenshot({ path: path.join(dir, 'transition.png') })
      await p.waitForFunction(() => document.querySelector('#note').textContent === '—')
      await p.waitForTimeout(400)
      const tail = await observe('silent tail')
      assert.equal(tail.recentTrace, false)
      assert.equal(tail.hz, 'Chưa có giọng')
      assert.match(tail.cue, /Ngân/)
      await click()
    })
    await scenario(browser, 'QA04-03-cancel', async ({ p, click, observe }) => {
      await p.evaluate(() => { qa.pending = true })
      await click()
      await p.waitForFunction(() => !!qa.release)
      assert.equal((await observe('pending')).start, 'Hủy')
      await click()
      const cancelled = await observe('cancel before grant')
      assert.equal(cancelled.state, 'Mic đang tắt')
      assert.deepEqual(cancelled.tracks, [])
      await p.evaluate(() => qa.release())
      await p.waitForFunction(() => qa.tracks.length === 1)
      assert.deepEqual((await observe('late grant')).tracks, ['ended'])
    })
    for (const event of ['devicechange', 'mute', 'ended']) {
      await scenario(browser, 'QA04-04-' + event, async ({ p, live, observe, click }) => {
        await live()
        await p.evaluate(type => {
          const track = qa.tracks[0]
          if (type === 'ended') track.stop() // stop() alone does not dispatch ended
          const target = type === 'devicechange' ? navigator.mediaDevices : track
          target.dispatchEvent(new Event(type))
        }, event)
        const s = await observe(event)
        assert.match(s.status, event === 'devicechange' ? /Thiết bị thay đổi/ : /Mic bị ngắt/)
        assert.deepEqual(s.tracks, ['ended'])
        if (event === 'ended') {
          await p.evaluate(() => { qa.revoked = true })
          await click()
          await p.getByText(/Mic chưa được phép/).waitFor()
          assert.deepEqual((await observe('denied retry')).tracks, ['ended'])
        }
      })
    }
  } finally { await browser.close() }
}

main().catch(error => {
  report.failure = error.stack
  console.error(error)
  process.exitCode = 1
}).finally(() => {
  report.after = hashes()
  report.stable = JSON.stringify(report.before) === JSON.stringify(report.after)
  if (!report.stable) process.exitCode = 1
  report.exitCode = process.exitCode || 0
  fs.writeFileSync(path.join(dir, 'run.json'), JSON.stringify(report, null, 2))
})
