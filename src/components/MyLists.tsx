import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ownerEditUrl, publicShareUrl } from '../lib/share'
import type { StoredList } from '../types'

export default function MyLists({ lists }: { lists: StoredList[] }) {
  const [copied, setCopied] = useState('')
  if (!lists.length) return null
  const origin = window.location.origin

  return (
    <section className="section" id="my-lists">
      <h2>My lists</h2>
      <p className="lede">Jump back into a list you made on this phone or computer.</p>
      <div className="lists">
        {lists.map((list) => {
          const title = list.recipient.trim() || 'Untitled wishlist'
          const share = publicShareUrl(origin, list.id)
          const edit = ownerEditUrl(origin, list.id, list.ownerKey)
          return (
            <article className="card list-row my-list" key={list.id}>
              <div>
                <strong>{title}</strong>
                <p className="meta">
                  {list.occasion || 'Wishlist'} · {list.items.length === 1 ? '1 item' : `${list.items.length} items`}
                </p>
              </div>
              <div className="nav-actions">
                <Link className="btn btn-primary btn-sm" to={`/me/${list.id}`}>
                  Edit
                </Link>
                <a className="btn btn-ghost btn-sm" href={share}>
                  Share link
                </a>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    void navigator.clipboard
                      .writeText(edit)
                      .then(() => setCopied(list.id))
                      .catch(() => setCopied(''))
                  }}
                >
                  {copied === list.id ? 'Copied' : 'Copy edit link'}
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
