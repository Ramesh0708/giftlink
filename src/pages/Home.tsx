import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { track } from '../lib/track'
import CuratedGifts from '../components/CuratedGifts'
import StepPlayer from '../components/StepPlayer'
import { HOME_EYEBROW, HOME_H1, homeFaqs } from '../data/home-seo.mjs'
import { landings, withTrailingSlash } from '../data/landings.mjs'
import { occasionBanner } from '../lib/occasions.mjs'
import { displayPhoto } from '../lib/photos.mjs'
import { storeMeta } from '../data/stores'
import { useRegion } from '../lib/region-context'
import { loadAllLists } from '../lib/storage'

export default function Home() {
  const { experience } = useRegion()
  const location = useLocation()
  const mine = useMemo(() => loadAllLists(), [location.key])

  if (!experience) return null

  const featured = experience.storeIds.map((id) => storeMeta(id))
  const banner = occasionBanner(experience.id)

  return (
    <>
      <div className="home-stack">
      {banner ? (
        <aside className="sale-banner">
          <strong>{banner.lead}</strong> {banner.body}{' '}
          {experience.id === 'india' ? <Link to="/diwali-gift-list/">Diwali gift list</Link> : null}{' '}
          <Link to="/new?item=1">{banner.cta}</Link>
        </aside>
      ) : null}
      <section className="hero">
        <div>
          <p className="eyebrow">{HOME_EYEBROW}</p>
          <h1>{HOME_H1}</h1>
          <p className="hero-actions">
            <Link className="btn btn-primary hero-cta" to="/new?item=1" onClick={() => track('add_first')}>
              Add your first item
            </Link>
            <Link className="btn btn-ghost" to="/new?sample=diwali" onClick={() => track('sample')}>
              Start with a sample Diwali list
            </Link>
          </p>
          <p className="meta hero-links">
            <Link to="/diwali-gift-list/">Diwali gift list</Link>
            {' · 8 Nov'}
            {experience.id === 'india' ? (
              <>
                {' · '}
                <a href="#curated-gift-ideas">Curated Gift Ideas</a>
              </>
            ) : null}
          </p>
          <p className="lede">{experience.lede}</p>
        </div>
        <div className="hero-card" aria-hidden="true">
          {experience.heroGifts.map((gift) => (
            <div className="hero-item" key={gift.title}>
              <img
                className="thumb"
                src={displayPhoto(gift.photo, 'thumb')}
                alt=""
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
              <div>
                <strong>{gift.title}</strong>
                <div className="item-store">{gift.store}</div>
              </div>
              <span className={gift.taken ? 'pill taken' : 'pill'}>{gift.pill}</span>
            </div>
          ))}
        </div>
      </section>
      </div>

      <section className="section">
        <h2>How it works</h2>
        <StepPlayer steps={experience.steps} />
      </section>

      <section className="section landing-faq" id="faq">
        <h2>Questions people ask</h2>
        {homeFaqs.map((faq) => (
          <article className="card" key={faq.q}>
            <h3>{faq.q}</h3>
            <p>{faq.a}</p>
          </article>
        ))}
      </section>

      <section className="section">
        <h2>Stores people already shop</h2>
        <p className="lede">
          Add items from these shops — or anywhere else with a product URL.
        </p>
        <div className="store-row">
          {featured.map((s) => (
            <span className="store-chip" key={s.id}>
              <span className="dot" style={{ background: s.hue }} />
              {s.name}
            </span>
          ))}
        </div>
      </section>

      {experience.id === 'india' ? <CuratedGifts /> : null}

      <section className="section">
        <h2>Start from an occasion</h2>
        <p className="lede">
          {experience.id === 'india' && banner
            ? 'Diwali is 8 Nov. The other lists work any time of year.'
            : 'These lists work any time of year.'}
        </p>
        <div className="idea-grid">
          {landings.map((page) => (
            <Link className="card idea-card" key={page.path} to={withTrailingSlash(page.path)}>
              {page.badge ? <span className="idea-badge">{page.badge}</span> : null}
              <strong>{page.nav}</strong>
              <span className="meta">{page.eyebrow}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="note">
          {experience.shopNote}
        </div>
      </section>

      {mine.length > 0 && (
        <section className="section">
          <h2>Your lists on this device</h2>
          <div className="lists">
            {mine.map((list) => (
              <Link className="card list-row" key={list.id} to={`/me/${list.id}`}>
                <div>
                  <strong>{list.recipient || 'Untitled wishlist'}</strong>
                  <p className="meta">
                    {list.occasion} · {list.items.length === 1 ? '1 item' : `${list.items.length} items`}
                  </p>
                </div>
                <span className="btn btn-ghost">Open</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <footer className="site">
        {experience.footer.includes('How to use GiftLink') ? (
          <>
            {experience.footer.split('How to use GiftLink')[0]}
            <Link to="/how-to">How to use GiftLink</Link>
            {experience.footer.split('How to use GiftLink')[1]}
          </>
        ) : (
          experience.footer
        )}
      </footer>
    </>
  )
}
