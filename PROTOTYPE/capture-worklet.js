class PhraseCapture extends AudioWorkletProcessor {
  constructor({processorOptions}) {
    super()
    this.start = processorOptions.startFrame
    this.end = this.start + 6 * sampleRate
    this.hop = Math.round(sampleRate / 100)
    this.next = this.start + 1024 + Math.round(this.hop / 2)
    this.ring = new Float32Array(2048)
    this.count = 0
  }

  process(inputs) {
    const channel = inputs[0]?.[0]
    if (!channel) return true
    for (let i = 0; i < channel.length; i++) {
      const frame = currentFrame + i + 1
      this.ring[this.count++ % this.ring.length] = frame>this.start&&frame<=this.end?channel[i]:0
      if (frame < this.next) continue
      const center = frame - this.ring.length / 2
      if (center >= this.end) {
        this.ring.fill(0)
        this.port.postMessage({done:true})
        return false
      }
      if (this.count >= this.ring.length) {
        const pcm = new Float32Array(this.ring.length)
        const offset = this.count % this.ring.length
        pcm.set(this.ring.subarray(offset))
        pcm.set(this.ring.subarray(0,offset),this.ring.length-offset)
        this.port.postMessage({pcm,ms:(center-this.start)*1000/sampleRate},[pcm.buffer])
      }
      this.next += this.hop
    }
    return true
  }
}
registerProcessor('phrase-capture', PhraseCapture)
