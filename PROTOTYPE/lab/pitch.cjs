'use strict'

// Mono normalized PCM. Periodicity alone does not identify the sound source.
function estimatePitch(samples, sampleRate, rejectAmbiguousOctave=false) {
  if (!(samples instanceof Float32Array) || !Number.isFinite(sampleRate) ||
      sampleRate < 8000 || samples.length < Math.ceil(0.035 * sampleRate)) return null

  // Inspect one octave above the accepted band to reject false subharmonics.
  const first = Math.floor(sampleRate / 2000)
  const last = Math.ceil(sampleRate / 80)
  const size = samples.length - last - 1
  let mean = 0
  for (const x of samples) mean += x
  mean /= samples.length
  if (!Number.isFinite(mean)) return null

  // Fixed overlap makes candidate lags comparable.
  let energy = 0
  for (let i = 0; i < size; i++) energy += (samples[i] - mean) ** 2
  if (energy < size * 1e-6) return null

  let left = 0
  let middle = 0
  let candidate = null
  let peak = 0
  for (let lag = first - 1; lag <= last + 1; lag++) {
    let cross = 0
    let shifted = 0
    for (let i = 0; i < size; i++) {
      const y = samples[i + lag] - mean
      cross += (samples[i] - mean) * y
      shifted += y * y
    }
    const right = shifted ? cross / Math.sqrt(energy * shifted) : 0
    // A strong second harmonic can create a peak at half the period.
    if (lag > first && middle >= 0.9 && middle > left && middle >= right) {
      const period = lag - 1 + 0.5 * (left - right) / (left - 2 * middle + right)
      if (candidate === null) {
        candidate = period
        peak = middle
        if (peak >= 0.99) break
      } else if (Math.abs(period - 2 * candidate) < 0.05 * candidate &&
                 middle > peak + 0.01) {
        candidate = period
        break
      }
    }
    left = middle
    middle = right
  }
  if (candidate === null) return null
  const hz = sampleRate / candidate
  if(hz<80||hz>1000)return null
  if(hz<160)return hz
  // Compare residuals on identical samples at the estimated period and twice it.
  const end=samples.length-Math.ceil(2*candidate)-1
  function residual(delay){
    const lag=Math.floor(delay), fraction=delay-lag
    let error=0, power=0
    for(let i=0;i<end;i++){
      const delayed=samples[i+lag]*(1-fraction)+samples[i+lag+1]*fraction
      error+=(samples[i]-delayed)**2
      power+=samples[i]**2+delayed**2
    }
    return error/power
  }
  const short=residual(candidate)
  const doubledPeriod=short>.0001&&residual(2*candidate)<short*.1
  if(doubledPeriod&&!rejectAmbiguousOctave)return hz/2
  // In a noisy window the residual can hide a weak but coherent fundamental.
  if(samples.length===2048&&hz>=164){
    let real=0,imaginary=0,power=0
    for(let i=0;i<samples.length;i++){
      const v=samples[i]-mean
      const weight=.5-.5*Math.cos(2*Math.PI*i/(samples.length-1))
      const phase=Math.PI*i/candidate
      real+=weight*v*Math.cos(phase)
      imaginary+=weight*v*Math.sin(phase)
      power+=v*v
    }
    const ratio=4*Math.hypot(real,imaginary)/Math.sqrt(2*power*samples.length)
    if(ratio>.015)return hz/2
    if(rejectAmbiguousOctave&&ratio>.003)return null
  }
  return doubledPeriod?hz/2:hz
}

if(typeof module!=='undefined')module.exports = { estimatePitch }
