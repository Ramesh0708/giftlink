export const occasionTemplates = {
  diwali: {
    key: 'diwali',
    occasion: 'Diwali 2026',
    message: 'A few Diwali gifts I’d actually use. Claim one so we don’t double up.',
  },
  wedding: {
    key: 'wedding',
    occasion: 'Wedding',
    message: 'Wedding gifts we’d love. Claim one, then buy it from the link so two guests don’t bring the same thing.',
  },
  birthday: {
    key: 'birthday',
    occasion: 'Birthday',
    message: 'Birthday wishlist — pick a gift, tap I’ll get this, then buy it from the link.',
  },
  baby: {
    key: 'baby',
    occasion: 'Baby shower',
    message: 'Baby shower list. Notes on each gift cover size or colour. Claim one so we don’t get two of the same.',
  },
  santa: {
    key: 'santa',
    occasion: 'Secret Santa',
    message: 'Secret Santa ideas. Claim a gift if you’re buying — the list hides who picked what.',
  },
  housewarming: {
    key: 'housewarming',
    occasion: 'Housewarming',
    message: 'Things the new home still needs. Claim one gift so we don’t end up with three kettles.',
  },
  amazon: {
    key: 'amazon',
    occasion: 'Wishlist',
    message: 'Gifts from Amazon and other shops. Claim one, then buy it from the link.',
  },
}

export function templateForOccasion(key) {
  const id = String(key || '')
    .trim()
    .toLowerCase()
  return occasionTemplates[id] || null
}

export function startWishlistPath(key) {
  const template = templateForOccasion(key)
  const params = new URLSearchParams()
  if (template) params.set('occasion', template.key)
  params.set('item', '1')
  return `/new?${params.toString()}`
}
