"use client"

// Sons suaves gerados via Web Audio API — sem necessidade de arquivos externos.
let ctx: AudioContext | null = null

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  return ctx
}

function tone(freq: number, start: number, duration: number, type: OscillatorType = "sine", gain = 0.15) {
  const audio = getCtx()
  if (!audio) return
  const osc = audio.createOscillator()
  const g = audio.createGain()
  osc.type = type
  osc.frequency.value = freq
  osc.connect(g)
  g.connect(audio.destination)
  const t = audio.currentTime + start
  g.gain.setValueAtTime(0, t)
  g.gain.linearRampToValueAtTime(gain, t + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, t + duration)
  osc.start(t)
  osc.stop(t + duration + 0.05)
}

export function playCorrect() {
  // Arpejo alegre ascendente
  tone(523.25, 0, 0.18) // C5
  tone(659.25, 0.12, 0.18) // E5
  tone(783.99, 0.24, 0.3) // G5
}

export function playWrong() {
  // Som suave e gentil de "tente de novo"
  tone(311.13, 0, 0.2, "triangle", 0.1)
  tone(261.63, 0.14, 0.25, "triangle", 0.1)
}

export function playStar() {
  tone(987.77, 0, 0.15, "sine", 0.12)
  tone(1318.51, 0.1, 0.25, "sine", 0.12)
}

export function playClick() {
  tone(440, 0, 0.08, "sine", 0.08)
}

export function playFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5]
  notes.forEach((n, i) => tone(n, i * 0.18, 0.35, "triangle", 0.14))
}

// Garante que o contexto de áudio seja retomado após interação do usuário
export function resumeAudio() {
  const audio = getCtx()
  if (audio && audio.state === "suspended") {
    void audio.resume()
  }
}
