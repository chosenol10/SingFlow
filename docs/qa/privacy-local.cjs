'use strict'
const { chromium } = require('playwright')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { createHash } = require('node:crypto')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '../..')
const file = path.join(root, 'PROTOTYPE/index.html')
const out = process.env.SINGFLOW_PRIVACY_DIR || path.join(root, 'test-results/swarm02/07')
const hash = () => createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const counts = { mic: 0, recorder: 0, storage: 0, http: 0, socket: 0,
  download: 0, console: 0, errors: 0, otherPage: 0 }
const report = { time: new Date().toISOString(), node: process.version,
  playwright: require('playwright/package.json').version, counts, steps: [], status: 'FAIL' }

// Never forward app values, URLs, browser messages or exception text to the log.
function installGuards() {
  function guard(target, key, counter) {
    if (typeof target?.[key] !== 'function') return
    Object.defineProperty(target, key, { value: function () {
      void window.reportAttempt(counter)
      throw new Error('Blocked by local privacy test')
    } })
  }
  guard(navigator.mediaDevices, 'getUserMedia', 'mic')
  guard(navigator.mediaDevices, 'getDisplayMedia', 'mic')
  for (const name of ['getUserMedia', 'webkitGetUserMedia', 'mozGetUserMedia'])
    guard(navigator, name, 'mic')
  guard(window, 'MediaRecorder', 'recorder')
  guard(Storage.prototype, 'setItem', 'storage')
  guard(indexedDB, 'open', 'storage')
  guard(window.caches, 'open', 'storage')
  guard(navigator.storage, 'getDirectory', 'storage')
  guard(navigator, 'sendBeacon', 'http')
  window.privacyReady = true
}

async function run() {
  report.htmlSha256 = hash()
  const browser = await chromium.launch({ channel: 'msedge', headless: true,
    args: ['--use-fake-device-for-media-stream', '--disable-background-networking'] })
  try {
    report.edge = browser.version()
    // Exercise guards in a separate offline page, without a device or a request.
    const probe = await browser.newContext({ offline: true, serviceWorkers: 'block' })
    const hits = []
    await probe.exposeFunction('reportAttempt', key => hits.push(key))
    await probe.addInitScript(installGuards)
    await probe.route('**/*', route => route.fulfill({ contentType: 'text/html', body: '<title>Control</title>' }))
    const control = await probe.newPage()
    await control.goto(pathToFileURL(file).href)
    await control.evaluate(() => {
      for (const call of [
        () => navigator.mediaDevices.getUserMedia({ audio: true }),
        () => new MediaRecorder(),
        () => localStorage.setItem('probe', '1'),
        () => navigator.sendBeacon('about:blank')
      ]) {
        try { call() } catch (error) {
          if (error.message === 'Blocked by local privacy test') continue
        }
        throw new Error('Guard unavailable')
      }
    })
    await probe.close()
    assert.deepEqual(hits.sort(), ['http', 'mic', 'recorder', 'storage'])
    report.control = 'PASS'
    const ctx = await browser.newContext({ offline: true, serviceWorkers: 'block',
      acceptDownloads: false, viewport: { width: 390, height: 844 } })
    await ctx.exposeFunction('reportAttempt', key => {
      if (Object.hasOwn(counts, key)) counts[key]++
      else counts.errors++
    })
    await ctx.addInitScript(installGuards)
    ctx.on('request', req => { if (/^https?:/i.test(req.url())) counts.http++ })
    await ctx.route(/^https?:/i, route => route.abort())
    await ctx.routeWebSocket(/.*/, socket => { counts.socket++; return socket.close() })
    ctx.on('console', () => counts.console++)
    ctx.on('weberror', () => counts.errors++)
    const p = await ctx.newPage()
    ctx.on('page', () => counts.otherPage++)
    p.on('download', () => counts.download++)
    const cdp = await ctx.newCDPSession(p)
    await cdp.send('DOMStorage.enable')
    for (const event of ['domStorageItemAdded', 'domStorageItemUpdated'])
      cdp.on('DOMStorage.' + event, () => counts.storage++)
    p.setDefaultTimeout(5000)
    const click = name => p.getByRole('button', { name }).click()
    async function check(step) {
      const empty = await p.evaluate(async () => window.privacyReady === true &&
        !localStorage.length && !sessionStorage.length && !document.cookie &&
        !(await indexedDB.databases()).length && !(await caches.keys()).length)
      assert.ok(empty)
      assert.equal((await ctx.cookies()).length, 0)
      assert.ok(Object.values(counts).every(v => v === 0))
      report.steps.push(step)
    }
    await p.goto(pathToFileURL(file).href)
    await check('load')
    await click(/Tập từ đầu/)
    await click(/Nghe mẫu/)
    await p.getByRole('button', { name: /Tạm dừng/ }).waitFor()
    await p.waitForFunction(() => document.querySelector('u')?.textContent === 'bay')
    await check('sample')
    await click(/Chuẩn bị/)
    await click(/Bắt đầu hát/)
    await click(/Từ chối/)
    await p.getByRole('heading', { name: /Mic (mô phỏng )?đang tắt/ }).waitFor()
    await click(/Nghe mẫu/)
    await p.getByRole('button', { name: /Tạm dừng/ }).waitFor()
    await check('deny-and-listen')
    await click(/Chuẩn bị/)
    await click(/Bắt đầu hát/)
    await click(/Cho phép/)
    await p.getByText(/Giọng mô phỏng/).first().waitFor()
    await p.getByText(/Câu 2\s*\/\s*3/).first().waitFor({ timeout: 15000 })
    await check('allow-simulated-one-phrase')
    await click(/Kết thúc/)
    await check('finish')
    await p.reload()
    await p.getByRole('button', { name: /Tập từ đầu/ }).waitFor()
    assert.equal(await p.getByRole('button', { name: /Tiếp tục/ }).count(), 0)
    await check('reload')
    await ctx.close()
    assert.ok(Object.values(counts).every(v => v === 0))
    assert.equal(hash(), report.htmlSha256)
  } finally { await browser.close() }
  report.status = 'PASS'
}

run().catch(() => { process.exitCode = 1 }).finally(() => {
  fs.mkdirSync(out, { recursive: true })
  fs.writeFileSync(path.join(out, 'privacy.json'), JSON.stringify(report, null, 2) + '\n')
  console.log(report.status, report.steps, counts)
})
