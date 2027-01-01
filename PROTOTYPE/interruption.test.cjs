'use strict'
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { pathToFileURL } = require('node:url')
const { chromium } = require('playwright')

const html = join(__dirname, 'index.html')
const hash = () => createHash('sha256').update(readFileSync(html)).digest('hex')

async function exercise(browser, scenario) {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } })
  p.setDefaultTimeout(4000)
  const errors = []
  p.on('pageerror', error => errors.push(error.message))
  const button = name => p.getByRole('button', { name, exact: true })
  const state = () => p.evaluate(() => ({ page, paused, t, nodes: sources.length, audio: context.state }))
  try {
    await p.goto(pathToFileURL(html).href)
    await button('Tập từ đầu　→').click()
    await button('▷　Nghe mẫu').click()
    await p.waitForFunction(() => mode === 'sample' && t >= 1250 && sources.length > 0)
    await p.evaluate(() => context.suspend())
    await button('Tiếp tục').waitFor()
    const frozen = await state()
    console.log(scenario, 'suspend', frozen)
    assert.ok(frozen.paused && frozen.t >= 1250 && frozen.t < 6000)
    assert.equal(frozen.audio, 'suspended')
    assert.equal(frozen.nodes, 0)
    await p.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
    assert.deepEqual(await state(), frozen)

    // Hold only the next resume. Keep the original Web Audio clock and scheduling.
    await p.evaluate(() => {
      const resume = context.resume.bind(context)
      context.resume = () => {
        delete context.resume
        return new Promise((resolve, reject) => {
          window.settleResume = async fail => {
            if (fail) reject(new DOMException('test', 'NotAllowedError'))
            else { await resume(); resolve() }
          }
        })
      }
    })
    await button('Tiếp tục').click()
    await p.waitForFunction(() => typeof window.settleResume === 'function')
    const leaving = scenario.startsWith('back')
    if (leaving) {
      await button('‹ Chuẩn bị').click()
      assert.equal((await state()).page, 'setup')
    }
    await p.evaluate(fail => window.settleResume(fail), scenario.endsWith('reject'))
    if (leaving) {
      await p.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
      await button('▷　Nghe mẫu').waitFor()
      const after = await state()
      assert.equal(after.page, 'setup')
      assert.equal(after.nodes, 0)
      assert.equal(after.audio, scenario.endsWith('reject') ? 'suspended' : 'running')
    } else {
      if (scenario === 'retry-reject') {
        await button('Thử lại').waitFor()
        const failed = await state()
        console.log(scenario, 'rejected', failed)
        assert.equal(failed.page, 'audioError')
        assert.equal(failed.nodes, 0)
        await button('Thử lại').click()
      }
      await button('Tạm dừng').waitFor()
      const active = await state()
      assert.equal(active.audio, 'running')
      assert.ok(!active.paused && active.nodes > 0)
      if (scenario === 'continue') assert.ok(active.t >= frozen.t)
      else assert.ok(active.t < frozen.t)
      await p.waitForFunction(start => t > start + 100, active.t)
    }
    assert.deepEqual(errors, [])
    console.log(scenario, 'PASS', await state())
  } finally {
    await p.close()
  }
}

async function main() {
  const before = hash()
  console.log('WEB03', process.platform, process.version, 'Playwright', require('playwright/package.json').version)
  console.log('before SHA256', before)
  try {
    const browser = await chromium.launch({ channel: 'msedge', headless: true })
    try {
      console.log('Edge', browser.version())
      for (const scenario of ['continue', 'retry-reject', 'back-resolve', 'back-reject']) {
        try { await exercise(browser, scenario) }
        catch (error) { console.error(scenario, 'FAIL', error); process.exitCode = 1 }
      }
    } finally { await browser.close() }
  } finally {
    const after = hash()
    console.log('after SHA256', after)
    assert.equal(after, before, 'HTML changed during WEB03')
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
