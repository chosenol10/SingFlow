'use strict'
const { chromium } = require('playwright')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { createHash } = require('node:crypto')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '../..')
const html = path.join(root, 'PROTOTYPE/mic.html')
const base = path.join(root, 'test-results/swarm04/07')
fs.mkdirSync(base, { recursive: true })
const dir = fs.mkdtempSync(path.join(base, 'run-'))
const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const sources = ['mic.html', 'mic.js', 'lab/pitch.cjs']
const sourcePath = name => path.join(root, 'PROTOTYPE', name)
const fingerprint = () => Object.fromEntries(sources.map(name => [name, hash(sourcePath(name))]))
const report = { status: 'FAIL', utc: new Date().toISOString(), node: process.version,
  playwright: require('playwright/package.json').version, script: hash(__filename),
  inputs: fingerprint(), steps: [] }

function install(control) {
  // The initial empty page has no mediaDevices. The test asserts secReady on file:.
  if (location.href === 'about:blank') return
  const pending = []
  window.flushPrivacy = () => Promise.all(pending.splice(0))
  function block(obj, name, group) {
    if (typeof obj?.[name] !== 'function') return
    Object.defineProperty(obj, name, { value: function () {
      pending.push(window.privacyHit(group))
      throw new Error('SEC04')
    } })
  }
  block(navigator.mediaDevices, 'getDisplayMedia', 'blockedCapture')
  if (control) block(navigator.mediaDevices, 'getUserMedia', 'blockedCapture')
  else {
    const original = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices)
    const audit = window.audit = { calls: 0, tracks: [], mode: 'deny' }
    Object.defineProperty(navigator.mediaDevices, 'getUserMedia', { value: async options => {
      audit.calls++
      if (!options.audio || options.video) {
        pending.push(window.privacyHit('blockedCapture'))
        throw new Error('Unexpected capture')
      }
      if (audit.mode === 'deny') throw new DOMException('Test', 'NotAllowedError')
      const stream = await original(options)
      audit.tracks.push(...stream.getTracks())
      if (audit.mode === 'hold') await new Promise(resolve => { audit.release = resolve })
      return stream
    } })
  }
  for (const key of ['getUserMedia', 'webkitGetUserMedia', 'mozGetUserMedia']) block(navigator, key, 'blockedCapture')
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
  const counts = { blockedCapture: 0, record: 0, network: 0, storage: 0, unexpected: 0 }
  report[control ? 'control' : 'app'] = counts
  const ctx = await browser.newContext({ offline: true, serviceWorkers: 'block',
    acceptDownloads: false, viewport: { width: 390, height: 844 } })
  const file = control ? path.join(dir, 'blank.html') : html
  if (control) fs.writeFileSync(file, '<title>SEC04</title>', { flag: 'wx' })
  const url = pathToFileURL(file).href
  await ctx.exposeFunction('privacyHit', key => {
    if (Object.hasOwn(counts, key)) counts[key]++
    else counts.unexpected++
  })
  await ctx.addInitScript(install, control)
  const allowed = new Set(control ? [url] : sources.map(name => pathToFileURL(sourcePath(name)).href))
  await ctx.route('**/*', route => allowed.has(route.request().url()) ? route.continue() : route.abort())
  ctx.on('request', req => { if (!allowed.has(req.url())) counts.network++ })
  ctx.on('weberror', e => {
    counts.unexpected++
    report.errorLine = Number(e.error().stack?.match(/(mic\.js|pitch\.cjs):(\d+)/)?.[2]) || 0
    report.syntaxErrors = Number(e.error().name === 'SyntaxError')
    report.errorTags = ['undefined','null','blocked','property','redefine','read only','security','function','access','not allowed','canvas','event','object','script','denied','permission','illegal','identifier','device','timeout','abort','network','failed','user','file','audio','frame','binding'].filter(k => e.error().message.toLowerCase().includes(k))
  })
  ctx.on('console', msg => {
    if (msg.type() === 'warning' && /MIME type/i.test(msg.text())) {
      report.mimeWarnings = (report.mimeWarnings || 0) + 1
    } else {
      counts.unexpected++
      report.consoleEvents = (report.consoleEvents || 0) + 1
    }
  })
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
        try { probe() } catch (err) { if (err.message.includes('SEC04')) continue }
        throw new Error('Missing guard')
      }
    })
    await p.evaluate(() => window.flushPrivacy())
    await ctx.close()
    assert.deepEqual(counts, { blockedCapture: 1, record: 1, network: 4, storage: 1, unexpected: 0 })
    report.steps.push('control')
    return
  }
  async function checkpoint(name, calls, ended) {
    await p.waitForTimeout(150)
    await p.evaluate(() => window.flushPrivacy())
    const stats = await p.evaluate(() => ({
      calls: audit.calls, tracks: audit.tracks.length,
      ended: audit.tracks.filter(track => track.readyState === 'ended').length
    }))
    report[name] = stats
    assert.deepEqual(stats, { calls, tracks: ended, ended })
    assert.ok(await p.evaluate(async () => session === null && !points.length &&
      !localStorage.length && !sessionStorage.length && !document.cookie &&
      !(await indexedDB.databases()).length && !(await caches.keys()).length))
    assert.equal((await ctx.cookies()).length, 0)
    assert.ok(Object.values(counts).every(n => !n))
    report.steps.push(name)
  }
  async function preview() {
    await p.click('#play')
    await p.waitForFunction(() => session?.audio.state === 'running')
    await p.waitForFunction(() => session === null)
  }
  async function hide() {
    await p.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, value: true })
      document.dispatchEvent(new Event('visibilitychange'))
    })
  }
  async function show() {
    await p.evaluate(() => {
      delete document.hidden
      document.dispatchEvent(new Event('visibilitychange'))
    })
  }
  await checkpoint('open', 0, 0)
  await preview()
  await checkpoint('listen', 0, 0)
  await p.click('#start')
  await p.getByText(/Mic chưa được phép/).waitFor()
  await checkpoint('denied', 1, 0)
  await preview()
  await checkpoint('listenAfterDenial', 1, 0)
  await p.evaluate(() => { audit.mode = 'allow' })
  for (const [index, action] of ['hide', 'pagehide', 'stop'].entries()) {
    await p.click('#start')
    await p.waitForFunction(() => session?.stream && points.length &&
      audit.tracks.at(-1)?.readyState === 'live' && session.samples.some(v => v !== 0))
    const buffer = await p.evaluateHandle(() => session.samples)
    if (action === 'hide') await hide()
    if (action === 'pagehide') await p.evaluate(() => window.dispatchEvent(new Event('pagehide')))
    if (action === 'stop') await p.click('#start')
    assert.ok(await buffer.evaluate(samples => samples.every(v => v === 0)))
    await buffer.dispose()
    await checkpoint(action, index + 2, index + 1)
    if (action === 'hide') {
      await show()
      await checkpoint('visibleAgain', 2, 1)
    }
  }
  // Hold delivery of the fake stream until the app has cancelled its request.
  await p.evaluate(() => { audit.mode = 'hold' })
  await p.click('#start')
  await p.waitForFunction(() => audit.release && audit.tracks.at(-1).readyState === 'live')
  await hide()
  await p.evaluate(() => audit.release())
  await p.waitForFunction(() => audit.tracks.at(-1).readyState === 'ended')
  await show()
  await checkpoint('lateGrant', 5, 4)
  await ctx.close()
  assert.ok(Object.values(counts).every(n => !n))
}

async function main() {
  const flags = ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']
  const browser = await chromium.launch({ channel: 'msedge', headless: true,
    args: [...flags, '--enable-automation', '--disable-background-networking'] })
  try {
    report.edge = browser.version()
    const cdp = await browser.newBrowserCDPSession()
    const command = await cdp.send('Browser.getBrowserCommandLine')
    assert.ok(flags.every(flag => command.arguments.includes(flag)))
    await cdp.detach()
    await scenario(browser, true)
    await scenario(browser, false)
    assert.deepEqual(fingerprint(), report.inputs)
  } finally { await browser.close() }
  report.status = 'PASS'
}
main().catch(err => {
  report.failureLine = Number(err.stack?.match(/mic-privacy\.cjs:(\d+)/)?.[1]) || 0
  process.exitCode = 1
}).finally(() => {
  fs.writeFileSync(path.join(dir, 'privacy.json'), JSON.stringify(report, null, 2) + '\n', { flag: 'wx' })
  console.log(path.basename(dir), report)
})
