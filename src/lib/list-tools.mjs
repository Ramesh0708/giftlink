export const BUDGET_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'available', label: 'Available only' },
  { id: 'under-1000', label: 'Under ₹1,000' },
  { id: 'under-2500', label: 'Under ₹2,500' },
  { id: 'over-2500', label: '₹2,500+' },
]

export const SORT_OPTIONS = [
  { id: 'list', label: 'List order' },
  { id: 'wanted', label: 'Most wanted first' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
]

export function isClaimed(item) {
  return Boolean(item?.claimed || item?.reservedBy)
}

export function matchesBudget(item, filter) {
  if (!filter || filter === 'all') return true
  if (filter === 'available') return !isClaimed(item)
  const price = item?.price
  if (price != null && !Number.isNaN(Number(price))) {
    const amount = Number(price)
    if (filter === 'under-1000') return amount < 1000
    if (filter === 'under-2500') return amount < 2500
    if (filter === 'over-2500') return amount >= 2500
    return true
  }
  const band = String(item?.budget || '')
  if (!band) return false
  if (filter === 'under-1000') return band === 'under-500' || band === 'under-1000'
  if (filter === 'under-2500') return band === 'under-500' || band === 'under-1000' || band === 'under-2500'
  if (filter === 'over-2500') return band === 'over-2500'
  return true
}

function sortPrice(item) {
  if (item?.price != null && !Number.isNaN(Number(item.price))) return Number(item.price)
  if (item?.budget === 'under-500') return 499
  if (item?.budget === 'under-1000') return 999
  if (item?.budget === 'under-2500') return 2499
  if (item?.budget === 'over-2500') return 2500
  return null
}

export function sortItems(items, sort) {
  const list = [...items]
  if (sort === 'wanted') {
    list.sort((a, b) => Number(Boolean(b.mostWanted || b.priority === 'love')) - Number(Boolean(a.mostWanted || a.priority === 'love')))
    return list
  }
  if (sort === 'price-asc' || sort === 'price-desc') {
    const dir = sort === 'price-asc' ? 1 : -1
    list.sort((a, b) => {
      const left = sortPrice(a)
      const right = sortPrice(b)
      if (left == null && right == null) return 0
      if (left == null) return 1
      if (right == null) return -1
      if (left === right) return 0
      return left > right ? dir : -dir
    })
  }
  return list
}

export function visibleItems(items, { filter = 'all', sort = 'list' } = {}) {
  return sortItems(
    (items || []).filter((item) => matchesBudget(item, filter)),
    sort,
  )
}

export function moveItem(items, id, direction) {
  const list = [...items]
  const index = list.findIndex((item) => item.id === id)
  if (index < 0) return list
  const next = direction === 'up' ? index - 1 : index + 1
  if (next < 0 || next >= list.length) return list
  const swap = list[index]
  list[index] = list[next]
  list[next] = swap
  return list
}

export function reorderItems(items, fromId, toId) {
  if (!fromId || !toId || fromId === toId) return [...items]
  const list = [...items]
  const from = list.findIndex((item) => item.id === fromId)
  const to = list.findIndex((item) => item.id === toId)
  if (from < 0 || to < 0) return list
  const [moved] = list.splice(from, 1)
  list.splice(to, 0, moved)
  return list
}

export function cleanEventDate(value) {
  const raw = String(value || '').trim()
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return ''
  const [year, month, day] = raw.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return ''
  return raw
}

export function countdownLabel(eventDate, now = new Date(), timeZone = 'Asia/Kolkata') {
  const clean = cleanEventDate(eventDate)
  if (!clean) return ''
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now)
  const value = (type) => Number(parts.find((part) => part.type === type)?.value)
  const today = Date.UTC(value('year'), value('month') - 1, value('day'))
  const [year, month, day] = clean.split('-').map(Number)
  const event = Date.UTC(year, month - 1, day)
  const days = Math.round((event - today) / 86400000)
  if (days > 1) return `${days} days to go`
  if (days === 1) return 'Tomorrow'
  if (days === 0) return 'Today'
  if (days === -1) return 'Yesterday'
  return `${Math.abs(days)} days ago`
}

export function groupGiftNote(item) {
  if (!item?.groupGift) return ''
  const note = String(item.groupNote || '').trim()
  return note || 'Open to group gifting — split with friends'
}
