import { civilDate, compareDates } from './occasions.mjs'

export const SEASON_ZONE = 'Asia/Kolkata'
export const SEASON_QUERY = 'theme'

const CHRISTMAS_START = { month: 12, day: 20 }
const CHRISTMAS_END = { month: 12, day: 25 }
const NEW_YEAR_START = { month: 12, day: 26 }
const NEW_YEAR_END = { month: 1, day: 7 }

export function parseSeasonOverride(value) {
  const key = String(value || '')
    .trim()
    .toLowerCase()
  if (key === 'christmas' || key === 'newyear' || key === 'default') return key
  return ''
}

function md(date) {
  return { year: 2000, month: date.month, day: date.day }
}

export function seasonForDate(now = new Date(), timeZone = SEASON_ZONE) {
  const today = civilDate(now, timeZone)
  const point = md(today)
  if (compareDates(point, md(CHRISTMAS_START)) >= 0 && compareDates(point, md(CHRISTMAS_END)) <= 0) {
    return 'christmas'
  }
  if (compareDates(point, md(NEW_YEAR_START)) >= 0 || compareDates(point, md(NEW_YEAR_END)) <= 0) {
    return 'newyear'
  }
  return 'default'
}

export function resolveSeason({ now = new Date(), search = '', timeZone = SEASON_ZONE } = {}) {
  const params = new URLSearchParams(String(search || '').replace(/^\?/, ''))
  const override = parseSeasonOverride(params.get(SEASON_QUERY))
  if (override) return override
  return seasonForDate(now, timeZone)
}

export function seasonCopy(season) {
  if (season === 'christmas') {
    return {
      kicker: 'Christmas & Secret Santa week',
      title: 'Share the gifts you actually want',
      body: 'Secret Santa week is here. Make a list, send one WhatsApp link, and let friends claim a gift without doubling up.',
      cta: 'Secret Santa ideas',
      href: '/secret-santa-india/',
    }
  }
  if (season === 'newyear') {
    return {
      kicker: 'New Year 2027',
      title: 'Hello 2027',
      body: 'Weddings, birthdays, baby showers, and housewarmings in 2027 — put the real gifts on one list and share it.',
      cta: 'Start a 2027 list',
      href: '/new?item=1',
    }
  }
  return null
}
