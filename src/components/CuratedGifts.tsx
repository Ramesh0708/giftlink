import { Link } from 'react-router-dom'
import {
  AMAZON_LINK_REL,
  AMAZON_PRICE_CTA,
  curatedGiftLists,
} from '../data/curated-gifts.mjs'

export default function CuratedGifts({
  heading = 'Curated Gift Ideas',
}: {
  heading?: string
}) {
  return (
    <section className="section curated-gifts" id="curated-gift-ideas">
      <h2>{heading}</h2>
      <p className="lede">
        Three Amazon.in gift lists for Secret Santa, housewarmings, and desks. Open a product to
        check the live price, or start a wishlist from the list.
      </p>
      <div className="curated-lists">
        {curatedGiftLists.map((list) => (
          <article className="card curated-list" key={list.id}>
            <header className="curated-list-head">
              {list.badge ? <span className="idea-badge">{list.badge}</span> : null}
              <h3>{list.title}</h3>
              <p className="meta">{list.lede}</p>
              <Link className="btn btn-ghost btn-sm" to={`/new?sample=${list.sample}`}>
                Use this list
              </Link>
            </header>
            <div className="curated-products">
              {list.gifts.map((gift) => (
                <article className="curated-product" key={gift.asin}>
                  <img
                    className="curated-photo"
                    src={gift.image}
                    alt={gift.title}
                    width={320}
                    height={240}
                    loading="lazy"
                    decoding="async"
                  />
                  <p className="item-store">Amazon.in</p>
                  <strong>{gift.title}</strong>
                  <p className="meta">{gift.why}</p>
                  {gift.rating ? <p className="meta">{gift.rating}★</p> : null}
                  <a
                    className="buy-link"
                    href={gift.url}
                    target="_blank"
                    rel={AMAZON_LINK_REL}
                  >
                    {AMAZON_PRICE_CTA}
                  </a>
                </article>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
