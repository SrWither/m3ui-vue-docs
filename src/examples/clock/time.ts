// Time in other time zones, with Intl (one cached formatter per zone).
const formatters = new Map<string, Intl.DateTimeFormat>()
function formatter(timeZone: string | undefined) {
  const key = timeZone ?? 'local'
  let f = formatters.get(key)
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric' })
    formatters.set(key, f)
  }
  return f
}

export interface TimeParts { year: number; month: number; day: number; hour: number; minute: number; second: number }

export function partsIn(ms: number, timeZone?: string): TimeParts {
  const out: Record<string, number> = {}
  for (const p of formatter(timeZone).formatToParts(ms)) if (p.type !== 'literal') out[p.type] = Number(p.value)
  return { year: out.year!, month: out.month!, day: out.day!, hour: out.hour! % 24, minute: out.minute!, second: out.second! }
}

/** Hours ahead of (or behind) the local time, e.g. 9 or -3.5 */
export function offsetHours(ms: number, timeZone: string) {
  const a = partsIn(ms, timeZone)
  const b = partsIn(ms)
  const there = Date.UTC(a.year, a.month - 1, a.day, a.hour, a.minute)
  const here = Date.UTC(b.year, b.month - 1, b.day, b.hour, b.minute)
  return Math.round((there - here) / 900_000) / 4
}

/** "Today, 3 hours ahead", "Yesterday, 5 hours behind" */
export function relativeDay(ms: number, timeZone: string) {
  const diff = offsetHours(ms, timeZone)
  const a = partsIn(ms, timeZone)
  const b = partsIn(ms)
  const dayDiff = Math.round((Date.UTC(a.year, a.month - 1, a.day) - Date.UTC(b.year, b.month - 1, b.day)) / 86_400_000)
  const day = dayDiff === 0 ? 'Today' : dayDiff > 0 ? 'Tomorrow' : 'Yesterday'
  if (diff === 0) return `${day}, same time`
  const h = Math.abs(diff)
  const hours = Number.isInteger(h) ? `${h} hour${h === 1 ? '' : 's'}` : `${Math.floor(h)}h ${(h % 1) * 60}m`
  return `${day}, ${hours} ${diff > 0 ? 'ahead' : 'behind'}`
}

/** 7:05 or 19:05, and AM/PM apart so it can be set smaller */
export function clockText(ms: number, timeZone: string | undefined, h24: boolean) {
  const p = partsIn(ms, timeZone)
  const m = String(p.minute).padStart(2, '0')
  if (h24) return { time: `${String(p.hour).padStart(2, '0')}:${m}`, period: '' }
  return { time: `${p.hour % 12 || 12}:${m}`, period: p.hour < 12 ? 'AM' : 'PM' }
}

/** An alarm's HH:MM as the clock shows it */
export function alarmText(hm: string, h24: boolean) {
  const [h, m] = hm.split(':').map(Number) as [number, number]
  if (h24) return { time: hm, period: '' }
  return { time: `${h % 12 || 12}:${String(m).padStart(2, '0')}`, period: h < 12 ? 'AM' : 'PM' }
}
