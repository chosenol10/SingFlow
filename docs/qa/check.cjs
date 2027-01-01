// Run from repository root. Validate QA references independently of the app.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const hash = require('node:crypto')
const git = (...args) => require('node:child_process').execFileSync('git', args, {encoding:'utf8'}).trim()
console.log(new Date().toISOString(), process.platform, require('node:os').release(), process.version)
console.log('HEAD',git('rev-parse','HEAD'),'working tree')
const files = git('ls-files','-co','--exclude-standard').split('\n')
console.log('Swift / Xcode files (nonignored)',files.filter(f=>/\.swift$|project\.pbxproj$/.test(f)))
for (const name of ['PRD','ARCHITECTURE','AUDIO','TESTING','UX','GOAL','READINESS','ROADMAP']) {
  console.log(name,'SHA256',hash.createHash('sha256').update(fs.readFileSync('docs/'+name+'.md')).digest('hex'))
}
console.log('QA references only. No app under test.')
for (const [speed,seconds,position] of [[0.5,12,3000],[0.75,8,3500],[1,6,4000]]) {
  assert.equal(6/speed,seconds)
  assert.equal(2000+(12100-10000-100)*speed,position)
  console.log({speed,seconds,position})
}
for (const [shift,hz] of [[-2,392],[0,440],[2,493.88]]) {
  assert.equal(+((440*2**(shift/12)).toFixed(2)),hz)
  console.log({shift,hz})
}
const cases = fs.readFileSync('docs/qa/TEST_CASES.md','utf8')
const ids = [...cases.matchAll(/^\| (Q\d+) /gm)].map(m=>m[1])
assert.equal(ids.length,new Set(ids).size)
assert.ok(ids.length)
for(let i=1;i<=11;i++) assert.ok(cases.includes('T'+String(i).padStart(2,'0')))
console.log(ids.length,'unique cases, T01-T11 referenced')
