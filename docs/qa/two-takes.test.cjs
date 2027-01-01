'use strict'

const assert = require('node:assert/strict')

// One synthetic signed cents value per target bin, null for missing voice.
// The occurrence key identifies a syllable even when the text repeats.
const occurrence = 'lesson1/v1/phrase1/la/1'
const repeat = (value, count) => Array(count).fill(value)
const covered = (value, count) => [...repeat(value, count), ...repeat(null, 100 - count)]
function vector(id, direction, first, second, outcome, secondKey = occurrence) {
  return { id, direction, first: { key: occurrence, bins: first },
    second: { key: secondKey, bins: second }, expected: outcome }
}

// Hand-computed answers, independent of the reference evaluator below.
const vectors = [
  vector('QA02-01 low, raise', 'raise', [-90], [-35], 'improved'),
  vector('QA02-02 high, lower', 'lower', [90], [35], 'improved'),
  vector('QA02-03 wrong direction despite gain', 'lower', [-90], [-35], 'wrong-direction'),
  vector('QA02-04 wrong direction high', 'raise', [90], [0], 'wrong-direction'),
  vector('QA02-05 no answer', null, [-90], [0], 'missing-direction'),
  vector('QA02-06 first 59 percent', 'raise', covered(-90, 59), covered(-35, 100), 'insufficient'),
  vector('QA02-07 second 59 percent', 'raise', covered(-90, 100), covered(-35, 59), 'insufficient'),
  vector('QA02-08 both 60 percent', 'raise', covered(-90, 60), covered(-70, 60), 'improved'),
  vector('QA02-09 silence', 'raise', [-90], [null], 'insufficient'),
  vector('QA02-10 no target bins', 'raise', [], [], 'insufficient'),
  vector('QA02-11 repeated text, different position', 'raise', [-90], [-10], 'changed-word', 'lesson1/v1/phrase1/la/2'),
  vector('QA02-12 different word', 'raise', [-90], [0], 'changed-word', 'lesson1/v1/phrase1/mi/1'),
  vector('QA02-13 gain 19.99', 'lower', [80], [60.01], 'too-small'),
  vector('QA02-14 gain exactly 20', 'lower', [80], [60], 'improved'),
  vector('QA02-15 gain 20.01', 'lower', [80], [59.99], 'improved'),
  vector('QA02-16 overshoot gain 10', 'raise', [-90], [80], 'too-small'),
  vector('QA02-17 overshoot gain 55', 'raise', [-90], [35], 'improved'),
  vector('QA02-18 worse after crossing', 'lower', [90], [-95], 'too-small'),
  vector('QA02-19 exactly 50', 'raise', [-50], [0], 'not-eligible-word'),
  vector('QA02-20 just above 50', 'lower', [50.01], [0], 'improved'),
  vector('QA02-21 opposite signs cancel', 'lower', [-90, 90], [0, 0], 'review'),
  vector('QA02-22 zero error', 'raise', [0], [0], 'not-eligible-word'),
  vector('QA02-23 signed median -60, absolute median 90', 'raise', [100, -90, -60], [70, 70, 70], 'improved'),
  vector('QA02-24 second absolute median 85', 'raise', [-90, -90], [85, -85], 'too-small'),
  vector('QA02-25 even median 75, gain 19', 'lower', [100, 60, 90, 50], [56, 56, 56, 56], 'too-small'),
  vector('QA02-26 median resists outlier', 'raise', [-70, 900, -80], [60, 60, 60], 'improved'),
  vector('QA02-27 missing position', 'raise', [-90], [0], 'missing-word', null),
]

function median(values) {
  const ordered = [...values].sort((a, b) => a - b)
  const mid = Math.floor(ordered.length / 2)
  return ordered.length % 2 ? ordered[mid] : (ordered[mid - 1] + ordered[mid]) / 2
}

function measure({ bins }) {
  const voiced = bins.filter(Number.isFinite)
  if (!bins.length || voiced.length * 5 < bins.length * 3) return null
  return { signed: median(voiced), error: median(voiced.map(Math.abs)) }
}

function classify({ first, second, direction }) {
  if (!first.key || !second.key) return 'missing-word'
  if (first.key !== second.key) return 'changed-word'
  const a = measure(first)
  const b = measure(second)
  if (!a || !b) return 'insufficient'
  if (Math.abs(a.signed) <= 50) return a.error > 50 ? 'review' : 'not-eligible-word'
  if (!direction) return 'missing-direction'
  if (direction !== (a.signed < 0 ? 'raise' : 'lower')) return 'wrong-direction'
  return a.error - b.error >= 20 ? 'improved' : 'too-small'
}

// Consumers can load the fixed vectors without starting a test run.
module.exports = vectors
if (require.main === module) {
  const test = require('node:test')
  for (const item of vectors) {
    test(item.id, t => {
      const actual = classify(item)
      t.diagnostic(JSON.stringify({ expected: item.expected, actual }))
      assert.equal(actual, item.expected)
    })
  }
}
