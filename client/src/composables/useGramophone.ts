import { ref } from 'vue'

const isPlaying = ref(false)
let music: HTMLAudioElement | null = null
let audioContext: AudioContext | null = null

function playNote(frequency: number, duration = 0.45) {
  if (!audioContext) return

  const oscillator = audioContext.createOscillator()
  const gain = audioContext.createGain()
  const start = audioContext.currentTime
  oscillator.type = 'triangle'
  oscillator.frequency.value = frequency
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(0.07, start + 0.025)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  oscillator.connect(gain)
  gain.connect(audioContext.destination)
  oscillator.start(start)
  oscillator.stop(start + duration + 0.05)
}

function stop() {
  isPlaying.value = false
  music?.pause()
}

async function start() {
  music ??= new Audio('/audio/calm-island-salsa.mp3')
  music.loop = true
  isPlaying.value = true

  try {
    if (!audioContext && typeof window.AudioContext !== 'undefined') {
      audioContext = new AudioContext()
    }
    await music.play()
  } catch (error) {
    isPlaying.value = false
    console.error('Record playback failed', error)
  }
}

export function playUiNote(frequency: number, duration = 0.3) {
  if (!isPlaying.value) return
  if (!audioContext && typeof window.AudioContext !== 'undefined') {
    audioContext = new AudioContext()
  }
  playNote(frequency, duration)
}

export function playClapperTick() {
  if (!audioContext || !isPlaying.value) return

  const start = audioContext.currentTime
  const oscillator = audioContext.createOscillator()
  const gain = audioContext.createGain()
  oscillator.type = 'triangle'
  oscillator.frequency.setValueAtTime(1100, start)
  oscillator.frequency.exponentialRampToValueAtTime(240, start + 0.045)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(0.05, start + 0.004)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.065)
  oscillator.connect(gain)
  gain.connect(audioContext.destination)
  oscillator.start(start)
  oscillator.stop(start + 0.08)
}

export function useGramophone() {
  function toggle() {
    if (isPlaying.value) stop()
    else start()
  }

  return { isPlaying, toggle }
}
