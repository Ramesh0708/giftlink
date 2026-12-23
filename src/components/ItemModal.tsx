import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { Priority, WishItem } from '../types'
import { STORES, storeFromUrl } from '../data/stores'
import { previewUrl } from '../lib/api'
import { CURRENCIES, currencyFromUrl, money } from '../lib/format'
import { uid } from '../lib/ids'
import { MANUAL_FILL, isJunkProductTitle } from '../lib/product'
import { displayProductUrl, tagAmazonInUrl } from '../lib/affiliate'
import { useRegion } from '../lib/region-context'

const empty = (): WishItem => ({
  id: uid(),
  title: '',
  url: '',
  image: '',
  price: null,
  currency: 'INR',
  store: 'other',
  notes: '',
  priority: 'want',
  reservedBy: null,
})

export default function ItemModal({
  initial,
  suggestions = [],
  onQuickAdd,
  onClose,
  onSave,
}: {
  initial?: WishItem
  suggestions?: WishItem[]
  onQuickAdd?: (item: WishItem) => void
  onClose: () => void
  onSave: (item: WishItem) => void
}) {
  const { experience } = useRegion()
  const [item, setItem] = useState<WishItem>(() =>
    initial ? { ...initial } : { ...empty(), currency: experience?.currency ?? 'INR' },
  )
  const itemRef = useRef(item)
  itemRef.current = item
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const previewReq = useRef(0)
  const linkRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (initial) return
    linkRef.current?.focus()
  }, [initial])

  const set = <K extends keyof WishItem>(key: K, value: WishItem[K]) => {
    const next = { ...itemRef.current, [key]: value }
    itemRef.current = next
    setItem(next)
  }

  function remember(next: WishItem) {
    itemRef.current = next
    setItem(next)
    return next
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function withLink(current: WishItem, url: string): WishItem {
    const tagged = tagAmazonInUrl(url)
    return {
      ...current,
      url: tagAmazonInUrl(current.url || tagged),
      currency: currencyFromUrl(tagged, experience?.currency ?? current.currency),
      store: storeFromUrl(tagged),
    }
  }

  async function fetchPreview(url = itemRef.current.url) {
    if (!url) return itemRef.current
    const req = ++previewReq.current
    setBusy(true)
    setError('')
    try {
      const data = await previewUrl(url)
      if (req !== previewReq.current) return itemRef.current
      const current = withLink(itemRef.current, url)
      if (!data.title || isJunkProductTitle(data.title)) {
        setError(MANUAL_FILL)
        return remember(current)
      }
      const keepTitle = current.title.trim() && !isJunkProductTitle(current.title)
      const next = {
        ...current,
        title: keepTitle ? current.title : data.title,
        image: current.image || data.image || '',
        price: current.price ?? data.price,
      }
      if (!data.image && !next.image) {
        setError('Got the name, but the store hid the photo. Paste an image URL below, or add the price yourself.')
      }
      return remember(next)
    } catch {
      if (req !== previewReq.current) return itemRef.current
      setError(MANUAL_FILL)
      return remember(withLink(itemRef.current, url))
    } finally {
      if (req === previewReq.current) setBusy(false)
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    let next = itemRef.current
    if (next.url && !next.title.trim()) {
      next = await fetchPreview(next.url)
    } else {
      previewReq.current += 1
      setBusy(false)
    }
    if (!next.title.trim() || isJunkProductTitle(next.title)) {
      setError(next.url ? MANUAL_FILL : 'Give the gift a name.')
      return
    }
    onSave({
      ...next,
      url: next.url ? tagAmazonInUrl(next.url) : next.url,
      store: next.url ? storeFromUrl(next.url) : next.store,
      reservedBy: initial?.reservedBy ?? null,
    })
  }

  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{initial ? 'Edit gift' : 'Add a gift'}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <p className="meta">
          {experience?.addGiftHint ??
            'Copy the product link from the shop, then paste it here.'}
        </p>
        <form className="form" onSubmit={(e) => void submit(e)}>
          <label>
            Product link
            <input
              ref={linkRef}
              autoFocus={!initial}
              value={displayProductUrl(item.url)}
              onChange={(e) => set('url', e.target.value)}
              onBlur={() => {
                const tagged = tagAmazonInUrl(itemRef.current.url)
                if (tagged !== itemRef.current.url) set('url', tagged)
                void fetchPreview(tagged)
              }}
              onPaste={(e) => {
                const pasted = e.clipboardData.getData('text').trim()
                if (/^https?:\/\//i.test(pasted)) {
                  const tagged = tagAmazonInUrl(pasted)
                  set('url', tagged)
                  window.setTimeout(() => void fetchPreview(tagged), 50)
                }
              }}
              placeholder={experience?.linkPlaceholder ?? 'https://…'}
            />
          </label>
          {!initial && suggestions.length > 0 && (
            <div className="suggest">
              <p className="meta">Or tap a suggested gift to add it now.</p>
              <div className="suggest-row">
                {suggestions.map((gift) => (
                  <button
                    type="button"
                    className="suggest-chip"
                    key={gift.url}
                    onClick={() => onQuickAdd?.(gift)}
                  >
                    <strong>{gift.title}</strong>
                    <span>{gift.price != null ? money(gift.price, gift.currency) : 'Check price on Amazon'}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <button
            type="button"
            className="btn btn-ghost"
            disabled={busy || !item.url}
            onClick={() => void fetchPreview()}
          >
            {busy ? 'Reading link…' : 'Fill from link'}
          </button>
          {item.image && (
            <img
              className="preview-photo"
              src={item.image}
              alt=""
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          )}
          <label>
            What is it?
            <input
              value={item.title}
              onChange={(e) => set('title', e.target.value)}
              placeholder="e.g. Kindred spirits mug"
            />
          </label>
          <div className="row-3">
            <label>
              Price
              <input
                type="number"
                min="0"
                value={item.price ?? ''}
                onChange={(e) =>
                  set('price', e.target.value === '' ? null : Number(e.target.value))
                }
                placeholder="1999"
              />
            </label>
            <label>
              Currency
              <select
                value={item.currency}
                onChange={(e) => set('currency', e.target.value as WishItem['currency'])}
              >
                {CURRENCIES.map((currency) => (
                  <option key={currency.id} value={currency.id}>
                    {currency.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Store
              <select
                value={item.store}
                onChange={(e) => set('store', e.target.value as WishItem['store'])}
              >
                {STORES.filter((store) => {
                  const featured = experience?.storeIds
                  if (!featured) return true
                  return featured.includes(store.id) || store.id === 'other' || store.id === item.store
                }).map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Image URL (optional)
            <input
              value={item.image}
              onChange={(e) => set('image', e.target.value)}
              placeholder="https://…"
            />
          </label>
          <div>
            <label>How much do you want it?</label>
            <div className="priority">
              {(['love', 'want', 'nice'] as Priority[]).map((p) => (
                <button
                  type="button"
                  key={p}
                  className={item.priority === p ? 'on' : ''}
                  onClick={() => set('priority', p)}
                >
                  {p === 'love' ? 'Love this' : p === 'want' ? 'Want' : 'Nice to have'}
                </button>
              ))}
            </div>
          </div>
          <label>
            Note for gifters
            <textarea
              value={item.notes}
              onChange={(e) => set('notes', e.target.value)}
              placeholder="Size M, black if possible…"
            />
          </label>
          <label className="check-row">
            <input
              type="checkbox"
              checked={Boolean(item.mostWanted)}
              onChange={(e) => set('mostWanted', e.target.checked)}
            />
            Most wanted — show a badge on the shared list
          </label>
          <label className="check-row">
            <input
              type="checkbox"
              checked={Boolean(item.groupGift)}
              onChange={(e) => set('groupGift', e.target.checked)}
            />
            Open to group gifting
          </label>
          {item.groupGift ? (
            <label>
              Group-gift note
              <input
                value={item.groupNote || ''}
                onChange={(e) => set('groupNote', e.target.value)}
                placeholder="Open to group gifting — split with friends"
              />
            </label>
          ) : null}
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button
            className="btn btn-primary btn-wide"
            type="submit"
            disabled={busy && !item.title.trim()}
          >
            {busy && !item.title.trim() ? 'Reading link…' : 'Save gift'}
          </button>
        </form>
      </div>
    </div>
  )
}
