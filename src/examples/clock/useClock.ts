// Chime's state, shared by every view and kept at module level so a running timer or stopwatch carries on
// while you switch tabs: the time now, alarms (saved in localStorage), the timer, the stopwatch, the world
// clock's cities and whatever is ringing.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { defaultAlarms, defaultCities, type Alarm } from './data'
import { startChime, stopChime } from './chime'

const STORE = 'chime-example'
const saved = (() => {
  try { return JSON.parse(localStorage.getItem(STORE) ?? 'null') as { alarms?: Alarm[]; cities?: string[] } | null } catch { return null }
})()

const now = ref(Date.now())
const alarms = ref<Alarm[]>(saved?.alarms ?? defaultAlarms.map((a) => ({ ...a, days: [...a.days] })))
const cityIds = ref<string[]>(saved?.cities ?? [...defaultCities])
watch([alarms, cityIds], () => {
  localStorage.setItem(STORE, JSON.stringify({ alarms: alarms.value, cities: cityIds.value }))
}, { deep: true })

// ── Timer ──
type TimerState = 'idle' | 'running' | 'paused'
const timer = ref({ total: 5 * 60_000, endsAt: 0, left: 5 * 60_000, state: 'idle' as TimerState })
const timerLeft = computed(() =>
  timer.value.state === 'running' ? Math.max(0, timer.value.endsAt - now.value) : timer.value.left,
)

// ── Stopwatch ──
const stopwatch = ref({ startedAt: 0, banked: 0, running: false, laps: [] as number[] })
const elapsed = computed(() => stopwatch.value.banked + (stopwatch.value.running ? now.value - stopwatch.value.startedAt : 0))

// ── Ringing ──
export interface Ringing { kind: 'alarm' | 'timer'; title: string; alarmId?: number }
const ringing = ref<Ringing | null>(null)
function ring(r: Ringing) {
  ringing.value = r
  startChime()
  navigator.vibrate?.([400, 200, 400, 200, 400])
}
function stopRinging() {
  ringing.value = null
  stopChime()
}

// ── Ticking ── one frame loop while anything is mounted: smooth seconds hands and stopwatch hundredths
let users = 0
let raf = 0
let lastMinute = ''
function frame() {
  now.value = Date.now()
  checkAlarms()
  if (timer.value.state === 'running' && timerLeft.value <= 0) {
    timer.value = { ...timer.value, state: 'idle', left: timer.value.total }
    ring({ kind: 'timer', title: `${format(timer.value.total)} timer` })
  }
  raf = requestAnimationFrame(frame)
}
function checkAlarms() {
  const d = new Date(now.value)
  const hm = `${pad(d.getHours())}:${pad(d.getMinutes())}`
  if (hm === lastMinute) return
  lastMinute = hm
  for (const a of alarms.value) {
    if (!a.on || a.time !== hm) continue
    if (a.days.length && !a.days.includes(d.getDay())) continue
    if (!a.days.length) a.on = false
    ring({ kind: 'alarm', title: a.label || 'Alarm', alarmId: a.id })
  }
}

export const pad = (n: number) => String(n).padStart(2, '0')
/** 1:05:09, 5:09, 0:09 */
export function format(ms: number) {
  const s = Math.ceil(ms / 1000)
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`
}

/** How long until an alarm next rings, in ms */
export function untilAlarm(a: Alarm, from = Date.now()) {
  const [h, m] = a.time.split(':').map(Number) as [number, number]
  const base = new Date(from)
  for (let add = 0; add <= 7; add++) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + add, h, m)
    if (d.getTime() <= from) continue
    if (!a.days.length || a.days.includes(d.getDay())) return d.getTime() - from
  }
  return Infinity
}
/** "8 hours and 12 minutes" */
export function inWords(ms: number) {
  const minutes = Math.max(1, Math.round(ms / 60_000))
  const d = Math.floor(minutes / 1440)
  const h = Math.floor((minutes % 1440) / 60)
  const m = minutes % 60
  const part = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`
  const parts = [d && part(d, 'day'), h && part(h, 'hour'), m && part(m, 'minute')].filter(Boolean) as string[]
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0]!
}

export function useClock() {
  onMounted(() => { if (users++ === 0) raf = requestAnimationFrame(frame) })
  onBeforeUnmount(() => {
    if (--users === 0) {
      cancelAnimationFrame(raf)
      stopRinging()
    }
  })

  const nextAlarm = computed(() => {
    let best: { alarm: Alarm; in: number } | null = null
    for (const a of alarms.value) {
      if (!a.on) continue
      const t = untilAlarm(a, now.value)
      if (!best || t < best.in) best = { alarm: a, in: t }
    }
    return best
  })

  return {
    now,
    alarms,
    nextAlarm,
    cityIds,
    timer,
    timerLeft,
    stopwatch,
    elapsed,
    ringing,
    ring,
    stopRinging,
    // Timer
    setTimer(ms: number) { timer.value = { total: ms, endsAt: 0, left: ms, state: 'idle' } },
    startTimer() {
      if (timer.value.left <= 0) return
      timer.value = { ...timer.value, endsAt: Date.now() + timer.value.left, state: 'running' }
    },
    pauseTimer() { timer.value = { ...timer.value, left: timerLeft.value, state: 'paused' } },
    resetTimer() { timer.value = { ...timer.value, left: timer.value.total, state: 'idle' } },
    addMinute() {
      const t = timer.value
      if (t.state === 'running') timer.value = { ...t, endsAt: t.endsAt + 60_000, total: t.total + 60_000 }
      else timer.value = { ...t, left: t.left + 60_000, total: t.total + 60_000 }
    },
    // Stopwatch
    toggleStopwatch() {
      const s = stopwatch.value
      stopwatch.value = s.running
        ? { ...s, running: false, banked: elapsed.value }
        : { ...s, running: true, startedAt: Date.now() }
    },
    lap() { stopwatch.value = { ...stopwatch.value, laps: [elapsed.value, ...stopwatch.value.laps] } },
    resetStopwatch() { stopwatch.value = { startedAt: 0, banked: 0, running: false, laps: [] } },
  }
}
