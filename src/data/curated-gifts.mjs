import { DEFAULT_AMAZON_ASSOCIATE_TAG } from '../../netlify/lib/affiliate.mjs'

export const AMAZON_PRICE_CTA = 'Check price on Amazon'
export const AMAZON_LINK_REL = 'noopener noreferrer sponsored'

export function amazonProductUrl(asin) {
  return `https://www.amazon.in/dp/${asin}?tag=${DEFAULT_AMAZON_ASSOCIATE_TAG}`
}

const IMAGE_BY_ASIN = {
  B0B4S4N3PL: '/sample-items/milton-bottle.webp',
  B00LZPR8WC: '/sample-items/parker-pen.webp',
  B0CQK537RQ: '/sample-items/power-bank.webp',
  B0C74JHR4X: '/sample-items/nestasia-mug.webp',
  B0FT3XNZZ9: '/sample-items/brass-diya.webp',
  B0CYLT66J2: '/sample-items/ganesha.webp',
  B092ZM98RD: '/sample-items/doormat.webp',
  B08GCZ1PGZ: '/sample-items/photo-frames.webp',
  B00EU6TXC6: '/sample-items/laptop-stand.webp',
  B08WPT56PG: '/sample-items/desk-mat.webp',
  B01M72LILF: '/sample-items/silent-mouse.webp',
  B09MQZY875: '/sample-items/keyboard.webp',
}

function gift(entry) {
  return {
    title: entry.title,
    asin: entry.asin,
    url: amazonProductUrl(entry.asin),
    why: entry.why,
    rating: entry.rating,
    image: IMAGE_BY_ASIN[entry.asin] || '',
  }
}

export const curatedGiftLists = [
  {
    id: 'secret-santa',
    sample: 'secret-santa',
    title: 'Secret Santa / Birthday under ₹1,000',
    badge: 'Under ₹1,000',
    occasion: 'Secret Santa',
    message: 'Secret Santa and birthday ideas. Claim a gift if you’re buying — the list hides who picked what.',
    lede: 'Useful, easy-to-like gifts that work for office Secret Santa and birthdays.',
    occasions: ['secret santa', 'birthday'],
    gifts: [
      gift({
        title: 'MILTON Aura 500 Thermosteel Water Bottle, 500 ml',
        asin: 'B0B4S4N3PL',
        why: 'Popular insulated bottle that works for anyone.',
        rating: 4.1,
      }),
      gift({
        title: 'Parker Vector Standard Roller Ball Pen, Blue',
        asin: 'B00LZPR8WC',
        why: 'Classic, affordable branded pen gift.',
        rating: 4.1,
      }),
      gift({
        title: 'Portronics Luxcell B 10K 10000 mAh 22.5W Fast Charging Power Bank',
        asin: 'B0CQK537RQ',
        why: 'Useful tech gift for colleagues and friends.',
        rating: 4,
      }),
      gift({
        title: 'Nestasia Matte Finish Ceramic Coffee Mug, 350 ml',
        asin: 'B0C74JHR4X',
        why: 'Aesthetic mug that suits Secret Santa and birthdays.',
        rating: 4.4,
      }),
    ],
  },
  {
    id: 'housewarming',
    sample: 'housewarming',
    title: 'Housewarming',
    badge: 'New home',
    occasion: 'Housewarming',
    message: 'Things the new home still needs. Claim one gift so we don’t end up with three kettles.',
    lede: 'Auspicious and practical gifts for a new home.',
    occasions: ['housewarming'],
    gifts: [
      gift({
        title: 'Brass Diya, Pure Brass Traditional Oil Puja Lamp',
        asin: 'B0FT3XNZZ9',
        why: 'Traditional auspicious gift for a new home.',
        rating: 4.2,
      }),
      gift({
        title: 'Ekhasa 100% Pure Brass Ganesha Idol (5.5 cm)',
        asin: 'B0CYLT66J2',
        why: 'Small brass Ganpati murti for the home mandir or shelf.',
        rating: 4.4,
      }),
      gift({
        title: 'ATMAH Welcome Coir Doormat 30x70 cm',
        asin: 'B092ZM98RD',
        why: 'Practical entrance gift for a new home.',
        rating: 4.1,
      }),
      gift({
        title: 'Amazon Brand - Solimo Set of 6 Photo Frames (4x6 inch)',
        asin: 'B08GCZ1PGZ',
        why: 'Easy decor gift for new walls.',
        rating: 4.1,
      }),
    ],
  },
  {
    id: 'tech-desk',
    sample: 'tech-desk',
    title: 'Tech & Desk under ₹2,000',
    badge: 'Under ₹2,000',
    occasion: 'Wishlist',
    message: 'Desk and tech gifts I’d actually use. Claim one so we don’t double up.',
    lede: 'Everyday desk upgrades for work, study, and WFH setups.',
    occasions: ['tech', 'desk'],
    gifts: [
      gift({
        title: 'Portronics My Buddy K Portable Laptop Stand',
        asin: 'B00EU6TXC6',
        why: 'Best-selling ergonomic laptop stand.',
        rating: 4.2,
      }),
      gift({
        title: 'DailyObjects Large Premium Vegan Leather Desk Mat, 85x45 cm',
        asin: 'B08WPT56PG',
        why: 'Premium desk upgrade gift.',
        rating: 4.3,
      }),
      gift({
        title: 'Logitech M221 Wireless Mouse, Silent Buttons',
        asin: 'B01M72LILF',
        why: 'Reliable silent wireless mouse.',
        rating: 4.3,
      }),
      gift({
        title: 'Cosmic Byte CB-GK-27 Vanth Mechanical Keyboard',
        asin: 'B09MQZY875',
        why: 'Swappable-switch mechanical keyboard for desk lovers.',
        rating: 4.2,
      }),
    ],
  },
]

export function curatedListForSample(sample) {
  const key = String(sample || '')
    .trim()
    .toLowerCase()
  return curatedGiftLists.find((list) => list.sample === key) || null
}

export function curatedListForOccasion(occasion) {
  const value = String(occasion || '')
    .trim()
    .toLowerCase()
  if (!value) return null
  return (
    curatedGiftLists.find((list) => list.occasions.some((name) => value.includes(name))) || null
  )
}

function toItem(entry, id) {
  return {
    id,
    title: entry.title,
    url: entry.url,
    image: entry.image || '',
    price: null,
    currency: 'INR',
    store: 'amazon',
    notes: entry.why,
    priority: 'want',
    reservedBy: null,
  }
}

export function curatedSampleItems(sample, makeId = (index) => `curated-${sample}-${index + 1}`) {
  const list = curatedListForSample(sample)
  if (!list) return []
  return list.gifts.map((entry, index) => toItem(entry, makeId(index)))
}

export function curatedQuickAdds(occasion, makeId = (index) => `curated-quick-${index + 1}`) {
  const list = curatedListForOccasion(occasion)
  if (!list) return []
  return list.gifts.slice(0, 3).map((entry, index) => toItem(entry, makeId(index)))
}
