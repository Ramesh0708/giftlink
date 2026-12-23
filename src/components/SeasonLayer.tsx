import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { resolveSeason, seasonCopy } from '../lib/season.mjs'

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useSeason() {
  const location = useLocation()
  return useMemo(
    () => resolveSeason({ search: location.search, now: new Date() }),
    [location.search],
  )
}

export default function SeasonLayer() {
  const season = useSeason()
  const copy = seasonCopy(season)
  const [motion, setMotion] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.season = season
    setMotion(!reducedMotion())
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setMotion(!media.matches)
    media.addEventListener('change', onChange)
    return () => {
      media.removeEventListener('change', onChange)
      delete document.documentElement.dataset.season
    }
  }, [season])

  return (
    <>
      {season !== 'default' && motion ? (
        <div className={`season-fx season-fx-${season}`} aria-hidden="true">
          {Array.from({ length: 14 }, (_, index) => (
            <span key={index} style={{ '--i': index } as CSSProperties} />
          ))}
        </div>
      ) : null}
      {copy ? (
        <aside className={`season-banner season-banner-${season}`}>
          <div>
            <p className="eyebrow">{copy.kicker}</p>
            <strong>{copy.title}</strong>
            <p>{copy.body}</p>
          </div>
          {copy.href.startsWith('/new') ? (
            <Link className="btn btn-primary btn-sm" to={copy.href}>
              {copy.cta}
            </Link>
          ) : (
            <Link className="btn btn-ghost btn-sm" to={copy.href}>
              {copy.cta}
            </Link>
          )}
        </aside>
      ) : null}
    </>
  )
}
