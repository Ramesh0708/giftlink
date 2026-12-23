import assert from 'node:assert/strict'
import test from 'node:test'
import {
  affiliateConfig,
  affiliateUrl,
  amazonAffiliateUrl,
  amazonAssociateTag,
  displayProductUrl,
  flipkartAffiliateUrl,
  tagAffiliateLinks,
  tagAmazonLinks,
  wrapCueLinksUrl,
} from './affiliate.mjs'
import { needsPublishBanner, needsShareNudge } from './nudge.mjs'
import { applyBump, fieldForEvent, normalizeStats, reconcileStats, statAmount } from './stats-store.mjs'

test('an unset associate tag uses the public GiftLink tag', () => {
  const url = 'https://www.amazon.in/dp/B0CHX1W1XY'
  assert.equal(amazonAssociateTag({}, {}), 'giftlink0e-21')
  assert.equal(amazonAssociateTag({ AMAZON_ASSOCIATE_TAG: '  ' }, {}), 'giftlink0e-21')
  assert.equal(amazonAssociateTag({ AMAZON_ASSOCIATE_TAG: 'bad tag' }, {}), 'giftlink0e-21')
  assert.equal(amazonAssociateTag({ AMAZON_ASSOCIATE_TAG: 'custom-21' }, {}), 'custom-21')
  assert.equal(amazonAffiliateUrl(url, ''), url)
  assert.match(amazonAffiliateUrl(url, amazonAssociateTag({}, {})), /tag=giftlink0e-21/)
})

test('amazon.in buy links gain a tag and other shops do not', () => {
  const tagged = amazonAffiliateUrl('https://www.amazon.in/dp/B0CHX1W1XY?ref=sr', 'giftlink-21')
  assert.match(tagged, /[?&]tag=giftlink-21/)
  assert.equal(
    amazonAffiliateUrl('https://www.amazon.in/dp/B0CHX1W1XY?tag=already-21', 'giftlink-21'),
    'https://www.amazon.in/dp/B0CHX1W1XY?tag=giftlink-21',
  )
  assert.match(
    amazonAffiliateUrl('https://amzn.in/d/abc123', 'giftlink-21'),
    /tag=giftlink-21/,
  )
  assert.equal(amazonAffiliateUrl('https://www.amazon.com/dp/B0CHX1W1XY', 'giftlink-21'), 'https://www.amazon.com/dp/B0CHX1W1XY')
  assert.equal(
    amazonAffiliateUrl('https://www.flipkart.com/boat/p/itm123', 'giftlink-21'),
    'https://www.flipkart.com/boat/p/itm123',
  )
  const list = tagAmazonLinks(
    { items: [{ url: 'https://www.amazon.in/dp/B0CHX1W1XY' }, { url: 'https://www.flipkart.com/x/p/itm1' }] },
    'giftlink-21',
  )
  assert.match(list.items[0].url, /tag=giftlink-21/)
  assert.equal(list.items[1].url, 'https://www.flipkart.com/x/p/itm1')
})

test('amazon.in tags are preserved, replaced, and never duplicated', () => {
  assert.equal(
    amazonAffiliateUrl('https://www.amazon.in/dp/B0CHX1W1XY?tag=giftlink0e-21', 'giftlink0e-21'),
    'https://www.amazon.in/dp/B0CHX1W1XY?tag=giftlink0e-21',
  )
  assert.equal(
    amazonAffiliateUrl('https://amazon.in/dp/B0CHX1W1XY?tag=old-21&tag=other-21', 'giftlink0e-21'),
    'https://amazon.in/dp/B0CHX1W1XY?tag=giftlink0e-21',
  )
  assert.equal(
    amazonAffiliateUrl('www.amazon.in/dp/B0CHX1W1XY', 'giftlink0e-21'),
    'https://www.amazon.in/dp/B0CHX1W1XY?tag=giftlink0e-21',
  )
  assert.equal(
    amazonAffiliateUrl('https://www.myntra.com/mailer/123', 'giftlink0e-21'),
    'https://www.myntra.com/mailer/123',
  )
  assert.equal(
    displayProductUrl('https://www.amazon.in/dp/B0CHX1W1XY?tag=giftlink0e-21'),
    'https://www.amazon.in/dp/B0CHX1W1XY',
  )
  assert.equal(
    displayProductUrl('https://www.amazon.in/dp/B0CHX1W1XY?ref=sr&tag=giftlink0e-21'),
    'https://www.amazon.in/dp/B0CHX1W1XY?ref=sr',
  )
  assert.equal(
    displayProductUrl('https://www.flipkart.com/boat/p/itm123'),
    'https://www.flipkart.com/boat/p/itm123',
  )
})

