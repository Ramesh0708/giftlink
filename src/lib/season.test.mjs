import assert from 'node:assert/strict'
import test from 'node:test'
import { parseSeasonOverride, resolveSeason, seasonCopy, seasonForDate } from './season.mjs'

test('Christmas runs 20–25 Dec IST and New Year starts on 26 Dec IST', () => {
  assert.equal(seasonForDate(new Date('2026-12-19T18:29:00Z')), 'default')
  assert.equal(seasonForDate(new Date('2026-12-19T18:30:00Z')), 'christmas')
  assert.equal(seasonForDate(new Date('2026-12-23T04:00:00Z')), 'christmas')
  assert.equal(seasonForDate(new Date('2026-12-25T18:29:00Z')), 'christmas')
  assert.equal(seasonForDate(new Date('2026-12-25T18:30:00Z')), 'newyear')
  assert.equal(seasonForDate(new Date('2027-01-07T18:29:00Z')), 'newyear')
  assert.equal(seasonForDate(new Date('2027-01-07T18:30:00Z')), 'default')
})

test('theme query overrides the calendar without accepting unknown values', () => {
  const christmasDay = new Date('2026-12-23T04:00:00Z')
  assert.equal(parseSeasonOverride('Christmas'), 'christmas')
  assert.equal(parseSeasonOverride('sparkle'), '')
  assert.equal(resolveSeason({ now: christmasDay, search: '?theme=newyear' }), 'newyear')
  assert.equal(resolveSeason({ now: christmasDay, search: 'theme=default' }), 'default')
  assert.equal(resolveSeason({ now: christmasDay, search: '?theme=nope' }), 'christmas')
  assert.equal(resolveSeason({ now: christmasDay }), 'christmas')
})

test('season banners stay on-brand and link to the right next step', () => {
  assert.equal(seasonCopy('default'), null)
  assert.equal(seasonCopy('christmas').href, '/secret-santa-india/')
  assert.match(seasonCopy('newyear').title, /2027/)
  assert.match(seasonCopy('newyear').body, /2027/)
})
