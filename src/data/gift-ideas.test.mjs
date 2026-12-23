import assert from 'node:assert/strict'
import test from 'node:test'
import { demoSampleItems, giftIdeas, ideasFor } from './gift-ideas.mjs'

const TAGGED = /^https:\/\/www\.amazon\.in\/dp\/[A-Z0-9]{10}\?tag=giftlink0e-21$/

test('curated editor ideas stay on tagged Amazon.in links and cover every budget', () => {
  assert.ok(giftIdeas.length >= 12)
  const budgets = new Set(giftIdeas.map((gift) => gift.budget))
  assert.equal(budgets.has('under-500'), true)
  assert.equal(budgets.has('under-1000'), true)
  assert.equal(budgets.has('under-2500'), true)
  for (const gift of giftIdeas) {
    assert.match(gift.url, TAGGED)
    assert.equal(gift.url.includes('giftlink0e-21'), true)
    assert.equal('price' in gift, false)
  }
})

test('idea filters and the homepage demo template stay usable', () => {
  assert.ok(ideasFor({ occasion: 'secret-santa' }).length >= 2)
  assert.ok(ideasFor({ budget: 'under-500' }).length >= 2)
  const items = demoSampleItems()
  assert.equal(items.length, 3)
  for (const item of items) {
    assert.match(item.url, TAGGED)
    assert.equal(item.price, null)
  }
})
