import { statsBlobStore } from './stores.mjs'

export const EMPTY_STATS = {
  visits: 0,
  lists: 0,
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
}

const EVENT_FIELDS = {
  visit: 'visits',
  visits: 'visits',
  created: 'created',
  item: 'items',
  items: 'items',
  published: 'published',
  share: 'shares',
  shares: 'shares',
  open: 'opens',
  opens: 'opens',
  claim: 'claims',
  claims: 'claims',
  buy: 'buyClicks',
  buyClicks: 'buyClicks',
  ref: 'refSignups',
  refSignups: 'refSignups',
  add_first: 'addFirst',
  sample: 'sampleDiwali',
}

export function fieldForEvent(event) {
  return EVENT_FIELDS[String(event || '')] || ''
}

export function statAmount(field, raw) {
  if (field !== 'items') return 1
  const amount = Number(raw)
  if (!Number.isInteger(amount) || amount < 1) return 1
  return Math.min(50, amount)
}

export function normalizeStats(raw) {
  const stats = { ...EMPTY_STATS }
  if (!raw || typeof raw !== 'object') return stats
  for (const key of Object.keys(EMPTY_STATS)) {
    const value = Number(raw[key])
    if (Number.isFinite(value) && value >= 0) stats[key] = Math.round(value)
  }
  return stats
}

export function reconcileStats(raw) {
  const stats = normalizeStats(raw)
  if (stats.lists > stats.published) stats.published = stats.lists
  return stats
}

export function applyBump(raw, field, amount = 1) {
  const stats = normalizeStats(raw)
  if (!Object.hasOwn(EMPTY_STATS, field)) {
    throw new Error('Unknown field')
  }
  stats[field] = (stats[field] || 0) + amount
  return stats
}

function statsStore() {
  return statsBlobStore()
}

export async function readStats() {
  const store = statsStore()
  return normalizeStats(await store.get('global', { type: 'json' }))
}

export async function readPublicStats() {
  const store = statsStore()
  const raw = await store.get('global', { type: 'json' })
  const stats = reconcileStats(raw)
  const stored = normalizeStats(raw)
  if (stats.published !== stored.published) await writeStats(stats)
  return stats
}

async function writeStats(stats) {
  const store = statsStore()
  await store.setJSON('global', stats)
}

export async function bumpStat(field, amount = 1, onceKey = '') {
  if (!Object.hasOwn(EMPTY_STATS, field)) {
    throw new Error('Unknown field')
  }
  const store = statsStore()
  const onceStoreKey = onceKey ? `once:${field}:${onceKey}` : ''
  if (onceStoreKey && (await store.get(onceStoreKey))) return readStats()

  let last = await readStats()
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const next = applyBump(last, field, amount)
    await writeStats(next)
    const verify = await readStats()
    if ((verify[field] || 0) >= next[field]) {
      if (onceStoreKey) await store.set(onceStoreKey, '1')
      return verify
    }
    last = verify
  }
  return readStats()
}
