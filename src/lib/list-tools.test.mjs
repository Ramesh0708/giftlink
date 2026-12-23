import assert from 'node:assert/strict'
import test from 'node:test'
import {
  cleanEventDate,
  countdownLabel,
  groupGiftNote,
  moveItem,
  reorderItems,
  visibleItems,
} from './list-tools.mjs'

const items = [
  { id: 'a', title: 'Mug', price: 499, claimed: false, mostWanted: false, priority: 'want' },
  { id: 'b', title: 'Watch', price: 3200, claimed: true, mostWanted: true, priority: 'love' },
  { id: 'c', title: 'Lamp', price: 1800, claimed: false, mostWanted: false, priority: 'nice' },
  { id: 'd', title: 'Note', price: null, claimed: false },
  { id: 'e', title: 'Bottle', price: null, budget: 'under-1000', claimed: false },
]

test('budget and availability filters hide claimed or out-of-range gifts', () => {
  assert.deepEqual(
    visibleItems(items, { filter: 'available' }).map((item) => item.id),
    ['a', 'c', 'd', 'e'],
  )
  assert.deepEqual(
    visibleItems(items, { filter: 'under-1000' }).map((item) => item.id),
    ['a', 'e'],
  )
  assert.deepEqual(
    visibleItems(items, { filter: 'under-2500' }).map((item) => item.id),
    ['a', 'c', 'e'],
  )
  assert.deepEqual(
    visibleItems(items, { filter: 'over-2500' }).map((item) => item.id),
    ['b'],
  )
})

test('sort keeps list order by default and can prefer most wanted or price', () => {
  assert.deepEqual(
    visibleItems(items, { sort: 'wanted' }).map((item) => item.id),
    ['b', 'a', 'c', 'd', 'e'],
  )
  assert.deepEqual(
    visibleItems(items, { sort: 'price-asc' }).map((item) => item.id),
    ['a', 'e', 'c', 'b', 'd'],
  )
  assert.deepEqual(
    visibleItems(items, { sort: 'price-desc' }).map((item) => item.id),
    ['b', 'c', 'e', 'a', 'd'],
  )
})

test('move and drag reorder stay stable at the ends of the list', () => {
  assert.deepEqual(
    moveItem(items, 'a', 'up').map((item) => item.id),
    ['a', 'b', 'c', 'd', 'e'],
  )
  assert.deepEqual(
    moveItem(items, 'a', 'down').map((item) => item.id),
    ['b', 'a', 'c', 'd', 'e'],
  )
  assert.deepEqual(
    reorderItems(items, 'd', 'a').map((item) => item.id),
    ['d', 'a', 'b', 'c', 'e'],
  )
})

test('countdown uses the India calendar day and group-gift notes have a fallback', () => {
  assert.equal(cleanEventDate('2026-12-25'), '2026-12-25')
  assert.equal(cleanEventDate('2026-13-01'), '')
  assert.equal(countdownLabel('2026-12-25', new Date('2026-12-13T04:00:00Z')), '12 days to go')
  assert.equal(countdownLabel('2026-12-23', new Date('2026-12-23T04:00:00Z')), 'Today')
  assert.equal(countdownLabel('2026-12-24', new Date('2026-12-23T18:40:00Z')), 'Today')
  assert.equal(groupGiftNote({ groupGift: true }), 'Open to group gifting — split with friends')
  assert.equal(groupGiftNote({ groupGift: true, groupNote: 'Split the mixer' }), 'Split the mixer')
  assert.equal(groupGiftNote({ groupGift: false }), '')
})
