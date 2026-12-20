import {
  AMAZON_ASSOCIATE_DISCLOSURE,
  DEFAULT_AMAZON_ASSOCIATE_TAG,
  amazonAffiliateUrl,
  isAmazonIndiaUrl,
} from '../../netlify/lib/affiliate.mjs'

export const AMAZON_ASSOCIATE_TAG = DEFAULT_AMAZON_ASSOCIATE_TAG
export const AMAZON_LINK_REL = 'noopener noreferrer sponsored'
export { AMAZON_ASSOCIATE_DISCLOSURE, isAmazonIndiaUrl }

export function tagAmazonInUrl(url: string) {
  if (!url) return url
  return amazonAffiliateUrl(url, AMAZON_ASSOCIATE_TAG)
}

export function tagItemUrl<T extends { url: string }>(item: T): T {
  if (!item.url) return item
  const url = tagAmazonInUrl(item.url)
  return url === item.url ? item : { ...item, url }
}

export function tagListItems<T extends { items: { url: string }[] }>(list: T): T {
  return {
    ...list,
    items: list.items.map((item) => tagItemUrl(item)),
  }
}

export function outboundRel(url: string) {
  return isAmazonIndiaUrl(url) ? AMAZON_LINK_REL : 'noopener noreferrer'
}
