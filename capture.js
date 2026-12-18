// Average input samples down to 16 kHz. Emit one 40 ms PCM packet at a time.
class VoiceCapture extends AudioWorkletProcessor {
  constructor() {
    super()
    this.phase = 0
    this.sum = 0
    this.n = 0
    this.i = 0
    this.block = new Int16Array(640)
  }
  process(inputs) {
    const input = inputs[0]?.[0]
    if (!input) return true
    for (const x of input) {
      this.sum += x
      this.n++
      this.phase += 16000
      if (this.phase < sampleRate) continue
      this.phase -= sampleRate
      this.block[this.i++] = Math.round(
        Math.max(-1, Math.min(1, this.sum / this.n)) * 32767,
      )
      this.sum = this.n = 0
      if (this.i === 640) {
        this.port.postMessage(this.block.buffer, [this.block.buffer])
        this.block = new Int16Array(640)
        this.i = 0
      }
    }
    return true
  }
}
registerProcessor('boli-capture', VoiceCapture)
