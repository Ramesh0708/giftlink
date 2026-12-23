import { useMemo, useState } from 'react'
import { AMAZON_LINK_REL, AMAZON_PRICE_CTA } from '../data/curated-gifts.mjs'
import { GIFT_BUDGETS, GIFT_OCCASIONS, ideaToItem, ideasFor } from '../data/gift-ideas.mjs'
import { uid } from '../lib/ids'
import type { WishItem } from '../types'

export default function GiftIdeasDrawer({
  takenUrls,
  onAdd,
  onClose,
}: {
  takenUrls: string[]
  onAdd: (item: WishItem) => void
  onClose: () => void
}) {
  const [occasion, setOccasion] = useState('')
  const [budget, setBudget] = useState('')
  const taken = useMemo(() => new Set(takenUrls.filter(Boolean)), [takenUrls])
  const ideas = ideasFor({ occasion, budget }).filter((gift) => !taken.has(gift.url))

  return (
    <div className="modal-back" onClick={onClose}>
      <div
        className="modal wide ideas-drawer"
        role="dialog"
        aria-labelledby="gift-ideas-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <h2 id="gift-ideas-title">Curated gift ideas</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <p className="meta">
          One tap adds a popular Indian gift with a live Amazon.in link. Check the price on Amazon
          before you share.
        </p>
        <div className="chip-row" role="group" aria-label="Occasion">
          <button
            type="button"
            className={!occasion ? 'chip on' : 'chip'}
            onClick={() => setOccasion('')}
          >
            All occasions
          </button>
          {GIFT_OCCASIONS.map((entry) => (
            <button
              type="button"
              key={entry.id}
              className={occasion === entry.id ? 'chip on' : 'chip'}
              onClick={() => setOccasion(entry.id)}
            >
              {entry.label}
            </button>
          ))}
        </div>
        <div className="chip-row" role="group" aria-label="Budget">
          <button type="button" className={!budget ? 'chip on' : 'chip'} onClick={() => setBudget('')}>
            Any budget
          </button>
          {GIFT_BUDGETS.map((entry) => (
            <button
              type="button"
              key={entry.id}
              className={budget === entry.id ? 'chip on' : 'chip'}
              onClick={() => setBudget(entry.id)}
            >
              {entry.label}
            </button>
          ))}
        </div>
        {ideas.length === 0 ? (
          <p className="meta">
            {budget === 'over-2500'
              ? 'Bigger gifts vary a lot. Paste a product link for headphones, a mixer, or luggage.'
              : 'Those ideas are already on this list. Try another occasion or budget.'}
          </p>
        ) : (
          <div className="ideas-list">
            {ideas.map((gift) => (
              <article className="idea-pick" key={gift.id}>
                <img
                  className="idea-pick-photo"
                  src={gift.image}
                  alt=""
                  width={88}
                  height={88}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <p className="item-store">Amazon.in · {GIFT_BUDGETS.find((entry) => entry.id === gift.budget)?.label}</p>
                  <strong>{gift.title}</strong>
                  <p className="meta">{gift.why}</p>
                  <a className="buy-link" href={gift.url} target="_blank" rel={AMAZON_LINK_REL}>
                    {AMAZON_PRICE_CTA}
                  </a>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onAdd(ideaToItem(gift, uid()) as WishItem)}
                >
                  Add
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
