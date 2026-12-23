import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import ConnectStore from '../components/ConnectStore'
import GiftIdeasDrawer from '../components/GiftIdeasDrawer'
import ItemModal from '../components/ItemModal'
import View from './View'
import { curatedQuickAdds } from '../data/curated-gifts.mjs'
import { diwaliQuickAdds } from '../data/diwali-sample.mjs'
import { isDefaultOccasion } from '../data/regions'
import { storeMeta } from '../data/stores'
import { fetchOwned, fetchPublic, publishList } from '../lib/api'
import { money } from '../lib/format'
import { uid } from '../lib/ids'
import { defaultNote, isStockNote } from '../lib/note'
import { useRegion } from '../lib/region-context'
import { needsPublishBanner, needsShareNudge } from '../../netlify/lib/nudge.mjs'
import { moveItem, reorderItems } from '../lib/list-tools.mjs'
import { ownerEditUrl, ownerKeyFromHash, publicShareUrl, shareCopy, whatsappOwnerUrl, whatsappShareUrl } from '../lib/share'
import { track, trackItems } from '../lib/track'
import { tagAmazonInUrl } from '../lib/affiliate'
import { loadList, removeList, saveList } from '../lib/storage'
import type { StoredList, StoreLink, WishItem } from '../types'

export default function Editor() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const { region, experience } = useRegion()
  const [list, setList] = useState<StoredList | null>(() => loadList(id))
  const [modal, setModal] = useState<WishItem | 'new' | null>(null)
  const [connect, setConnect] = useState<'amazon' | 'flipkart' | null>(null)
  const [ideasOpen, setIdeasOpen] = useState(false)
  const [preview, setPreview] = useState(false)
  const [dragId, setDragId] = useState('')
  const [toast, setToast] = useState('')
  const [publishing, setPublishing] = useState(false)
  const [blocked, setBlocked] = useState('')
  const [shareNudge, setShareNudge] = useState(
    () => sessionStorage.getItem(`giftlink:nudge-share:${id}`) === '1',
  )
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const syncTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const shareUrl = useMemo(
    () => (id ? publicShareUrl(window.location.origin, id) : ''),
    [id],
  )
  const showPublishBanner = needsPublishBanner(list, shareNudge)
  const publishBannerRef = useRef<HTMLElement>(null)
  const scrolledBanner = useRef(false)

  useEffect(() => {
    scrolledBanner.current = false
  }, [id])

  useEffect(() => {
    if (!showPublishBanner || scrolledBanner.current) return
    scrolledBanner.current = true
    const node = publishBannerRef.current
    if (!node) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    node.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' })
  }, [showPublishBanner, id])

  function flash(message: string) {
    setToast(message)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 3200)
  }

  useEffect(() => {
    if (sessionStorage.getItem('giftlink:creating') === id) {
      sessionStorage.removeItem('giftlink:creating')
    }
    setShareNudge(sessionStorage.getItem(`giftlink:nudge-share:${id}`) === '1')
    let live = true
    const local = loadList(id)
    setList(local)
    setBlocked('')
    const fromHash = ownerKeyFromHash(window.location.hash)
    const key = fromHash || local?.ownerKey || ''
    if (key) {
      void fetchOwned(id, key)
        .then((remote) => {
          if (!live) return
          const base = !local || (remote.updatedAt || '') >= (local.updatedAt || '') ? remote : local
          const next: StoredList = {
            ...base,
            id,
            ownerKey: key,
            published: true,
            opens: remote.opens ?? 0,
            publishedAt: remote.publishedAt || base.publishedAt || null,
            referredBy: local?.referredBy || base.referredBy,
            links: remote.links?.length ? remote.links : local?.links,
            items: base.items.map((item) => ({ ...item, reservedBy: item.reservedBy ?? null })),
          }
          saveList(next)
          setList(next)
          if (fromHash) window.history.replaceState(null, '', `/me/${id}`)
        })
        .catch(() => {
          if (!live || local) return
          setBlocked('This private edit link doesn’t match a saved list.')
        })
    } else if (local && !local.published) {
      void fetchPublic(id, { peek: true })
        .then(() => {
          if (!live) return
          const latest = loadList(id)
          if (!latest) return
          const marked = { ...latest, published: true }
          saveList(marked)
          setList(marked)
        })
        .catch(() => {})
    }
    return () => {
      live = false
      window.clearTimeout(toastTimer.current)
      window.clearTimeout(syncTimer.current)
    }
  }, [id])

  useEffect(() => {
    if (params.get('item') === '1') setModal('new')
  }, [id, params])

  useEffect(() => {
    if (!region || !experience) return
    setList((cur) => {
      if (!cur || cur.items.length > 0 || cur.recipient.trim()) return cur
      const occasion = isDefaultOccasion(cur.occasion) ? experience.occasion : cur.occasion
      const message = isStockNote(cur.message) ? defaultNote(cur.recipient, region) : cur.message
      if (occasion === cur.occasion && message === cur.message) return cur
      const next = { ...cur, occasion, message, updatedAt: new Date().toISOString() }
      saveList(next)
      return next
    })
  }, [region, experience])

  function persist(next: StoredList, sync: false | true | 'debounced' = false) {
    const updated = { ...next, updatedAt: new Date().toISOString() }
    saveList(updated)
    setList(updated)
    if (sync === true) void publish(updated, { quiet: true })
    if (sync === 'debounced' && updated.published) {
      window.clearTimeout(syncTimer.current)
      syncTimer.current = setTimeout(() => {
        const latest = loadList(updated.id)
        if (latest?.published) void publish(latest, { quiet: true })
      }, 900)
    }
    return updated
  }

  async function publish(
    next = list,
    opts: { quiet?: boolean } = {},
  ): Promise<boolean> {
    if (!next) return false
    const firstPublish = !next.published
    if (!next.items.length) {
      if (!opts.quiet) flash('Add a gift first. The list goes live as soon as you save one.')
      return false
    }
    setPublishing(true)
    try {
      let remote = null as Awaited<ReturnType<typeof publishList>> | null
      let lastError: unknown
      for (let attempt = 0; attempt < 3; attempt += 1) {
        try {
          remote = await publishList(next)
          lastError = null
          break
        } catch (err) {
          lastError = err
          await new Promise((resolve) => window.setTimeout(resolve, 280 * (attempt + 1)))
        }
      }
      if (!remote) throw lastError instanceof Error ? lastError : new Error('Could not publish yet.')
      const marked = {
        ...next,
        published: true,
        opens: remote.opens ?? next.opens ?? 0,
        publishedAt: remote.publishedAt || next.publishedAt || new Date().toISOString(),
      }
      saveList(marked)
      setList(marked)
      if (firstPublish) {
        track('published', { listId: next.id })
        sessionStorage.setItem(`giftlink:nudge-share:${next.id}`, '1')
        setShareNudge(true)
        if (!opts.quiet) flash(experience?.publishFlash ?? 'Your list is live. Share it on WhatsApp.')
      }
      return true
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Could not publish yet.')
      return false
    } finally {
      setPublishing(false)
    }
  }

  function dismissShareNudge() {
    sessionStorage.removeItem(`giftlink:nudge-share:${id}`)
    setShareNudge(false)
  }

  async function shareWhatsApp() {
    if (!list) return
    const popup = window.open('', '_blank')
    const ok = await publish(list)
    track('share', { listId: list.id })
    if (ok) dismissShareNudge()
    const href = whatsappShareUrl(shareUrl, list.recipient, list.occasion)
    if (!ok) {
      popup?.close()
      return
    }
    if (popup) popup.location.replace(href)
    else window.location.assign(href)
  }

  async function copyLink() {
    if (!list) return
    const ok = await publish(list)
    if (!ok) return
    track('share', { listId: list.id })
    dismissShareNudge()
    const text = shareCopy(shareUrl, list.recipient, list.occasion)
    try {
      await navigator.clipboard.writeText(text)
      flash(experience?.copiedFlash ?? 'Message copied.')
    } catch {
      flash(shareUrl)
    }
  }

  if (!list) {
    if (ownerKeyFromHash(window.location.hash) && !blocked) {
      return <p className="meta">Opening your list…</p>
    }
    return (
      <section className="section">
        <h1>List not on this device</h1>
        <p className="lede">
          {blocked ||
            'Open the private edit link you saved when you made this list. The public WhatsApp link is only for friends.'}
        </p>
        <Link className="btn btn-primary" to="/new">
          Create wishlist
        </Link>
      </section>
    )
  }

  const current = list

  function saveItem(item: WishItem) {
    const exists = current.items.some((i) => i.id === item.id)
    const next = persist({
      ...current,
      items: exists
        ? current.items.map((i) => (i.id === item.id ? item : i))
        : [item, ...current.items],
    })
    setModal(null)
    if (params.get('item') === '1') {
      const nextParams = new URLSearchParams(params)
      nextParams.delete('item')
      setParams(nextParams, { replace: true })
    }
    if (!exists) trackItems(current.id, [item.id])
    void publish(next)
  }

  function addSuggestion(gift: WishItem) {
    saveItem({ ...gift, id: uid(), reservedBy: null })
  }

  function importFromStore(items: WishItem[], link: StoreLink) {
    const seen = new Set(current.items.map((i) => tagAmazonInUrl(i.url)).filter(Boolean))
    const fresh = items.filter((i) => !i.url || !seen.has(tagAmazonInUrl(i.url)))
    const links = [
      link,
      ...(current.links || []).filter((l) => l.store !== link.store),
    ]
    const next = persist({
      ...current,
      items: [...fresh, ...current.items],
      links,
    })
    setConnect(null)
    flash(
      fresh.length
        ? `Added ${fresh.length} from ${link.name}.`
        : 'Those items are already on this list.',
    )
    if (fresh.length) {
      trackItems(current.id, fresh.map((item) => item.id))
      void publish(next)
    }
  }

  const suggestions = /diwali/i.test(current.occasion)
    ? diwaliQuickAdds().filter((gift) => !current.items.some((item) => item.url === gift.url))
    : curatedQuickAdds(current.occasion).filter(
        (gift) => !current.items.some((item) => item.url === gift.url),
      )

  const amazonLink = (list.links || []).find((l) => l.store === 'amazon')
  const flipkartLink = (list.links || []).find((l) => l.store === 'flipkart')
  const showFlipkart = (experience?.showFlipkart ?? false) || Boolean(flipkartLink)
  const ownerUrl = ownerEditUrl(window.location.origin, list.id, list.ownerKey)

  async function copyOwnerLink() {
    try {
      await navigator.clipboard.writeText(ownerUrl)
      flash('Private edit link copied. Keep it somewhere only you can open.')
    } catch {
      flash(ownerUrl)
    }
  }

  function moveGift(itemId: string, direction: 'up' | 'down') {
    const next = persist({
      ...current,
      items: moveItem(current.items, itemId, direction),
    })
    if (next.published) void publish(next, { quiet: true })
  }

  function dropGift(targetId: string) {
    if (!dragId) return
    const next = persist({
      ...current,
      items: reorderItems(current.items, dragId, targetId),
    })
    setDragId('')
    if (next.published) void publish(next, { quiet: true })
  }

  if (preview) {
    return (
      <section>
        <div className="preview-bar">
          <p className="meta">Preview as guest — this is what friends see. Claims here stay on this screen.</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setPreview(false)}>
            Back to editor
          </button>
        </div>
        <View previewList={list} preview />
      </section>
    )
  }

  return (
    <section>
      <div className="toolbar">
        <div>
          <p className="eyebrow">Your private editor</p>
          <h1>{list.recipient || 'Name this wishlist'}</h1>
          <p className="meta">
            {list.published
              ? `Live for friends at ${shareUrl}. They never see this edit screen.`
              : `Friends use ${shareUrl} — they never see this edit screen.`}{' '}
            <Link to="/how-to">Need a walkthrough?</Link>
          </p>
        </div>
        <div className="nav-actions">
          {!showPublishBanner && list.items.length > 0 && (
            <>
              <button className="btn btn-whatsapp" onClick={() => void shareWhatsApp()}>
                Share on WhatsApp
              </button>
              <button className="btn btn-ghost" onClick={() => void copyLink()}>
                Copy link
              </button>
            </>
          )}
          <button className="btn btn-ghost" type="button" onClick={() => setPreview(true)}>
            Preview as guest
          </button>
          <button className="btn btn-ghost" type="button" onClick={() => setIdeasOpen(true)}>
            Curated gift ideas
          </button>
          <button className="btn btn-primary" onClick={() => setModal('new')}>
            Add gift
          </button>
        </div>
      </div>

      {showPublishBanner && (
        <aside className="publish-banner" ref={publishBannerRef}>
          <strong>
            {list.items.length === 1 ? 'Your first gift is in.' : `${list.items.length} gifts are ready.`}
          </strong>
          <p>The list is live. Send it on WhatsApp so friends can claim a gift.</p>
          <div className="nav-actions">
            <button
              className="btn btn-whatsapp"
              type="button"
              disabled={publishing}
              onClick={() => void shareWhatsApp()}
            >
              Share on WhatsApp
            </button>
            <button className="btn btn-ghost" type="button" disabled={publishing} onClick={() => void copyLink()}>
              Copy link
            </button>
          </div>
        </aside>
      )}

      <div className="card form" style={{ marginBottom: 22 }}>
        <div className="row-2">
          <label>
            Who is this for?
            <input
              value={list.recipient}
              onChange={(e) => {
                const recipient = e.target.value
                persist(
                  {
                    ...list,
                    recipient,
                    message: isStockNote(list.message)
                      ? defaultNote(recipient, region ?? 'india')
                      : list.message,
                  },
                  'debounced',
                )
              }}
              placeholder="Your name"
            />
          </label>
          <label>
            Occasion
            <input
              value={list.occasion}
              onChange={(e) => persist({ ...list, occasion: e.target.value }, 'debounced')}
              placeholder={experience?.occasionHint ?? 'Birthday, holiday…'}
            />
          </label>
        </div>
        <label>
          Event date (optional)
          <input
            type="date"
            value={list.eventDate || ''}
            onChange={(e) => persist({ ...list, eventDate: e.target.value }, 'debounced')}
          />
        </label>
        <p className="meta">
          Friends see “Gifts for {list.recipient.trim() || 'your name'}”.
          {list.eventDate ? ' The shared list can show a countdown to this date.' : ''}
        </p>
        <label>
          Note at the top of the list
          <textarea
            value={list.message}
            onChange={(e) => persist({ ...list, message: e.target.value }, 'debounced')}
          />
        </label>
        {!showPublishBanner && (
          <div className="share-bar">
            <p className="meta">
              {list.items.length
                ? list.published
                  ? 'This list is live. Share on WhatsApp — friends open that link, not this editor.'
                  : experience?.liveHint
                : 'Add a gift and this list goes live on its own. Then share it on WhatsApp.'}
            </p>
            {list.items.length > 0 && (
              <div className="nav-actions">
                <button className="btn btn-whatsapp" disabled={publishing} onClick={() => void shareWhatsApp()}>
                  Share on WhatsApp
                </button>
                <button className="btn btn-ghost" disabled={publishing} onClick={() => void copyLink()}>
                  Copy link
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {needsShareNudge(current) && (
        <div className="nudge" role="status">
          <strong>Nobody has opened this list yet.</strong>
          <p>
            It’s been live for a day and still has 0 opens. Send the WhatsApp message again so friends actually see it.
          </p>
          <button className="btn btn-whatsapp" type="button" onClick={() => void shareWhatsApp()}>
            Share on WhatsApp
          </button>
        </div>
      )}

      <div className="link-grid">
        <article className="card store-card">
          <div className="store-chip" style={{ border: 0, padding: 0, background: 'transparent' }}>
            <span className="dot" style={{ background: '#ff9900' }} />
            Amazon
          </div>
          <p className="meta">
            {amazonLink
              ? `Linked: ${amazonLink.name}`
              : 'Pull items from a shared Amazon wishlist.'}
          </p>
          <button className="btn btn-ghost btn-sm" onClick={() => setConnect('amazon')}>
            {amazonLink ? 'Update Amazon list' : 'Connect Amazon'}
          </button>
        </article>
        {showFlipkart && (
          <article className="card store-card">
            <div className="store-chip" style={{ border: 0, padding: 0, background: 'transparent' }}>
              <span className="dot" style={{ background: '#2874f0' }} />
              Flipkart
            </div>
            <p className="meta">
              {flipkartLink
                ? `Linked: ${flipkartLink.name}`
                : 'Pull items from a shared Flipkart wishlist.'}
            </p>
            <button className="btn btn-ghost btn-sm" onClick={() => setConnect('flipkart')}>
              {flipkartLink ? 'Update Flipkart list' : 'Connect Flipkart'}
            </button>
          </article>
        )}
      </div>

      {list.items.length === 0 ? (
        <div className="card empty">
          <h3>Nothing here yet</h3>
          <p>{experience?.emptyBody}</p>
          {suggestions.length > 0 && (
            <div className="suggest">
              <p className="meta">
                {/diwali/i.test(current.occasion)
                  ? 'Or tap a Diwali gift to add it now.'
                  : 'Or tap a curated Amazon.in gift to add it now.'}
              </p>
              <div className="suggest-row">
                {suggestions.map((gift) => (
                  <button
                    type="button"
                    className="suggest-chip"
                    key={gift.url}
                    onClick={() => addSuggestion(gift)}
                  >
                    <strong>{gift.title}</strong>
                    <span>{gift.price != null ? money(gift.price, gift.currency) : 'Check price on Amazon'}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="nav-actions" style={{ justifyContent: 'center' }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setConnect('amazon')}>
              Connect Amazon
            </button>
            {showFlipkart && (
              <button className="btn btn-ghost btn-sm" onClick={() => setConnect('flipkart')}>
                Connect Flipkart
              </button>
            )}
            <button className="btn btn-ghost btn-sm" type="button" onClick={() => setIdeasOpen(true)}>
              Curated gift ideas
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => setModal('new')}>
              Add your first gift
            </button>
          </div>
        </div>
      ) : (
        <div className="items">
          {list.items.map((item, index) => {
            const store = storeMeta(item.store)
            return (
              <article
                className="item-card"
                key={item.id}
                draggable
                onDragStart={() => setDragId(item.id)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => dropGift(item.id)}
              >
                {item.image ? (
                  <img
                    className="item-photo"
                    src={item.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                ) : (
                  <div className="item-photo" />
                )}
                <div className="item-body">
                  <div className="item-store" style={{ color: store.hue }}>
                    {store.name}
                    {item.priority === 'love' ? ' · favourite' : ''}
                    {item.mostWanted ? ' · most wanted' : ''}
                  </div>
                  <strong>{item.title}</strong>
                  {item.price != null && (
                    <div className="price">{money(item.price, item.currency)}</div>
                  )}
                  {item.notes && <p className="meta">{item.notes}</p>}
                  {item.groupGift ? (
                    <p className="meta">{item.groupNote || 'Open to group gifting — split with friends'}</p>
                  ) : null}
                  <div className="item-actions">
                    <button
                      className="btn btn-ghost btn-sm"
                      type="button"
                      disabled={index === 0}
                      onClick={() => moveGift(item.id, 'up')}
                    >
                      Move up
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      type="button"
                      disabled={index === list.items.length - 1}
                      onClick={() => moveGift(item.id, 'down')}
                    >
                      Move down
                    </button>
                    <button
                      className={item.mostWanted ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'}
                      type="button"
                      aria-pressed={Boolean(item.mostWanted)}
                      onClick={() => {
                        const next = persist({
                          ...list,
                          items: list.items.map((entry) =>
                            entry.id === item.id ? { ...entry, mostWanted: !entry.mostWanted } : entry,
                          ),
                        })
                        if (next.published) void publish(next, { quiet: true })
                      }}
                    >
                      {item.mostWanted ? 'Most wanted' : 'Mark most wanted'}
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => setModal(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        const next = persist({
                          ...list,
                          items: list.items.filter((i) => i.id !== item.id),
                        })
                        if (next.published) void publish(next, { quiet: true })
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      <div className="card owner-link">
        <strong>Private edit link</strong>
        <p className="meta">
          Save this. After a gift is saved, it opens the editor on any phone or computer.
          Don’t send it to friends — they get the WhatsApp link.
        </p>
        <p className="owner-url">{ownerUrl}</p>
        <div className="nav-actions">
          <a className="btn btn-whatsapp btn-sm" href={whatsappOwnerUrl(ownerUrl)} target="_blank" rel="noreferrer">
            WhatsApp myself the edit link
          </a>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => void copyOwnerLink()}>
            Copy edit link
          </button>
        </div>
      </div>

      <div className="card note" style={{ marginBottom: 22 }}>
        <strong>Do this in order</strong>
        <ol className="guide-ol">
          <li>Write your name and occasion above.</li>
          <li>{experience?.editorAdd}</li>
          <li>{experience?.editorShare}</li>
        </ol>
      </div>

      <p className="meta" style={{ marginTop: 28 }}>
        <button
          className="btn btn-ghost"
          onClick={() => {
            if (confirm('Remove this list from this browser?')) {
              removeList(list.id)
              navigate('/', { replace: true })
            }
          }}
        >
          Delete from this device
        </button>
      </p>

      {list.items.length > 0 && shareNudge && (
        <div className="sticky-share">
          <button
            className="btn btn-whatsapp"
            type="button"
            disabled={publishing}
            onClick={() => void shareWhatsApp()}
          >
            Share on WhatsApp
          </button>
          <button className="btn btn-ghost" type="button" disabled={publishing} onClick={() => void copyLink()}>
            Copy link
          </button>
        </div>
      )}

      {connect && (
        <ConnectStore
          storeId={connect}
          existing={connect === 'amazon' ? amazonLink : flipkartLink}
          alreadyUrls={list.items.map((i) => i.url).filter(Boolean)}
          onClose={() => setConnect(null)}
          onImport={importFromStore}
        />
      )}
      {ideasOpen && (
        <GiftIdeasDrawer
          takenUrls={list.items.map((item) => item.url)}
          onClose={() => setIdeasOpen(false)}
          onAdd={(item) => {
            addSuggestion(item)
            setIdeasOpen(false)
          }}
        />
      )}
      {modal && (
        <ItemModal
          initial={modal === 'new' ? undefined : modal}
          onClose={() => {
            setModal(null)
            if (params.get('item') === '1') {
              const next = new URLSearchParams(params)
              next.delete('item')
              setParams(next, { replace: true })
            }
          }}
          suggestions={modal === 'new' ? suggestions : []}
          onQuickAdd={addSuggestion}
          onSave={saveItem}
        />
      )}
      {toast && <div className="toast">{toast}</div>}
    </section>
  )
}
