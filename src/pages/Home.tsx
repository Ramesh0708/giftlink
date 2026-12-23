import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { track } from '../lib/track'
import CuratedGifts from '../components/CuratedGifts'
import MyLists from '../components/MyLists'
import SampleWishlist from '../components/SampleWishlist'
import StepPlayer from '../components/StepPlayer'
import { HOME_EYEBROW, HOME_H1, homeFaqs } from '../data/home-seo.mjs'
import { landings, withTrailingSlash } from '../data/landings.mjs'
import { occasionBanner } from '../lib/occasions.mjs'
import { useSeason } from '../components/SeasonLayer'
import { displayPhoto } from '../lib/photos.mjs'
import { storeMeta } from '../data/stores'
import { useRegion } from '../lib/region-context'
import { loadAllLists } from '../lib/storage'

const FESTIVE_HERO = {
  christmas: {
    src: '/themes/christmas-hero-3d.jpg',
    alt: 'Santa holding a gold gift beside a glowing Christmas tree and wrapped presents',
    eyebrow: 'Merry Christmas',
    lede: 'Secret Santa week, warm lights, and a list friends can actually use.',
  },
  newyear: {
    src: '/themes/newyear-hero-3d.jpg',
    alt: 'Luxury wrapped gifts, gold ribbons, stars, and fireworks for New Year 2027',
    eyebrow: 'New Year 2027',
    lede: 'Fireworks, gold sparkles, and a fresh list for the year ahead.',
  },
} as const

export default function Home() {
  const { experience } = useRegion()
  const location = useLocation()
  const season = useSeason()
  const mine = useMemo(() => loadAllLists(), [location.key])

  if (!experience) return null

  const featured = experience.storeIds.map((id) => storeMeta(id))
  const banner = occasionBanner(experience.id)
  const festive = season === 'christmas' || season === 'newyear' ? FESTIVE_HERO[season] : null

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
      <section className={festive ? `hero hero-festive hero-festive-${season}` : 'hero'}>
        <div className="hero-copy">
          {season === 'newyear' ? <span className="hero-year-badge">2027</span> : null}
          <p className="eyebrow">{festive ? festive.eyebrow : HOME_EYEBROW}</p>
          <h1>{HOME_H1}</h1>
          <p className="hero-actions">
            <Link className="btn btn-primary hero-cta" to="/new?item=1" onClick={() => track('add_first')}>
              Add your first item
            </Link>
            <a className="btn btn-ghost" href="#try-a-wishlist">
              Try a sample wishlist
            </a>
          </p>
          <p className="meta hero-links">
            {season === 'christmas' ? (
              <Link to="/secret-santa-india/">Secret Santa list</Link>
            ) : season === 'newyear' ? (
              <Link to="/wedding-registry-india/">2027 wedding registry</Link>
            ) : (
              <>
                <Link to="/diwali-gift-list/">Diwali gift list</Link>
                {' · 8 Nov'}
              </>
            )}
            {experience.id === 'india' ? (
              <>
                {' · '}
                <a href="#curated-gift-ideas">Curated Gift Ideas</a>
              </>
            ) : null}
          </p>
          <p className="lede">{festive ? festive.lede : experience.lede}</p>
        </div>
        {festive ? (
          <img
            className="hero-festive-art"
            src={festive.src}
            alt={festive.alt}
            width={1280}
            height={720}
            decoding="async"
            fetchPriority="high"
          />
        ) : (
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
        )}
      </section>
      </div>

      {mine.length > 0 ? <MyLists lists={mine} /> : null}

      <SampleWishlist />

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
          {season === 'christmas'
            ? 'Secret Santa week is here. The other lists work any time of year.'
            : season === 'newyear'
              ? 'Start a 2027 wedding, birthday, baby shower, or housewarming list.'
              : experience.id === 'india' && banner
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
