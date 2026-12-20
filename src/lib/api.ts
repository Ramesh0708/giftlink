import type { StoredList, Wishlist } from '../types'

async function parse<T>(res: Response): Promise<T> {
  const text = await res.text()
  let data: T & { error?: string }
  try {
    data = JSON.parse(text) as T & { error?: string }
  } catch {
    throw new Error(res.ok ? 'Unexpected response' : 'Request failed')
  }
  if (!res.ok) throw new Error(data.error || 'Request failed')
  return data
}

export async function publishList(list: StoredList): Promise<Wishlist> {
  const res = await fetch(`/api/wishlists/${list.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'x-owner-key': list.ownerKey,
    },
    body: JSON.stringify(list),
  })
  const data = await parse<{ list: Wishlist }>(res)
  return data.list
}

function claimHeaders(tokens?: string[]): Record<string, string> {
  if (!tokens?.length) return {}
  return { 'x-claim-tokens': tokens.join(',') }
}

type PublicPrefetch = { id: string; response: Promise<Response> }

function takePrefetch(id: string, peek?: boolean) {
  if (peek || typeof window === 'undefined') return null
  const pending = (window as Window & { __giftlinkPrefetch?: PublicPrefetch }).__giftlinkPrefetch
  if (!pending || pending.id !== id) return null
  delete (window as Window & { __giftlinkPrefetch?: PublicPrefetch }).__giftlinkPrefetch
  return pending.response
}

export async function fetchPublic(
  id: string,
  opts?: { peek?: boolean; tokens?: string[] },
): Promise<Wishlist> {
  const prefetched = takePrefetch(id, opts?.peek)
  const path = `/api/wishlists/${id}${opts?.peek ? '?peek=1' : ''}`
  const headers = claimHeaders(opts?.tokens)
  let res = prefetched ? await prefetched : await fetch(path, { headers })
  if (res.status === 404) {
    await new Promise((resolve) => window.setTimeout(resolve, 350))
    res = await fetch(path, { headers })
  }
  const data = await parse<{ list: Wishlist }>(res)
  return data.list
}

export async function fetchOwned(id: string, ownerKey: string): Promise<StoredList> {
  const res = await fetch(`/api/wishlists/${id}`, {
    headers: { 'x-owner-key': ownerKey },
  })
  const data = await parse<{
    list: Wishlist & { links?: StoredList['links'] }
    owner?: boolean
  }>(res)
  if (!data.owner) throw new Error('Wrong edit key')
  return {
    ...data.list,
    ownerKey,
    published: true,
    opens: data.list.opens ?? 0,
    publishedAt: data.list.publishedAt ?? null,
    links: data.list.links,
    items: data.list.items.map((item) => ({ ...item, reservedBy: item.reservedBy ?? null })),
  }
}

export async function reserveItem(
  id: string,
  itemId: string,
  name: string,
  tokens: string[] = [],
) {
  const res = await fetch(`/api/wishlists/${id}/reserve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...claimHeaders(tokens) },
    body: JSON.stringify({ itemId, name, tokens }),
  })
  return parse<{ list: Wishlist; claimToken: string; itemId: string }>(res)
}

export async function unreserveItem(
  id: string,
  itemId: string,
  token: string,
  tokens: string[] = [],
) {
  const res = await fetch(`/api/wishlists/${id}/unreserve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...claimHeaders(tokens) },
    body: JSON.stringify({ itemId, token, tokens }),
  })
  return parse<{ list: Wishlist }>(res)
}

export type PreviewResult = {
  title: string
  image: string
  price: number | null
}

export type ImportedItem = {
  key: string
  title: string
  url: string
  image: string
  price: number | null
  store: 'amazon' | 'flipkart' | 'other' | string
}

export type ImportResult = {
  store: string
  listName: string
  sourceUrl: string
  items: ImportedItem[]
}

export async function importWishlist(body: {
  url?: string
  text?: string
}): Promise<ImportResult> {
  const res = await fetch('/api/import-wishlist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  return parse<ImportResult>(res)
}

export async function previewUrl(url: string): Promise<PreviewResult> {
  const res = await fetch('/api/preview', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  })
  return parse<PreviewResult>(res)
}

export type SiteStats = {
  visits: number
  lists: number
  opens: number
  created?: number
  items?: number
  published?: number
  shares?: number
  claims?: number
  buyClicks?: number
  refSignups?: number
}

export async function fetchStats(): Promise<SiteStats> {
  const res = await fetch('/api/stats')
  return parse<SiteStats>(res)
}

export async function hitSite(): Promise<SiteStats> {
  const res = await fetch('/api/stats', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ field: 'visits' }),
  })
  return parse<SiteStats>(res)
}
