import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { DEMO_TEMPLATE, demoSampleItems } from '../data/gift-ideas.mjs'
import { track } from '../lib/track'

type DemoItem = ReturnType<typeof demoSampleItems>[number] & { claimed?: boolean }

function tiltOf(id: string) {
  let hash = 0
  for (let i = 0; i < id.length; i += 1) hash = (hash + id.charCodeAt(i) * (i + 3)) % 7
  return hash - 3
}

export default function SampleWishlist() {
  const [items, setItems] = useState<DemoItem[]>(() => demoSampleItems())
  const [flash, setFlash] = useState('')

  function claim(id: string) {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, claimed: true } : item)))
    setFlash('Claimed — friends would see the stamp, not your name.')
  }

  function reset() {
    setItems(demoSampleItems())
    setFlash('')
  }

  return (
    <section className="section sample-demo" id="try-a-wishlist">
      <p className="eyebrow">Try it first</p>
      <h2>A live sample wishlist</h2>
      <p className="lede">
        Tap “I’ll get this” the way a friend would. Nothing is saved, and nobody is notified. When it
        feels right, start the same kind of list for yourself.
      </p>
      <div className="sample-demo-card">
        <header className="desk-note sample-note">
          <p className="desk-occasion">{DEMO_TEMPLATE.occasion}</p>
          <h3>Gifts for {DEMO_TEMPLATE.recipient}</h3>
          <p className="desk-message">{DEMO_TEMPLATE.message}</p>
        </header>
        <div className="sample-grid">
          {items.map((item) => (
            <article
              className="polaroid"
              key={item.id}
              style={{ '--tilt': `${tiltOf(item.id)}deg` } as CSSProperties}
            >
              <span className="washi" aria-hidden="true" />
              <div className="polaroid-frame">
                <img
                  className="polaroid-photo sample-photo"
                  src={item.image}
                  alt={item.title}
                  width={800}
                  height={800}
                  loading="eager"
                  decoding="async"
                />
                {item.claimed ? <span className="stamp">Claimed</span> : null}
              </div>
              <div className="polaroid-caption">
                <p className="polaroid-store">Amazon.in</p>
                <h3 className="polaroid-title">{item.title}</h3>
                {item.notes ? <p className="meta">{item.notes}</p> : null}
                <div className="polaroid-actions">
                  {!item.claimed ? (
                    <button type="button" className="gift-tag" onClick={() => claim(item.id)}>
                      I’ll get this
                    </button>
                  ) : (
                    <p className="mine-note">You’re getting this</p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        {flash ? (
          <p className="meta" role="status">
            {flash}
          </p>
        ) : null}
        <div className="nav-actions sample-actions">
          <Link
            className="btn btn-primary"
            to="/new?sample=demo"
            onClick={() => track('sample')}
          >
            Use this template
          </Link>
          <button type="button" className="btn btn-ghost" onClick={reset}>
            Reset demo
          </button>
        </div>
      </div>
    </section>
  )
}
