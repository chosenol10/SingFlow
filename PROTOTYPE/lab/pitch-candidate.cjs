'use strict'
const {estimatePitch: baseline} = require('./pitch.cjs')

// Only revisit exceptionally periodic frames. Compare fractional delays
// on identical sample support to avoid integer-lag rounding bias.
function estimatePitch(samples, rate) {
  const hz = baseline(samples, rate)
  if (hz === null || hz < 160) return hz
  const period = rate / hz
  const end = samples.length - Math.ceil(2 * period) - 1
  function residual(delay) {
    const lag = Math.floor(delay)
    const fraction = delay - lag
    let error = 0, energy = 0
    for (let i = 0; i < end; i++) {
      const y = samples[i + lag] * (1 - fraction) + samples[i + lag + 1] * fraction
      error += (samples[i] - y) ** 2
      energy += samples[i] ** 2 + y ** 2
    }
    return error / energy
  }
  const short = residual(period)
  return short > 0.0001 && residual(2 * period) < short * 0.1 ? hz / 2 : hz
}
module.exports = {estimatePitch}