test('the share nudge appears only after a day with zero opens', () => {
  const start = '2026-10-01T00:00:00.000Z'
  const later = Date.parse('2026-10-02T00:00:00.000Z')
  assert.equal(needsShareNudge({ published: true, publishedAt: start, opens: 0 }, later), true)
  assert.equal(needsShareNudge({ published: true, publishedAt: start, opens: 1 }, later), false)
  assert.equal(needsShareNudge({ published: true, publishedAt: start, opens: 0 }, Date.parse(start) + 1000), false)
  assert.equal(needsShareNudge({ publishedAt: start, opens: 0 }, later), true)
})

test('the publish banner appears after the first gift until the list is shared', () => {
  assert.equal(needsPublishBanner({ items: [], published: false }, true), false)
  assert.equal(needsPublishBanner({ items: [{ id: 'a' }], published: false }, false), true)
  assert.equal(needsPublishBanner({ items: [{ id: 'a' }], published: true }, true), true)
  assert.equal(needsPublishBanner({ items: [{ id: 'a' }, { id: 'b' }], published: true }, false), false)
  assert.equal(needsPublishBanner(null, true), false)
})

test('stats keep the original counters and add funnel fields', () => {
  assert.deepEqual(normalizeStats({ visits: 150, lists: 4, opens: 0 }), {
    visits: 150,
    lists: 4,
    opens: 0,
    created: 0,
    items: 0,
    published: 0,
    shares: 0,
    claims: 0,
    buyClicks: 0,
    refSignups: 0,
    addFirst: 0,
    sampleDiwali: 0,
  })
  assert.equal(fieldForEvent('add_first'), 'addFirst')
  assert.equal(fieldForEvent('sample'), 'sampleDiwali')
  assert.equal(fieldForEvent('visits'), 'visits')
  assert.equal(fieldForEvent('share'), 'shares')
  assert.equal(fieldForEvent('buy'), 'buyClicks')
  assert.equal(fieldForEvent('ref'), 'refSignups')
  assert.equal(fieldForEvent('nope'), '')
  assert.equal(fieldForEvent('item'), 'items')
  assert.equal(statAmount('items', '5'), 5)
  assert.equal(statAmount('items', 1), 1)
  assert.equal(statAmount('items', 0), 1)
  assert.equal(statAmount('items', 99), 50)
  assert.equal(statAmount('published', 5), 1)
  assert.equal(statAmount('opens', '3'), 1)
  assert.equal(applyBump({ visits: 10, published: 0 }, 'published', 1).published, 1)
  assert.equal(applyBump({ visits: 10, published: 1 }, 'visits', 1).published, 1)
  assert.equal(reconcileStats({ lists: 6, published: 0 }).published, 6)
  assert.equal(reconcileStats({ lists: 6, published: 6 }).published, 6)
})

test('flipkart and network wrappers stay off until ids are configured', () => {
  const flipkart = 'https://www.flipkart.com/boat/p/itm123?pid=ABC'
  assert.equal(flipkartAffiliateUrl(flipkart, ''), flipkart)
  assert.match(flipkartAffiliateUrl(flipkart, 'giftfk'), /affid=giftfk/)
  assert.equal(
    wrapCueLinksUrl(flipkart, {}),
    flipkart,
  )
  assert.match(
    wrapCueLinksUrl(flipkart, { channelId: '12345' }),
    /^https:\/\/linksredirect.com\/\?cid=12345&source=linkkit&url=/,
  )
  const tagged = affiliateUrl('https://www.amazon.in/dp/B0CHX1W1XY', affiliateConfig({}, {}))
  assert.match(tagged, /tag=giftlink0e-21/)
  const list = tagAffiliateLinks(
    { items: [{ url: 'https://www.amazon.in/dp/B0CHX1W1XY' }, { url: flipkart }] },
    affiliateConfig({}, {}),
  )
  assert.match(list.items[0].url, /tag=giftlink0e-21/)
  assert.equal(list.items[1].url, flipkart)
})
