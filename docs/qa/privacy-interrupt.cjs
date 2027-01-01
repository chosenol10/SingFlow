'use strict'
const { chromium } = require('playwright')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { createHash } = require('node:crypto')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '../..')
const html = path.join(root, 'PROTOTYPE/index.html')
const base = path.join(root, 'test-results/swarm03/07')
fs.mkdirSync(base, { recursive: true })
const dir = fs.mkdtempSync(path.join(base, 'run-'))
const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const report = { status: 'FAIL', utc: new Date().toISOString(), node: process.version,
  playwright: require('playwright/package.json').version, script: hash(__filename),
  html: hash(html), steps: [] }

function install() {
  const pending = []
  window.flushPrivacy = () => Promise.all(pending.splice(0))
  function block(obj, name, group) {
    if (typeof obj?.[name] !== 'function') return
    Object.defineProperty(obj, name, { value: function () {
      pending.push(window.privacyHit(group))
      throw new Error('SEC03')
    } })
  }
  for (const key of ['getUserMedia', 'getDisplayMedia']) block(navigator.mediaDevices, key, 'mic')
  for (const key of ['getUserMedia', 'webkitGetUserMedia', 'mozGetUserMedia']) block(navigator, key, 'mic')
  block(window, 'MediaRecorder', 'record')
  for (const key of ['fetch', 'WebSocket', 'EventSource', 'WebTransport', 'RTCPeerConnection'])
    block(window, key, 'network')
  block(XMLHttpRequest.prototype, 'send', 'network')
  block(navigator, 'sendBeacon', 'network')
  block(Storage.prototype, 'setItem', 'storage')
  block(indexedDB, 'open', 'storage')
  block(window.caches, 'open', 'storage')
  block(navigator.storage, 'getDirectory', 'storage')
  window.secReady = true
}

