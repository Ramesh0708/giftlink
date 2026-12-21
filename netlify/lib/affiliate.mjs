export const DEFAULT_AMAZON_ASSOCIATE_TAG = 'giftlink0e-21'

const ID_RE = /^[A-Za-z0-9_-]{2,80}$/

function envValue(name, env = process.env, netlify = globalThis.Netlify) {
  const fromNetlify = netlify?.env?.get?.(name)
  return String(fromNetlify ?? env?.[name] ?? '').trim()
}

function cleanId(raw) {
  const value = String(raw || '').trim()
  return ID_RE.test(value) ? value : ''
}

export function amazonAssociateTag(env = process.env, netlify = globalThis.Netlify) {
  const raw = envValue('AMAZON_ASSOCIATE_TAG', env, netlify)
  if (!raw || !/^[A-Za-z0-9-]{2,40}$/.test(raw)) return DEFAULT_AMAZON_ASSOCIATE_TAG
  return raw
}

export function affiliateConfig(env = process.env, netlify = globalThis.Netlify) {
  return {
    amazonTag: amazonAssociateTag(env, netlify),
    flipkartAffiliateId: cleanId(envValue('FLIPKART_AFFILIATE_ID', env, netlify)),
    cuelinksChannelId: cleanId(envValue('CUELINKS_CHANNEL_ID', env, netlify)),
    cuelinksPubId: cleanId(envValue('CUELINKS_PUB_ID', env, netlify)),
    earnkaroId: cleanId(envValue('EARNKARO_ID', env, netlify)),
    earnkaroWrapTemplate: envValue('EARNKARO_WRAP_TEMPLATE', env, netlify),
  }
}

function hostnameOf(rawUrl) {
  try {
    return new URL(rawUrl).hostname.toLowerCase()
  } catch {
    return ''
  }
}

function parseHttpUrl(rawUrl) {
  const value = String(rawUrl || '').trim()
  if (!value) return null
  try {
    return new URL(value)
  } catch {
    if (/^(?:www\.)?(?:amazon\.in|amzn\.in)\b/i.test(value)) {
      try {
        return new URL(`https://${value}`)
      } catch {
        return null
      }
    }
    return null
  }
}

export function isAmazonIndiaUrl(rawUrl) {
  const parsed = parseHttpUrl(rawUrl)
  const host = parsed ? parsed.hostname.toLowerCase() : hostnameOf(rawUrl)
  return host === 'amazon.in' || host.endsWith('.amazon.in') || host === 'amzn.in' || host.endsWith('.amzn.in')
}

export function isFlipkartUrl(rawUrl) {
  const host = hostnameOf(rawUrl)
  return (
    host === 'flipkart.com' ||
    host.endsWith('.flipkart.com') ||
    host === 'fkrt.it' ||
    host.endsWith('.fkrt.it') ||
    host === 'fkrt.cc' ||
    host.endsWith('.fkrt.cc')
  )
}

export function amazonAffiliateUrl(rawUrl, tag) {
  if (!tag) return rawUrl || ''
  const url = parseHttpUrl(rawUrl)
  if (!url) return rawUrl || ''
  if (!isAmazonIndiaUrl(url.toString())) return rawUrl || ''
  const tags = url.searchParams.getAll('tag')
  if (tags.length === 1 && tags[0] === tag) return url.toString()
  url.searchParams.delete('tag')
  url.searchParams.set('tag', tag)
  return url.toString()
}

export function flipkartAffiliateUrl(rawUrl, affiliateId) {
  if (!affiliateId) return rawUrl || ''
  try {
    const url = new URL(rawUrl)
    if (!isFlipkartUrl(url.toString())) return rawUrl
    url.searchParams.set('affid', affiliateId)
    return url.toString()
  } catch {
    return rawUrl || ''
  }
}

function alreadyWrapped(rawUrl) {
  const host = hostnameOf(rawUrl)
  return (
    host === 'linksredirect.com' ||
    host.endsWith('.linksredirect.com') ||
    host === 'cuelinks.com' ||
    host.endsWith('.cuelinks.com') ||
    host === 'earnkaro.com' ||
    host.endsWith('.earnkaro.com') ||
    host === 'ekaro.in' ||
    host.endsWith('.ekaro.in')
  )
}

export function wrapCueLinksUrl(rawUrl, { channelId = '', pubId = '' } = {}) {
  if ((!channelId && !pubId) || !rawUrl || alreadyWrapped(rawUrl)) return rawUrl || ''
  try {
    const target = new URL(rawUrl)
    if (target.protocol !== 'http:' && target.protocol !== 'https:') return rawUrl
    const wrap = new URL('https://linksredirect.com/')
    if (channelId) wrap.searchParams.set('cid', channelId)
    else wrap.searchParams.set('pub_id', pubId)
    wrap.searchParams.set('source', 'linkkit')
    wrap.searchParams.set('url', target.toString())
    return wrap.toString()
  } catch {
    return rawUrl || ''
  }
}

export function wrapEarnKaroUrl(rawUrl, earnkaroId, template = '') {
  if (!earnkaroId || !template || !rawUrl || alreadyWrapped(rawUrl)) return rawUrl || ''
  try {
    const target = new URL(rawUrl)
    if (target.protocol !== 'http:' && target.protocol !== 'https:') return rawUrl
    const filled = template
      .replaceAll('{id}', encodeURIComponent(earnkaroId))
      .replaceAll('{url}', encodeURIComponent(target.toString()))
    const wrap = new URL(filled)
    if (wrap.protocol !== 'http:' && wrap.protocol !== 'https:') return rawUrl
    return wrap.toString()
  } catch {
    return rawUrl || ''
  }
}

export function affiliateUrl(rawUrl, config = affiliateConfig()) {
  if (!rawUrl) return ''
  let next = amazonAffiliateUrl(rawUrl, config.amazonTag)
  next = flipkartAffiliateUrl(next, config.flipkartAffiliateId)
  if (config.cuelinksChannelId || config.cuelinksPubId) {
    return wrapCueLinksUrl(next, {
      channelId: config.cuelinksChannelId,
      pubId: config.cuelinksPubId,
    })
  }
  if (config.earnkaroId && config.earnkaroWrapTemplate) {
    return wrapEarnKaroUrl(next, config.earnkaroId, config.earnkaroWrapTemplate)
  }
  return next
}

export function tagAmazonLinks(list, tag) {
  if (!tag || !list?.items) return list
  return {
    ...list,
    items: list.items.map((item) => ({
      ...item,
      url: amazonAffiliateUrl(item.url, tag),
    })),
  }
}

export function tagAffiliateLinks(list, config = affiliateConfig()) {
  if (!list?.items) return list
  return {
    ...list,
    items: list.items.map((item) => ({
      ...item,
      url: item.url ? affiliateUrl(item.url, config) : item.url,
    })),
  }
}

export const AMAZON_ASSOCIATE_DISCLOSURE = 'As an Amazon Associate I earn from qualifying purchases.'

export function affiliateDisclosure(config = affiliateConfig()) {
  const extra = Boolean(
    config.flipkartAffiliateId ||
      config.cuelinksChannelId ||
      config.cuelinksPubId ||
      (config.earnkaroId && config.earnkaroWrapTemplate),
  )
  if (extra) {
    return `${AMAZON_ASSOCIATE_DISCLOSURE} Other shop links may also be affiliate links.`
  }
  return AMAZON_ASSOCIATE_DISCLOSURE
}
