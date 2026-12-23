import assert from 'node:assert/strict'
import test from 'node:test'
import {
  AMAZON_PRICE_CTA,
  curatedGiftLists,
  curatedListForOccasion,
  curatedListForSample,
  curatedQuickAdds,
  curatedSampleItems,
} from './curated-gifts.mjs'

const TAGGED = /^https:\/\/www\.amazon\.in\/dp\/[A-Z0-9]{10}\?tag=giftlink0e-21$/

test('curated gift lists are the three Amazon.in templates with tagged links and no prices', () => {
  assert.equal(curatedGiftLists.length, 3)
  assert.deepEqual(
    curatedGiftLists.map((list) => list.title),
    ['Secret Santa / Birthday under ₹1,000', 'Housewarming', 'Tech & Desk under ₹2,000'],
  )
  const asins = []
  for (const list of curatedGiftLists) {
    assert.equal(list.gifts.length, 4)
    for (const gift of list.gifts) {
      assert.match(gift.url, TAGGED)
      assert.equal(gift.url, `https://www.amazon.in/dp/${gift.asin}?tag=giftlink0e-21`)
      assert.equal('price' in gift, false)
      assert.equal('approx_price_inr' in gift, false)
      assert.match(gift.image, /^\/sample-items\/[a-z0-9-]+\.webp$/)
      asins.push(gift.asin)
    }
  }
  assert.equal(new Set(asins).size, 12)
  assert.equal(asins.includes('B0H26HF7FW'), false)
  assert.equal(asins.includes('B0CQ8BB9MD'), false)
  assert.equal(AMAZON_PRICE_CTA, 'Check price on Amazon')
})

test('curated templates start a wishlist without static INR prices', () => {
  assert.equal(curatedListForSample('secret-santa')?.id, 'secret-santa')
  assert.equal(curatedListForSample('housewarming')?.occasion, 'Housewarming')
  assert.equal(curatedListForSample('tech-desk')?.gifts.length, 4)
  assert.equal(curatedListForSample('diwali'), null)
  const items = curatedSampleItems('housewarming')
  assert.equal(items.length, 4)
  for (const item of items) {
    assert.match(item.url, TAGGED)
    assert.equal(item.price, null)
    assert.equal(item.store, 'amazon')
    assert.equal(item.currency, 'INR')
    assert.match(item.image, /^\/sample-items\/[a-z0-9-]+\.webp$/)
  }
})

test('occasion quick-adds reuse the matching curated Amazon.in list', () => {
  assert.equal(curatedListForOccasion('Secret Santa')?.id, 'secret-santa')
  assert.equal(curatedListForOccasion('Birthday')?.id, 'secret-santa')
  assert.equal(curatedListForOccasion('Housewarming')?.id, 'housewarming')
  assert.equal(curatedQuickAdds('Diwali 2026').length, 0)
  const picks = curatedQuickAdds('Birthday')
  assert.equal(picks.length, 3)
  for (const item of picks) {
    assert.match(item.url, TAGGED)
    assert.equal(item.price, null)
  }
})
