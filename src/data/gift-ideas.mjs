import { DEFAULT_AMAZON_ASSOCIATE_TAG } from '../../netlify/lib/affiliate.mjs'
import { amazonProductUrl } from './curated-gifts.mjs'

const IMAGE_BY_ID = {
  'soan-papdi': '/sample-items/soan-papdi.webp',
  'parker-pen': '/sample-items/parker-pen.webp',
  'photo-frames': '/sample-items/photo-frames.webp',
  'milton-bottle': '/sample-items/milton-bottle.webp',
  'nestasia-mug': '/sample-items/nestasia-mug.webp',
  'diwali-box': '/sample-items/diwali-box.webp',
  'lotus-diyas': '/sample-items/lotus-diyas.webp',
  'brass-diya': '/sample-items/brass-diya.webp',
  ganesha: '/sample-items/ganesha.webp',
  doormat: '/sample-items/doormat.webp',
  'power-bank': '/sample-items/power-bank.webp',
  'laptop-stand': '/sample-items/laptop-stand.webp',
  'desk-mat': '/sample-items/desk-mat.webp',
  'silent-mouse': '/sample-items/silent-mouse.webp',
  keyboard: '/sample-items/keyboard.webp',
  'wedding-frames': '/sample-items/photo-frames.webp',
  'wedding-ganesha': '/sample-items/ganesha.webp',
}

export function sampleItemImage(id) {
  return IMAGE_BY_ID[id] || ''
}

function idea(entry) {
  return {
    id: entry.id,
    title: entry.title,
    asin: entry.asin,
    url: amazonProductUrl(entry.asin),
    why: entry.why,
    occasion: entry.occasion,
    budget: entry.budget,
    store: 'amazon',
    image: sampleItemImage(entry.id),
  }
}

export const GIFT_BUDGETS = [
  { id: 'under-500', label: 'Under ₹500' },
  { id: 'under-1000', label: 'Under ₹1,000' },
  { id: 'under-2500', label: 'Under ₹2,500' },
  { id: 'over-2500', label: '₹2,500+' },
]

export const GIFT_OCCASIONS = [
  { id: 'secret-santa', label: 'Secret Santa' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'housewarming', label: 'Housewarming' },
  { id: 'diwali', label: 'Diwali' },
  { id: 'desk', label: 'Desk & tech' },
  { id: 'wedding', label: 'Wedding' },
]

