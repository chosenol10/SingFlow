'use strict'

const { test } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { pathToFileURL } = require('node:url')
const { createHash } = require('node:crypto')

const html = join(__dirname, 'index.html')
const hash = file => createHash('sha256').update(readFileSync(file)).digest('hex')

test('W09-3 replay and pause PCM', { timeout: 30000 }, async t => {
  const before = hash(html)
  const browser = await chromium.launch({ channel: 'msedge', headless: true })
  try {
    t.diagnostic(JSON.stringify({ node: process.version, edge: browser.version(),
      playwright: require('playwright/package.json').version, html: before, test: hash(__filename) }))
    const page = await browser.newPage({ offline: true, permissions: [] })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(pathToFileURL(html).href)
    for (const rate of [44100, 48000]) {
      for (const ms of [550, 4500]) {
        const result = await page.evaluate(async ({rate, ms}) => {
          const length = Math.ceil(rate * (ms / 1000 + 6.3))
          async function render(kind) {
            stop()
            const graph = new OfflineAudioContext(1, length, rate)
            // Freezing the offline renderer is a test barrier, not an app interruption.
            context = {
              get currentTime() { return graph.currentTime },
              destination: graph.destination,
              createGain: () => graph.createGain(),
              createOscillator: () => graph.createOscillator(),
              state: 'running',
              resume: async () => {}
            }
            speed = 1
            key = 0
            if (kind !== 'reference') {
              await listen()
              cancelAnimationFrame(frame)
              if (anchor !== 0.025 || mode !== 'sample') throw Error('Missing first schedule')
            }
            const barrier = graph.suspend(0.025 + ms / 1000)
            const output = graph.startRendering()
            await barrier
            const cut = Math.round(graph.currentTime * rate)
            if (kind === 'overlap') sources = [] // Lose handles while old nodes remain connected.
            if (kind === 'pause') toggle()
            else await listen()
            cancelAnimationFrame(frame)
            if (kind === 'pause' ? !paused : mode !== 'sample' || t !== 0 || paused) {
              throw Error('Unexpected transport state')
            }
            const start = Math.round(anchor * rate)
            await graph.resume()
            return { pcm: (await output).getChannelData(0), cut, start }
          }

          const ref = await render('reference')
          const cut = ref.cut
          const start = ref.start
          function difference(pcm, expected, from, to) {
            let peak = 0, sum = 0
            for (let i = from; i < to; i++) {
              const d = pcm[i] - (expected ? expected[i] : 0)
              peak = Math.max(peak, Math.abs(d))
              sum += d * d
            }
            return {peak, rms: Math.sqrt(sum / (to - from))}
          }
          const metrics = {rate, ms, cut, start, baseline: difference(ref.pcm, null, start, length)}
          for (const kind of ['replay', 'pause', 'overlap']) {
            const actual = await render(kind)
            if (actual.cut !== cut || (kind !== 'pause' && actual.start !== start)) {
              throw Error('Mismatched render anchors')
            }
            const pcm = actual.pcm
            metrics[kind] = {
              before: difference(pcm, null, cut - Math.round(rate * 0.04), cut).peak,
              first: difference(pcm, null, Math.round(rate * 0.1), Math.round(rate * 0.4)).peak,
              gap: difference(pcm, null, cut, start).peak,
              ...difference(pcm, kind === 'pause' ? null : ref.pcm, start, length)
            }
          }
          return metrics
        }, {rate, ms})
        t.diagnostic(JSON.stringify(result))
        const epsilon = 1e-6
        const {cut, start, baseline, replay, pause, overlap} = result
        assert.ok(Math.abs(cut - rate * (0.025 + ms / 1000)) <= 128)
        assert.ok(Math.abs(start - cut - rate * 0.025) <= 1)
        assert.ok(baseline.rms > 0.03)
        for (const m of [replay, pause, overlap]) {
          assert.ok(m.first > 0.05)
          assert.ok(ms === 550 ? m.before > 0.05 : m.before <= epsilon)
        }
        for (const m of [replay, pause]) {
          assert.ok(m.gap <= epsilon && m.peak <= epsilon && m.rms <= epsilon)
        }
        assert.ok(overlap.peak > 0.05 && overlap.rms > 0.01)
      }
    }
    assert.deepEqual(errors, [])
    assert.equal(hash(html), before, 'HTML changed during verification')
  } finally {
    await browser.close()
  }
})
