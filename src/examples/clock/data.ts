// Cities for the world clock, and what a fresh install starts with.

export interface City {
  id: string
  name: string
  country: string
  timeZone: string
}

export const cities: City[] = [
  { id: 'london', name: 'London', country: 'United Kingdom', timeZone: 'Europe/London' },
  { id: 'madrid', name: 'Madrid', country: 'Spain', timeZone: 'Europe/Madrid' },
  { id: 'reykjavik', name: 'Reykjavík', country: 'Iceland', timeZone: 'Atlantic/Reykjavik' },
  { id: 'cairo', name: 'Cairo', country: 'Egypt', timeZone: 'Africa/Cairo' },
  { id: 'nairobi', name: 'Nairobi', country: 'Kenya', timeZone: 'Africa/Nairobi' },
  { id: 'dubai', name: 'Dubai', country: 'United Arab Emirates', timeZone: 'Asia/Dubai' },
  { id: 'mumbai', name: 'Mumbai', country: 'India', timeZone: 'Asia/Kolkata' },
  { id: 'bangkok', name: 'Bangkok', country: 'Thailand', timeZone: 'Asia/Bangkok' },
  { id: 'seoul', name: 'Seoul', country: 'South Korea', timeZone: 'Asia/Seoul' },
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', timeZone: 'Asia/Tokyo' },
  { id: 'sydney', name: 'Sydney', country: 'Australia', timeZone: 'Australia/Sydney' },
  { id: 'auckland', name: 'Auckland', country: 'New Zealand', timeZone: 'Pacific/Auckland' },
  { id: 'honolulu', name: 'Honolulu', country: 'United States', timeZone: 'Pacific/Honolulu' },
  { id: 'los-angeles', name: 'Los Angeles', country: 'United States', timeZone: 'America/Los_Angeles' },
  { id: 'mexico', name: 'Mexico City', country: 'Mexico', timeZone: 'America/Mexico_City' },
  { id: 'new-york', name: 'New York', country: 'United States', timeZone: 'America/New_York' },
  { id: 'bogota', name: 'Bogotá', country: 'Colombia', timeZone: 'America/Bogota' },
  { id: 'buenos-aires', name: 'Buenos Aires', country: 'Argentina', timeZone: 'America/Argentina/Buenos_Aires' },
  { id: 'sao-paulo', name: 'São Paulo', country: 'Brazil', timeZone: 'America/Sao_Paulo' },
]

export const cityById = (id: string) => cities.find((c) => c.id === id)

export const defaultCities = ['tokyo', 'new-york', 'london']

export interface Alarm {
  id: number
  /** HH:MM, 24-hour */
  time: string
  label: string
  /** Days it repeats, 0 = Sunday … 6 = Saturday; empty = once */
  days: number[]
  on: boolean
  vibrate: boolean
}

export const defaultAlarms: Alarm[] = [
  { id: 1, time: '06:45', label: 'Run', days: [1, 3, 5], on: true, vibrate: true },
  { id: 2, time: '07:30', label: 'Work', days: [1, 2, 3, 4, 5], on: true, vibrate: false },
  { id: 3, time: '09:00', label: 'Weekend', days: [0, 6], on: false, vibrate: false },
  { id: 4, time: '22:30', label: 'Wind down', days: [], on: false, vibrate: true },
]

/** One-tap timer presets, in seconds */
export const presets = [60, 5 * 60, 10 * 60, 25 * 60]
