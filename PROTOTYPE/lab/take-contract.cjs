'use strict'
const evaluator = typeof module==='undefined' ? {evaluate} : require('./evaluate.cjs')

function requireValid(ok, field) {
  if (!ok) throw new RangeError('Invalid ' + field)
}

function validId(value) {
  return typeof value === 'string' && /^[a-zA-Z0-9_-]{1,64}$/.test(value)
}

// Compile once from the trusted Lesson v1, never from captured frames.
function targetStarts(lesson, phraseId, syllableId) {
  requireValid(Array.isArray(lesson.phrases), 'phrases')
  const matches = lesson.phrases.filter(p => p?.id === phraseId)
  requireValid(matches.length === 1, 'phraseId')
  const phrase = matches[0]
  requireValid(Number.isInteger(phrase.startMs) && phrase.startMs >= 0 &&
    Number.isInteger(phrase.endMs) && phrase.endMs <= 1800000 &&
    phrase.endMs > phrase.startMs && Array.isArray(phrase.notes), 'phrase')
  const starts = []
  let previousEnd = phrase.startMs
  let selectedEnd
  for (const note of phrase.notes) {
    requireValid(validId(note?.syllableId) && Number.isInteger(note.startMs) &&
      Number.isInteger(note.endMs) && note.startMs >= previousEnd &&
      note.endMs > note.startMs && note.endMs <= phrase.endMs, 'note')
    previousEnd = note.endMs
    if (note.syllableId !== syllableId) continue
    requireValid(selectedEnd === undefined || selectedEnd === note.startMs, 'syllableId')
    selectedEnd = note.endMs
    // Restart the ten-ms grid at each note, including a short final bin.
    for (let ms = note.startMs; ms < note.endMs; ms += 10) starts.push(ms)
  }
  requireValid(starts.length > 0, 'syllableId')
  return starts
}

// Tokens are anonymous, session-local Symbols issued by the caller.
function createTakeContract(lesson, selection) {
  requireValid(lesson?.schemaVersion === 1 && validId(lesson.id) &&
    Number.isSafeInteger(lesson.version) && lesson.version > 0, 'lesson')
  const {phraseId, syllableId, deviceToken, routeToken, speed, transpose,
    firstToken, secondToken} = selection
  requireValid(validId(phraseId) && validId(syllableId), 'selection')
  const tokens = [deviceToken, routeToken, firstToken, secondToken]
  requireValid(tokens.every(t => typeof t === 'symbol' && t.description === undefined) &&
    new Set(tokens).size === tokens.length, 'tokens')
  requireValid([0.5, 0.75, 1].includes(speed), 'speed')
  requireValid(Number.isInteger(transpose) && Math.abs(transpose) <= 3, 'transpose')
  const starts = targetStarts(lesson, phraseId, syllableId)
  const expected = {lessonId: lesson.id, version: lesson.version, phraseId, syllableId,
    deviceToken, routeToken, speed, transpose}
  const key = JSON.stringify([lesson.id, lesson.version, phraseId, syllableId])

  function normalize(take, token) {
    requireValid(take?.takeToken === token, 'takeToken')
    for (const [field, value] of Object.entries(expected)) {
      requireValid(take[field] === value, field)
    }
    const bins = take.bins
    requireValid(Array.isArray(bins) && bins.length === starts.length, 'binCount')
    return {key, bins: starts.map((ms, i) => {
      requireValid(Object.hasOwn(bins, i), 'missingBin')
      const bin = bins[i]
      requireValid(bin?.startMs === ms, 'startMs')
      const cents = bin.cents
      requireValid(cents === null || Number.isFinite(cents), 'cents')
      return cents
    })}
  }

  return function evaluatePair({first, second, direction}) {
    requireValid(direction === 'raise' || direction === 'lower', 'direction')
    const a = normalize(first, firstToken)
    const b = normalize(second, secondToken)
    return evaluator.evaluate({first:a,second:b,direction})
  }
}

if(typeof module!=='undefined')module.exports = {createTakeContract}
