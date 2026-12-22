import assert from 'node:assert/strict'
import test from 'node:test'
import {
  HOME_DESCRIPTION,
  HOME_H1,
  HOME_LEDE,
  HOME_TITLE,
  homeFaqs,
} from './home-seo.mjs'

test('homepage SEO copy targets a shareable wishlist with links', () => {
  assert.match(HOME_TITLE, /GiftLink/)
  assert.match(HOME_TITLE, /wishlist with gift links/i)
  assert.ok(HOME_TITLE.length <= 60)
  assert.match(HOME_DESCRIPTION, /shareable wishlist with links/i)
  assert.match(HOME_DESCRIPTION, /Amazon India/)
  assert.match(HOME_DESCRIPTION, /wedding/)
  assert.ok(HOME_DESCRIPTION.length >= 120)
  assert.ok(HOME_DESCRIPTION.length <= 170)
  assert.equal(HOME_H1, 'Gifts without the awkward guessing.')
  assert.match(HOME_LEDE, /shareable wishlist with links/i)
  assert.match(HOME_LEDE, /Amazon India/)
})

test('homepage FAQ answers real search questions without inventing features', () => {
  assert.equal(homeFaqs.length, 4)
  const questions = homeFaqs.map((faq) => faq.q).join('\n')
  assert.match(questions, /shareable wishlist with links from Amazon India/)
  assert.match(questions, /multiple sites/)
  assert.match(questions, /birthday wishlist or wedding gift registry in India/)
  assert.match(questions, /without exposing my private details/)
  const answers = homeFaqs.map((faq) => faq.a).join('\n')
  assert.match(answers, /never asks for a home address/)
  assert.match(answers, /private edit link/)
  assert.match(answers, /only see that it is claimed/)
  assert.doesNotMatch(answers, /password manager|shipping label|hide your address from Amazon/i)
})
