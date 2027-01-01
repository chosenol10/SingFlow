'use strict'

const {test} = require('node:test')
const assert = require('node:assert/strict')
const {once} = require('node:events')
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const {serveMic} = require('./serve-mic.cjs')

function request(port, url, method = 'GET', headers = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request({host: '127.0.0.1', port, path: url, method, headers, agent: false}, res => {
      const chunks = []
      res.on('data', chunk => chunks.push(chunk))
      res.on('error', reject)
      res.on('end', () => resolve({status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks)}))
    })
    req.on('error', reject)
    req.end()
  })
}

// Five seconds of synthetic mono PCM for Chromium's virtual capture device.
function tone() {
  const rate = 48000
  const bytes = rate * 2 * 5
  const wav = Buffer.alloc(44 + bytes)
  wav.write('RIFF'); wav.writeUInt32LE(36 + bytes, 4); wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22)
  wav.writeUInt32LE(rate, 24); wav.writeUInt32LE(rate * 2, 28)
  wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34)
  wav.write('data', 36); wav.writeUInt32LE(bytes, 40)
  for (let i = 0; i < bytes / 2; i++) {
    wav.writeInt16LE(Math.round(9000 * Math.sin(2 * Math.PI * 220 * i / rate)), 44 + 2 * i)
  }
  return wav
}

test('OPS04 loopback', async t => {
  const server = serveMic()
  await once(server, 'listening')
  const {address, port} = server.address()
  try {
    assert.equal(address, '127.0.0.1')
    assert.ok(port > 0)
    await t.test('GET and HEAD match the five routes byte for byte', async () => {
      for (const url of ['/', '/mic.html', '/mic.js', '/lab/pitch.cjs', '/index.html','/phrase.html','/phrase.js','/compare.js','/lab/evaluate.cjs','/lab/take-contract.cjs']) {
        const file = url === '/' ? 'mic.html' : url.slice(1)
        const expected = fs.readFileSync(path.join(__dirname, '../PROTOTYPE', file))
        for (const method of ['GET', 'HEAD']) {
          const res = await request(port, url, method)
          assert.equal(res.status, 200)
          assert.equal(res.headers['content-length'], String(expected.length))
          assert.equal(res.headers['content-type'], (file.endsWith('.html') ? 'text/html' : 'text/javascript') + '; charset=utf-8')
          assert.deepEqual(res.body, method === 'GET' ? expected : Buffer.alloc(0))
        }
      }
    })
    await t.test('404 outside allowlist and 405 for other methods', async () => {
      for (const url of ['/lab/', '/mic.test.cjs', '/mic.html?x', '/favicon.ico', '/docs/PRD.md', '/phrase.test.cjs']) {
        assert.equal((await request(port, url)).status, 404)
      }
      assert.equal((await request(port, '/', 'GET', {Host: 'other.invalid'})).status, 404)
      for (const method of ['POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']) {
        const res = await request(port, '/mic.html', method)
        assert.equal(res.status, 405)
        assert.equal(res.headers.allow, 'GET, HEAD')
      }
    })
    await t.test('Edge on HTTP with virtual 220 Hz input', async () => {
      const {chromium} = require('playwright')
      const base = path.join(__dirname, '../test-results/swarm04/08')
      fs.mkdirSync(base, {recursive: true})
      const dir = fs.mkdtempSync(path.join(base, 'edge-'))
      const file = path.join(dir, 'synthetic.wav')
      fs.writeFileSync(file, tone())
      const browser = await chromium.launch({channel: 'msedge', headless: true, args: [
        '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream',
        '--use-file-for-fake-audio-capture=' + file
      ]})
      try {
        const page = await browser.newPage({viewport: {width: 390, height: 844}})
        const origin = 'http://127.0.0.1:' + port
        const errors = []
        page.on('pageerror', err => errors.push(err.message))
        await page.route('**/*', route => new URL(route.request().url()).origin === origin
          ? route.continue() : route.abort())
        page.setDefaultTimeout(6000)
        await page.goto(origin + '/')
        assert.ok(await page.evaluate(() => isSecureContext && typeof estimatePitch === 'function'))
        await page.selectOption('#target', '57')
        await page.click('#start')
        const stableReadings = page.evaluate(()=>new Promise((resolve,reject)=>{
          const label=document.querySelector('#hz')
          const readings=[]
          const observer=new MutationObserver(()=>{
            const hz=parseFloat(label.textContent)
            if(Math.abs(hz-220)<2)readings.push(hz)
            else readings.length=0
            if(readings.length===3){
              observer.disconnect()
              clearTimeout(deadline)
              resolve(readings)
            }
          })
          const deadline=setTimeout(()=>{
            observer.disconnect()
            reject(new Error('No three consecutive 220 Hz display updates'))
          },6000)
          observer.observe(label,{childList:true})
        }))
        const readings=(await Promise.all([stableReadings,page.getByText(/Đúng cao độ/).waitFor()]))[0]
        console.log('Three consecutive Hz updates',readings)
        const hz = readings[1]
        assert.ok(Math.abs(hz - 220) < 2)
        const track = await page.evaluateHandle(() => session.stream.getAudioTracks()[0])
        await page.screenshot({path: path.join(dir, 'virtual.png')})
        await page.click('#start')
        assert.equal(await track.evaluate(value => value.readyState), 'ended')
        assert.deepEqual(errors, [])
        console.log('Edge', browser.version(), hz, 'Hz, track ended', path.basename(dir))
      } finally { await browser.close() }
    })
  } finally {
    await new Promise(resolve => server.close(resolve))
    assert.equal(server.listening, false)
    await assert.rejects(request(port, '/'), {code: 'ECONNREFUSED'})
    console.log('Server closed, connection refused')
  }
})
