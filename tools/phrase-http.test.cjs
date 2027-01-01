'use strict'
const {test} = require('node:test')
const assert = require('node:assert/strict')
const {once} = require('node:events')
const fs = require('node:fs')
const path = require('node:path')
const {createHash} = require('node:crypto')
const {chromium} = require('playwright')
const {serveMic} = require('./serve-mic.cjs')

// Same synthetic input as phrase.test.cjs, no physical capture.
function writeTone(file) {
 const rate=48000, size=rate*2*10
 const wav=Buffer.alloc(44+size)
 wav.write('RIFF');wav.writeUInt32LE(size+36,4);wav.write('WAVEfmt ',8)
 wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22)
 wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*2,28);wav.writeUInt16LE(2,32)
 wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(size,40)
 for(let i=0;i<size/2;i++)wav.writeInt16LE(Math.round(9000*Math.sin(2*Math.PI*300*i/rate)),44+i*2)
 fs.writeFileSync(file,wav)
}

test('OPS05 two takes from index on loopback', async () => {
  const base = path.resolve(__dirname, '../test-results/swarm05/08')
  fs.mkdirSync(base, {recursive:true})
  const dir = fs.mkdtempSync(path.join(base, 'http-'))
  const file = path.join(dir, 'tone.wav')
  writeTone(file)
  console.log(path.basename(dir), process.version, require('playwright/package.json').version)
  const server = serveMic()
  await once(server, 'listening')
  const {address, port} = server.address()
  const origin = 'http://127.0.0.1:' + port
  try {
    assert.equal(address, '127.0.0.1')
    const browser = await chromium.launch({channel:'msedge', headless:true, args:[
      '--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream',
      '--use-file-for-fake-audio-capture=' + file
    ]})
    try {
      console.log('Edge', browser.version(), origin)
      const page = await browser.newPage({viewport:{width:390,height:844}})
      page.setDefaultTimeout(6000)
      const errors = []
      const responses = new Map()
      page.on('pageerror', e => errors.push(e.message))
      page.on('response', r => responses.set(r.url(), r))
      await page.route('**/*', route => {
        if (new URL(route.request().url()).origin === origin) return route.continue()
        errors.push('unexpected external request')
        return route.abort()
      })
      const indexBody = await (await page.goto(origin + '/index.html')).body()
      await page.locator('a[href="phrase.html"]').click()
      await page.waitForURL(origin + '/phrase.html')
      await page.waitForLoadState('load')
      assert.ok(await page.evaluate(() => isSecureContext))
      for (const asset of ['index.html','phrase.html','phrase.js','compare.js','lab/pitch.cjs','lab/evaluate.cjs','lab/take-contract.cjs']) {
        const res = responses.get(origin + '/' + asset)
        assert.ok(res, asset)
        assert.equal(res.status(), 200)
        const headers = res.headers()
        const mime = asset.endsWith('.html') ? 'text/html' : 'text/javascript'
        assert.equal(headers['content-type'], mime + '; charset=utf-8')
        assert.equal(headers['x-content-type-options'], 'nosniff')
        assert.equal(headers['cache-control'], 'no-store')
        assert.equal(headers['cross-origin-resource-policy'], 'same-origin')
        assert.equal(headers['content-security-policy'], "frame-ancestors 'none'; connect-src 'none'")
        const body = asset === 'index.html' ? indexBody : await res.body()
        assert.deepEqual(body, fs.readFileSync(path.join(__dirname,'../PROTOTYPE',asset)))
        console.log(asset, mime, createHash('sha256').update(body).digest('hex'))
      }
      for (const take of [1,2]) {
        if (take === 2) {
          assert.ok(await page.isDisabled('#start'))
          await page.selectOption('#word','0')
          await page.selectOption('#direction','lower')
        }
        await page.click('#start')
        await page.getByText('Dừng mic',{exact:true}).waitFor()
        const track = await page.evaluateHandle(() => session.stream.getAudioTracks()[0])
        assert.equal(await track.evaluate(t => t.readyState), 'live')
        await page.waitForFunction(() => session === null, null, {timeout:12000})
        assert.equal(await track.evaluate(t => t.readyState), 'ended')
        assert.equal(page.url(), origin + '/phrase.html')
        console.log('Take', take, 'live -> ended, same origin')
      }
      await page.locator('#result').waitFor()
      assert.match(await page.innerText('#headline'), /Mây/)
      const metrics = await page.locator('#metrics strong').allTextContents()
      console.log('Mây', metrics)
      assert.equal(metrics.length, 2)
      for (const value of metrics) assert.ok(Math.abs(parseFloat(value)-237)<12)
      await page.screenshot({path:path.join(dir,'pair.png'),fullPage:true})
      assert.deepEqual(errors, [])
    } finally { await browser.close() }
  } finally {
    await new Promise(resolve => server.close(resolve))
    assert.equal(server.listening, false)
    await assert.rejects(fetch(origin), e => e.cause?.code === 'ECONNREFUSED')
    console.log('Closed, ECONNREFUSED')
  }
})
