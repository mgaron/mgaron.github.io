import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun,
  Thermometer,
  Droplets,
  CloudRainWind,
  Wind,
  Leaf,
} from '@lucide/vue'
import weatherData from './weather.json'
import photoData from './photos.json'

export const years = [2026, 2025] as const
export type Year = (typeof years)[number]
export const metrics = {
  temperature: { label: 'Temperature', unit: '°C', icon: Thermometer },
  humidity: { label: 'Humidity', unit: '%', icon: Droplets },
  precipitation: { label: 'Precipitation', unit: ' mm', icon: CloudRainWind },
  wind: { label: 'Wind', unit: ' km/h', icon: Wind },
  colors: { label: 'Leaf color', unit: '%', icon: Leaf },
}
export type Metric = keyof typeof metrics
type Weather = Record<Exclude<Metric, 'colors'> | 'code', number>
export const weather: Record<Year, Record<string, Weather>> = weatherData
export const dates = Object.keys(weather[2026])
export const months = [...new Set(dates.map((day) => day.slice(0, 2)))]
export const monthName = (month: string) =>
  new Date(2026, Number(month) - 1).toLocaleString('en-US', { month: 'long' })
export const formatDay = (day: string) => monthName(day.slice(0, 2)).slice(0, 3) + ' ' + Number(day.slice(3))
export function condition(code: number) {
  if (code === 0) return { name: 'Clear', icon: Sun }
  if (code <= 2) return { name: 'Partly cloudy', icon: CloudSun }
  if (code === 3) return { name: 'Overcast', icon: Cloud }
  if (code <= 48) return { name: 'Fog', icon: CloudFog }
  if (code >= 95) return { name: 'Thunderstorms', icon: CloudLightning }
  if ((code >= 71 && code <= 77) || code >= 85) return { name: 'Snow', icon: CloudSnow }
  return { name: code <= 57 ? 'Drizzle' : 'Rain', icon: CloudRain }
}

export const palette = {
  green: '#789344',
  yellow: '#e5b532',
  orange: '#e27828',
  red: '#b93526',
  brown: '#885337',
  white: '#f2eee1',
  other: '#aca9a2',
}
export type Color = keyof typeof palette
export const colors = Object.keys(palette) as Color[]
export const yearColor = { 2026: '#c35423', 2025: '#397876' }
export const photos = photoData.map((p) => {
  const year = Number(p.date.slice(0, 4)) as Year
  const day = p.date.slice(5, 10)
  return {
    ...p,
    year,
    day,
    month: day.slice(0, 2),
    weather: weather[year][day],
    dominant: colors.reduce((a, b) => (p.colors[a] >= p.colors[b] ? a : b)),
    thumb: './thumbs/' + year + '-' + p.name + '.webp',
    original: (year === 2026 ? './' : '../fall25/') + 'photos/' + p.name,
  }
})
export type Photo = (typeof photos)[number]
export function colorShares(items: Photo[]) {
  return colors.map((name) => ({
    name,
    percent: items.length ? items.reduce((sum, p) => sum + p.colors[name], 0) / items.length : 0,
  }))
}

// Lead each collection with a selection of contrasting details, then show the rest newest first.
const picks = {
  2026: [
    3722, 1768, 3054, 2855, 2937, 3142, 2372, 3088, 3845, 2848, 4206, 3626, 3567, 3633, 2542, 9317, 3551,
    3580,
  ],
  2025: [6517, 6225, 6265, 6413, 6338, 6794, 4899, 6536, 6636, 6234, 6511, 6337],
}
function rank(p: Photo) {
  const index = picks[p.year].indexOf(Number(p.name.slice(4, 8)))
  return index < 0 ? Infinity : index
}
export function featured(a: Photo, b: Photo) {
  return rank(a) - rank(b) || b.date.localeCompare(a.date)
}