async function scenario(browser, control) {
  const counts = { mic: 0, record: 0, network: 0, storage: 0, unexpected: 0 }
  report[control ? 'control' : 'app'] = counts
  const ctx = await browser.newContext({ offline: true, serviceWorkers: 'block',
    acceptDownloads: false, viewport: { width: 390, height: 844 } })
  const file = control ? path.join(dir, 'blank.html') : html
  if (control) fs.writeFileSync(file, '<title>SEC03</title>', { flag: 'wx' })
  const url = pathToFileURL(file).href
  await ctx.exposeFunction('privacyHit', key => {
    if (Object.hasOwn(counts, key)) counts[key]++
    else counts.unexpected++
  })
  await ctx.addInitScript(install)
  await ctx.route('**/*', route => route.request().url() === url ? route.continue() : route.abort())
  ctx.on('request', req => { if (req.url() !== url) counts.network++ })
  for (const event of ['console', 'weberror']) ctx.on(event, () => counts.unexpected++)
  const p = await ctx.newPage()
  p.on('websocket', () => counts.network++)
  ctx.on('page', () => counts.unexpected++)
  p.on('download', () => counts.unexpected++)
  const cdp = await ctx.newCDPSession(p)
  await cdp.send('DOMStorage.enable')
  for (const key of ['domStorageItemAdded', 'domStorageItemUpdated'])
    cdp.on('DOMStorage.' + key, () => counts.storage++)
  p.setDefaultTimeout(5000)
  await p.goto(url)
  assert.equal(await p.evaluate(() => window.secReady), true)
  if (control) {
    await p.evaluate(() => {
      for (const probe of [
        () => navigator.mediaDevices.getUserMedia({ audio: true }),
        () => new MediaRecorder(), () => fetch('about:blank'),
        () => navigator.sendBeacon('about:blank'), () => new XMLHttpRequest().send(),
        () => new WebSocket('about:blank'), () => localStorage.setItem('probe', '1')
      ]) {
        try { probe() } catch (err) { if (err.message.includes('SEC03')) continue }
        throw new Error('Missing guard')
      }
    })
    await p.evaluate(() => window.flushPrivacy())
    await ctx.close()
    assert.deepEqual(counts, { mic: 1, record: 1, network: 4, storage: 1, unexpected: 0 })
    report.steps.push('control')
    return
  }
  const button = name => p.getByRole('button', { name })
  const click = name => button(name).click()
  const playing = () => button(/Tạm dừng/).waitFor()
  async function verify(name) {
    await p.evaluate(() => window.flushPrivacy())
    assert.ok(await p.evaluate(async () => window.secReady && !localStorage.length &&
      !sessionStorage.length && !document.cookie && !(await caches.keys()).length &&
      !(await indexedDB.databases()).length))
    assert.equal((await ctx.cookies()).length, 0)
    assert.ok(Object.values(counts).every(n => !n))
    report.steps.push(name)
  }
  async function background() {
    await playing()
    await p.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, value: true })
      document.dispatchEvent(new Event('visibilitychange'))
    })
    await button(/Tiếp tục/).waitFor()
    await p.evaluate(() => {
      delete document.hidden
      document.dispatchEvent(new Event('visibilitychange'))
    })
    await p.waitForTimeout(250)
    assert.ok(await button(/Tiếp tục/).isVisible())
  }
  await click(/Tập từ đầu/)
  await click(/Nghe mẫu/)
  await playing()
  await click(/Tạm dừng/)
  await p.evaluate(() => {
    const original = AudioContext.prototype.resume
    AudioContext.prototype.resume = function () {
      AudioContext.prototype.resume = original
      window.resumeRejected = true
      return Promise.reject(new DOMException('Test', 'NotAllowedError'))
    }
  })
  await click(/Tiếp tục/)
  await button(/Thử lại/).waitFor()
  assert.equal(await p.evaluate(() => window.resumeRejected), true)
  await verify('resume-rejected')
  await click(/Thử lại/)
  await background()
  await click(/Tiếp tục/)
  await playing()
  await verify('retry-background-resume')
  for (let i = 0; i < 3; i++) {
    await click(/Phát lại/)
    await playing()
    await click(/Tạm dừng/)
    await click(/Tiếp tục/)
    await playing()
  }
  await verify('replay-pause-resume-x3')
  await click(/Chuẩn bị/)
  await click(/Bắt đầu hát/)
  await click(/Cho phép/)
  await background()
  await click(/Tiếp tục/)
  await click(/Lặp câu/)
  assert.equal(await p.locator('#loop').getAttribute('aria-pressed'), 'true')
  // Confirm the automatic repeat by observing a new loop button on phrase one.
  const previous = await p.locator('#loop').elementHandle()
  await previous.waitForElementState('hidden', { timeout: 13000 })
  await p.getByText(/Câu 1\s*\/\s*3/).first().waitFor()
  await click(/Lặp câu/)
  assert.equal(await p.locator('#loop').getAttribute('aria-pressed'), 'false')
  await click(/Kết thúc/)
  await verify('simulated-background-loop-stop')
  await p.reload()
  await button(/Tập từ đầu/).waitFor()
  assert.equal(await button(/Tiếp tục/).count(), 0)
  await verify('reload')
  await ctx.close()
  assert.ok(Object.values(counts).every(n => !n))
}

async function main() {
  const browser = await chromium.launch({ channel: 'msedge', headless: true,
    args: ['--use-fake-device-for-media-stream', '--disable-background-networking'] })
  report.edge = browser.version()
  try {
    await scenario(browser, true)
    await scenario(browser, false)
    assert.equal(hash(html), report.html)
  } finally { await browser.close() }
  report.status = 'PASS'
}
main().catch(err => {
  report.failureLine = Number(err.stack?.match(/privacy-interrupt\.cjs:(\d+)/)?.[1]) || 0
  process.exitCode = 1
}).finally(() => {
  fs.writeFileSync(path.join(dir, 'privacy.json'), JSON.stringify(report, null, 2) + '\n', { flag: 'wx' })
  console.log(path.basename(dir), report)
})
