// Keep a local snapshot so visitors and builds never need an API key or a live request.
import { writeFile } from 'node:fs/promises'

const fields = {
  temperature: 'temperature_2m_mean',
  humidity: 'relative_humidity_2m_mean',
  precipitation: 'precipitation_sum',
  wind: 'wind_speed_10m_max',
  code: 'weather_code',
}
const weather = {}
for (const year of [2025, 2026]) {
  const query = new URLSearchParams({
    latitude: '42.347',
    longitude: '-71.125',
    timezone: 'America/New_York',
    start_date: year + '-05-01',
    end_date: year + '-12-21',
    daily: Object.values(fields).join(','),
  })
  const response = await fetch('https://archive-api.open-meteo.com/v1/archive?' + query)
  if (!response.ok) throw Error(await response.text())
  const { daily } = await response.json()
  weather[year] = {}
  for (const [index, date] of daily.time.entries()) {
    const day = {}
    for (const [name, field] of Object.entries(fields)) {
      const value = daily[field][index]
      if (!Number.isFinite(value)) throw Error('Missing ' + field + ' for ' + date)
      day[name] = value
    }
    weather[year][date.slice(5)] = day
  }
  console.log(year, daily.time.length, 'days')
}
await writeFile('fall26/weather.json', JSON.stringify(weather, null, 2) + '\n')
