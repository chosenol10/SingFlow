'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { createHash } = require('node:crypto')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const root = path.resolve(__dirname, '../..')
const parent = path.join(root, 'test-results/swarm03/06')
fs.mkdirSync(parent, { recursive: true })
const dir = fs.mkdtempSync(path.join(parent, Date.now() + '-'))
const html = path.join(root, 'PROTOTYPE/index.html')
const digest = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const info = { utc: new Date().toISOString(), node: process.version, os: require('node:os').release(),
  playwright: require('playwright/package.json').version, htmlBefore: digest(html),
  script: digest(__filename), errors: [], runs: [] }
console.log(dir)

async function probe(browser, blockMs) {
  const page = await browser.newPage({ offline: true, viewport: { width: 390, height: 844 } })
  page.setDefaultTimeout(5000)
  page.on('pageerror', e => info.errors.push(e.message))
  page.on('console', e => { if (e.type() === 'error') info.errors.push(e.text()) })
  try {
    await page.addInitScript(() => {
      navigator.mediaDevices.getUserMedia = () => { throw Error('Unexpected microphone request') }
      // Observe scheduling only. Never read the app clock, lyric mapping or playhead.
      const start = OscillatorNode.prototype.start
      OscillatorNode.prototype.start = function (...args) {
        const result = start.apply(this, args)
        window.qaClock ??= { audio: this.context, origin: args[0] }
        return result
      }
    })
    await page.goto(pathToFileURL(path.join(dir, 'index.html')).href)
    await page.getByRole('button', { name: /Tập từ đầu/ }).click()
    await page.getByRole('button', { name: /Nghe mẫu/ }).click()
    await page.locator('#lyrics u').waitFor()
    return await page.evaluate(delay => new Promise((resolve, reject) => {
      const { audio, origin } = window.qaClock
      const node = document.querySelector('#lyrics')
      const positionMs = () => (audio.currentTime - origin) * 1000
      const result = { delay, sampleRate: audio.sampleRate, origin }
      function sample() {
        const ms = positionMs()
        return { wall: performance.now(), ms, state: audio.state,
          expected: ms < 1100 ? 'Mây' : ms < 2600 ? 'bay' : 'outside',
          word: node.querySelector('u')?.textContent, dom: node.innerHTML }
      }
      const timeout = setTimeout(() => {
        observer.disconnect()
        reject(Error('No lyric recovery: ' + JSON.stringify(result)))
      }, 4000)
      const observer = new MutationObserver(() => {
        if (!result.before && positionMs() >= 850) {
          result.before = sample()
          if (delay) {
            while (performance.now() - result.before.wall < delay) {
              if (!result.crossing && positionMs() >= 1100) result.crossing = sample()
            }
            result.end = sample()
          }
          return
        }
        if (!result.before) return
        const now = sample()
        if (delay && !result.next) result.next = now
        if (now.ms < 1100 || now.word !== 'bay') return
        result.recovered = now
        result.boundaryToCorrectMs = now.ms - 1100
        if (delay) {
          result.writeGapMs = result.next.wall - result.before.wall
          result.blockedMs = result.end.wall - result.before.wall
          result.staleAtEndMs = result.end.ms - 1100
          result.recoveryWallMs = now.wall - result.end.wall
          result.recoveryAudioMs = now.ms - result.end.ms
        }
        observer.disconnect()
        clearTimeout(timeout)
        resolve(result)
      })
      observer.observe(node, { childList: true, subtree: true, characterData: true })
    }), blockMs)
  } finally { await page.close() }
}

async function run() {
  fs.copyFileSync(html, path.join(dir, 'index.html'))
  fs.copyFileSync(__filename, path.join(dir, 'stall.test.cjs'))
  info.loaded = digest(path.join(dir, 'index.html'))
  assert.equal(info.loaded, info.htmlBefore)
  const browser = await chromium.launch({ channel: 'msedge', headless: true })
  try {
    info.edge = browser.version()
    for (const delay of [0, 350, 350, 350]) {
      const r = await probe(browser, delay)
      info.runs.push(r)
      console.log(JSON.stringify(r))
      assert.ok(r.before.ms < 1100 && r.before.word === 'Mây')
      assert.equal(r.recovered.expected, 'bay')
      assert.equal(r.recovered.state, 'running')
      if (!delay) continue
      for (const s of [r.crossing, r.end]) {
        assert.equal(s?.expected, 'bay')
        assert.equal(s.word, 'Mây', 'W09-1 reproduction changed')
      }
      assert.ok(r.blockedMs >= delay && r.writeGapMs >= r.blockedMs)
      assert.equal(r.next.word, 'bay', 'First lyric update after release is stale')
    }
    assert.deepEqual(info.errors, [])
  } finally { await browser.close() }
  info.htmlAfter = digest(html)
  assert.equal(info.htmlAfter, info.loaded, 'HTML changed during run')
  assert.equal(digest(__filename), info.script)
}

run().catch(error => {
  info.failure = error.stack
  console.error(error)
  process.exitCode = 1
}).finally(() => {
  info.htmlAfter = digest(html)
  info.scriptAfter = digest(__filename)
  if (info.htmlAfter !== info.htmlBefore || info.scriptAfter !== info.script) process.exitCode = 1
  info.exitCode = process.exitCode || 0
  fs.writeFileSync(path.join(dir, 'run.json'), JSON.stringify(info, null, 2))
})