export const giftIdeas = [
  idea({
    id: 'soan-papdi',
    title: "Haldiram's soan papdi, 200g",
    asin: 'B015INUNE6',
    why: 'The sweet box people actually finish.',
    occasion: 'diwali',
    budget: 'under-500',
  }),
  idea({
    id: 'parker-pen',
    title: 'Parker Vector Standard Roller Ball Pen, Blue',
    asin: 'B00LZPR8WC',
    why: 'A classic Secret Santa pen that still feels like a gift.',
    occasion: 'secret-santa',
    budget: 'under-500',
  }),
  idea({
    id: 'photo-frames',
    title: 'Amazon Brand - Solimo Set of 6 Photo Frames (4x6 inch)',
    asin: 'B08GCZ1PGZ',
    why: 'Easy decor for a new wall or a birthday shelf.',
    occasion: 'housewarming',
    budget: 'under-500',
  }),
  idea({
    id: 'milton-bottle',
    title: 'MILTON Aura 500 Thermosteel Water Bottle, 500 ml',
    asin: 'B0B4S4N3PL',
    why: 'A useful bottle for office Secret Santa and birthdays.',
    occasion: 'secret-santa',
    budget: 'under-1000',
  }),
  idea({
    id: 'nestasia-mug',
    title: 'Nestasia Matte Finish Ceramic Coffee Mug, 350 ml',
    asin: 'B0C74JHR4X',
    why: 'An aesthetic mug that works for birthdays too.',
    occasion: 'birthday',
    budget: 'under-1000',
  }),
  idea({
    id: 'diwali-box',
    title: 'Happilo Tyohar Diwali gift box',
    asin: 'B0FK2L2WSQ',
    why: 'Dry fruits, a diya, and a toran in one box.',
    occasion: 'diwali',
    budget: 'under-1000',
  }),
  idea({
    id: 'lotus-diyas',
    title: 'Golden lotus LED diyas, set of 2',
    asin: 'B0HH4Q82PR',
    why: 'Flameless diyas for the rangoli or the window.',
    occasion: 'diwali',
    budget: 'under-1000',
  }),
  idea({
    id: 'brass-diya',
    title: 'Brass Diya, Pure Brass Traditional Oil Puja Lamp',
    asin: 'B0FT3XNZZ9',
    why: 'An auspicious housewarming gift.',
    occasion: 'housewarming',
    budget: 'under-1000',
  }),
  idea({
    id: 'ganesha',
    title: 'Ekhasa 100% Pure Brass Ganesha Idol (5.5 cm)',
    asin: 'B0CYLT66J2',
    why: 'A small brass murti for the new home mandir.',
    occasion: 'housewarming',
    budget: 'under-1000',
  }),
  idea({
    id: 'doormat',
    title: 'ATMAH Welcome Coir Doormat 30x70 cm',
    asin: 'B092ZM98RD',
    why: 'A practical entrance gift for a new home.',
    occasion: 'housewarming',
    budget: 'under-1000',
  }),
  idea({
    id: 'power-bank',
    title: 'Portronics Luxcell B 10K 10000 mAh 22.5W Fast Charging Power Bank',
    asin: 'B0CQK537RQ',
    why: 'A useful tech gift for friends and colleagues.',
    occasion: 'birthday',
    budget: 'under-2500',
  }),
  idea({
    id: 'laptop-stand',
    title: 'Portronics My Buddy K Portable Laptop Stand',
    asin: 'B00EU6TXC6',
    why: 'An everyday desk upgrade for work or study.',
    occasion: 'desk',
    budget: 'under-2500',
  }),
  idea({
    id: 'desk-mat',
    title: 'DailyObjects Large Premium Vegan Leather Desk Mat, 85x45 cm',
    asin: 'B08WPT56PG',
    why: 'A premium desk gift that still fits a mid budget.',
    occasion: 'desk',
    budget: 'under-2500',
  }),
  idea({
    id: 'silent-mouse',
    title: 'Logitech M221 Wireless Mouse, Silent Buttons',
    asin: 'B01M72LILF',
    why: 'A reliable silent mouse for WFH setups.',
    occasion: 'desk',
    budget: 'under-2500',
  }),
  idea({
    id: 'keyboard',
    title: 'Cosmic Byte CB-GK-27 Vanth Mechanical Keyboard',
    asin: 'B09MQZY875',
    why: 'A mechanical keyboard for someone who lives at their desk.',
    occasion: 'desk',
    budget: 'under-2500',
  }),
  idea({
    id: 'wedding-frames',
    title: 'Amazon Brand - Solimo Set of 6 Photo Frames (4x6 inch)',
    asin: 'B08GCZ1PGZ',
    why: 'A simple wedding gift guests can chip in on together.',
    occasion: 'wedding',
    budget: 'under-500',
  }),
  idea({
    id: 'wedding-ganesha',
    title: 'Ekhasa 100% Pure Brass Ganesha Idol (5.5 cm)',
    asin: 'B0CYLT66J2',
    why: 'A traditional wedding or griha gift.',
    occasion: 'wedding',
    budget: 'under-1000',
  }),
]

export function ideasFor({ occasion = '', budget = '' } = {}) {
  return giftIdeas.filter((gift) => {
    if (occasion && gift.occasion !== occasion) return false
    if (budget && gift.budget !== budget) return false
    return true
  })
}

export function ideaToItem(gift, id) {
  return {
    id,
    title: gift.title,
    url: gift.url,
    image: gift.image || '',
    price: null,
    currency: 'INR',
    store: 'amazon',
    notes: gift.why,
    priority: 'want',
    reservedBy: null,
    mostWanted: false,
    budget: gift.budget,
    groupGift: gift.occasion === 'wedding' || gift.occasion === 'housewarming',
    groupNote:
      gift.occasion === 'wedding' || gift.occasion === 'housewarming'
        ? 'Open to group gifting — split with friends'
        : '',
  }
}

export function demoSampleItems(makeId = (index) => `demo-sample-${index + 1}`) {
  return [
    ideaToItem(giftIdeas.find((gift) => gift.id === 'milton-bottle'), makeId(0)),
    ideaToItem(giftIdeas.find((gift) => gift.id === 'nestasia-mug'), makeId(1)),
    ideaToItem(giftIdeas.find((gift) => gift.id === 'parker-pen'), makeId(2)),
  ]
}

export const DEMO_TEMPLATE = {
  sample: 'demo',
  occasion: 'Birthday',
  recipient: 'Aanya',
  message: 'A few things I’d actually use. Claim one if you’re getting it.',
}

export { DEFAULT_AMAZON_ASSOCIATE_TAG }
