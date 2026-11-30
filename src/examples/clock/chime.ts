// The ringing sound, made live with the Web Audio API: a soft rising arpeggio of bell-like tones (a sine with a
// quiet octave above it, struck and left to decay), repeated every 1.6 seconds until stopped.
let ctx: AudioContext | null = null
let loop: ReturnType<typeof setInterval> | undefined

function bell(at: number, freq: number) {
  if (!ctx) return
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0, at)
  gain.gain.linearRampToValueAtTime(0.18, at + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.2)
  gain.connect(ctx.destination)
  for (const [mult, level] of [[1, 1], [2, 0.25]] as const) {
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    g.gain.value = level
    osc.type = 'sine'
    osc.frequency.value = freq * mult
    osc.connect(g).connect(gain)
    osc.start(at)
    osc.stop(at + 1.3)
  }
}

function phrase() {
  if (!ctx) return
  const t = ctx.currentTime + 0.02
  // E5 G#5 B5 E6
  ;[659.25, 830.61, 987.77, 1318.51].forEach((f, i) => bell(t + i * 0.14, f))
}

export function startChime() {
  stopChime()
  try {
    ctx ??= new AudioContext()
    void ctx.resume()
  } catch {
    return
  }
  phrase()
  loop = setInterval(phrase, 1600)
}

export function stopChime() {
  clearInterval(loop)
  loop = undefined
}
