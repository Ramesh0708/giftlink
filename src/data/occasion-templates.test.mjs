import assert from 'node:assert/strict'
import test from 'node:test'
import { landings } from './landings.mjs'
import { startWishlistPath, templateForOccasion } from './occasion-templates.mjs'

test('occasion pages start a prefilled wishlist in one click', () => {
  assert.equal(startWishlistPath('wedding'), '/new?occasion=wedding&item=1')
  assert.equal(templateForOccasion('birthday')?.occasion, 'Birthday')
  assert.equal(templateForOccasion('santa')?.occasion, 'Secret Santa')
  assert.equal(templateForOccasion('baby')?.occasion, 'Baby shower')
  for (const page of landings) {
    assert.ok(page.startKey)
    assert.ok(templateForOccasion(page.startKey))
    assert.match(page.title, /GiftLink/)
    assert.ok(page.description.length > 40)
  }
})
