'use strict'
const pitchEstimator = typeof module==='undefined' ? estimatePitch : require('./pitch.cjs').estimatePitch

// Lab only. Each frame represents one target time bin on a single syllable.
function measureTake(key, frames, sampleRate) {
  return {key, bins: frames.map(({pcm, targetHz}) => {
    if (!Number.isFinite(targetHz) || targetHz <= 0) throw new RangeError('Invalid target')
    const hz = pitchEstimator(pcm, sampleRate)
    if (hz === null) return null
    const cents = 1200 * Math.log2(hz / targetHz)
    if (!Number.isFinite(cents)) throw new RangeError('Invalid pitch ratio')
    return cents
  })}
}

function middle(data) {
  data.sort((x,y)=>x-y)
  return (data[Math.floor((data.length-1)/2)] + data[Math.floor(data.length/2)])/2
}

// Proposed thresholds from GOAL. The caller must keep capture conditions fixed.
function evaluate({first, second, direction}) {
  if ([first,second].some(t=>typeof t?.key !== 'string'||!t.key.trim())) return 'missing-word'
  if (first.key !== second.key) return 'changed-word'
  for(const {bins} of [first,second]){
    if(!Array.isArray(bins)) throw new TypeError('Expected time bins')
    for(const value of bins) if(value!==null&&!Number.isFinite(value)) throw new RangeError('Invalid cents')
  }
  if(first.bins.length!==second.bins.length)return 'insufficient'
  const takes = sharedBins(first.bins, second.bins).map(bins => {
    const voiced = bins.filter(Number.isFinite)
    if (!bins.length || voiced.length / bins.length < .6) return null
    return middle(voiced.map(Math.abs))
  })
  const [a,b] = takes
  if (a === null || b === null) return 'insufficient'
  const firstVoiced = first.bins.filter(Number.isFinite)
  const bias = middle(firstVoiced)
  if (Math.abs(bias) <= 50) return middle(firstVoiced.map(Math.abs)) > 50 ? 'review' : 'not-eligible-word'
  if (!direction) return 'missing-direction'
  if (direction !== (bias > 0 ? 'lower' : 'raise')) return 'wrong-direction'
  return reachesImprovementThreshold(a - b) ? 'improved' : 'too-small'
}
function reachesImprovementThreshold(delta) {
  return delta >= 20 - 1e-9
}
function sharedBins(first, second) {
  return [first, second].map(bins => bins.map((value, i) =>
    Number.isFinite(first[i]) && Number.isFinite(second[i]) ? value : null))
}
if(typeof module!=='undefined')module.exports = {measureTake, evaluate, sharedBins}
