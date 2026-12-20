import { Link, Navigate, useLocation } from 'react-router-dom'
import { landings, withTrailingSlash } from '../data/landings.mjs'
import { startWishlistPath } from '../data/occasion-templates.mjs'
import { track } from '../lib/track'

export default function Landing() {
  const { pathname } = useLocation()
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const page = landings.find((item) => item.path === path)
  if (!page) return <Navigate to="/" replace />

  return (
    <article className="landing">
      <p className="eyebrow">{page.eyebrow}</p>
      <h1>{page.h1}</h1>
      <p className="lede">{page.lede}</p>
      <p className="hero-actions">
        {page.path === '/diwali-gift-list' ? (
          <>
            <Link
              className="btn btn-primary hero-cta"
              to={startWishlistPath(page.startKey)}
              onClick={() => track('add_first')}
            >
              Start this wishlist
            </Link>
            <Link className="btn btn-ghost" to="/new?sample=diwali" onClick={() => track('sample')}>
              Start with a sample Diwali list
            </Link>
          </>
        ) : (
          <>
            <Link
              className="btn btn-primary hero-cta"
              to={startWishlistPath(page.startKey)}
              onClick={() => track('add_first')}
            >
              Start this wishlist
            </Link>
            <Link className="btn btn-ghost" to="/how-to">
              How to use
            </Link>
          </>
        )}
      </p>
      <div className="landing-points">
        {page.points.map((point) => (
          <section className="card" key={point.h}>
            <h2>{point.h}</h2>
            <p>{point.p}</p>
          </section>
        ))}
      </div>
      {page.faqs?.length ? (
        <section className="landing-faq">
          <h2>Questions people ask</h2>
          {page.faqs.map((faq) => (
            <article className="card" key={faq.q}>
              <h3>{faq.q}</h3>
              <p>{faq.a}</p>
            </article>
          ))}
        </section>
      ) : null}
      <aside className="cta-band">
        <h2>Create your own free wishlist</h2>
        <p>Add a gift from Amazon, Flipkart, or any other shop. The list goes live, then you share it on WhatsApp.</p>
        <Link className="btn" to={startWishlistPath(page.startKey)}>
          Start this wishlist
        </Link>
      </aside>
      <p className="meta">
        <Link to="/">Back home</Link>
        {' · '}
        {landings
          .filter((item) => item.path !== page.path)
          .map((item, index) => (
            <span key={item.path}>
              {index > 0 ? ' · ' : null}
              <Link to={withTrailingSlash(item.path)}>{item.nav}</Link>
            </span>
          ))}
      </p>
    </article>
  )
}
