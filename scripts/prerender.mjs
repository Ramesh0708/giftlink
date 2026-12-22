import fs from 'node:fs'
import path from 'node:path'
import {
  AMAZON_LINK_REL,
  AMAZON_PRICE_CTA,
  curatedGiftLists,
} from '../src/data/curated-gifts.mjs'
import {
  HOME_DESCRIPTION,
  HOME_EYEBROW,
  HOME_H1,
  HOME_LEDE,
  HOME_TITLE,
  homeFaqs,
} from '../src/data/home-seo.mjs'
import { landings, withTrailingSlash } from '../src/data/landings.mjs'
import { startWishlistPath } from '../src/data/occasion-templates.mjs'
import { sitemapXml } from '../src/data/sitemap.mjs'

const origin = (process.env.URL || 'https://wiishlist.netlify.app').replace(/\/$/, '')
const dist = path.resolve('dist')
let template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

function inlineCss(html) {
  const match = html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/)
  if (!match) throw new Error('Built HTML is missing the stylesheet')
  const css = fs.readFileSync(path.join(dist, match[1].replace(/^\//, '')), 'utf8')
  return html.replace(match[0], `<style>${css}</style>`)
}

function chunkMeta(html) {
  const assets = fs.readdirSync(path.join(dist, 'assets'))
  const fileFor = (prefix) => {
    const file = assets.find((name) => name.startsWith(prefix) && name.endsWith('.js'))
    if (!file) throw new Error(`Built HTML is missing the ${prefix} chunk`)
    return `/assets/${file}`
  }
  const content = [
    `home=${fileFor('Home-')}`,
    `view=${fileFor('View-')}`,
    `howto=${fileFor('HowTo-')}`,
    `landing=${fileFor('Landing-')}`,
  ].join(',')
  const tag = `<meta name="giftlink-chunks" content="${content}" />`
  if (!html.includes('name="giftlink-chunks"')) {
    throw new Error('Built HTML is missing the chunk preload tag')
  }
  return html.replace(/<meta name="giftlink-chunks" content="[^"]*"\s*\/?>/, tag)
}

template = chunkMeta(inlineCss(template))
if (!template.includes('content="R_MrDCaUuDRcZ3Tv2mJDmOh0th9WZMI8sY4bZ2XHJPc"')) {
  throw new Error('Built HTML is missing the Google site verification tag')
}
if (!template.includes('G-EP4MKTGEZ4') || !template.includes('googletagmanager.com/gtag/js')) {
  throw new Error('Built HTML is missing Google Analytics')
}

function homeJsonLd(origin) {
  const url = `${origin}/`
  const graph = [
    {
      '@type': 'WebSite',
      name: 'GiftLink',
      url,
      description: HOME_DESCRIPTION,
    },
    {
      '@type': 'WebPage',
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
      url,
      isPartOf: { '@type': 'WebSite', name: 'GiftLink', url },
    },
    {
      '@type': 'FAQPage',
      mainEntity: homeFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
  ]
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`
}

const home = {
  path: '/',
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  jsonLd: homeJsonLd(origin),
  body: `<main>
  <p>${escapeHtml(HOME_EYEBROW)}</p>
  <h1>${escapeHtml(HOME_H1)}</h1>
  <p><a href="/new?item=1">Add your first item</a> <a href="/new?sample=diwali">Start with a sample Diwali list</a></p>
  <p><a href="/diwali-gift-list/">Diwali gift list</a> · <a href="/wedding-registry-india/">Wedding registry</a> · <a href="/birthday-wishlist/">Birthday wishlist</a> · <a href="#curated-gift-ideas">Curated Gift Ideas</a></p>
  <p>${escapeHtml(HOME_LEDE)}</p>
  <h2 id="curated-gift-ideas">Curated Gift Ideas</h2>
  <p>Three Amazon.in gift lists for Secret Santa, housewarmings, and desks. Open a product to check the live price, or start a wishlist from the list.</p>
  ${curatedGiftLists
    .map((list) => {
      const products = list.gifts
        .map(
          (gift) =>
            `<article class="curated-product"><p class="item-store">Amazon.in</p><strong>${escapeHtml(gift.title)}</strong><p>${escapeHtml(gift.why)}</p><a href="${escapeHtml(gift.url)}" target="_blank" rel="${AMAZON_LINK_REL}">${escapeHtml(AMAZON_PRICE_CTA)}</a></article>`,
        )
        .join('\n    ')
      return `<article class="card curated-list"><h3>${escapeHtml(list.title)}</h3><p>${escapeHtml(list.lede)}</p><p><a href="/new?sample=${escapeHtml(list.sample)}">Use this list</a></p>${products}</article>`
    })
    .join('\n  ')}
  <h2>Start from an occasion</h2>
  <p>Diwali is 8 Nov. The other lists work any time of year.</p>
  <div class="idea-grid">
    ${landings
      .map((page) => {
        const badge = page.badge ? `<span class="idea-badge">${escapeHtml(page.badge)}</span>` : ''
        return `<a class="card idea-card" href="${withTrailingSlash(page.path)}">${badge}<strong>${escapeHtml(page.nav)}</strong><span class="meta">${escapeHtml(page.eyebrow)}</span></a>`
      })
      .join('\n    ')}
  </div>
  <h2>How it works</h2>
  <ol>
    <li>Paste a product link from Amazon, Flipkart, or any shop.</li>
    <li>Share on WhatsApp. The list is live as soon as the first gift is saved.</li>
    <li>A friend taps “I’ll get this” so two people don’t buy the same thing. You won’t see who claimed it.</li>
  </ol>
  <h2>Questions people ask</h2>
  ${homeFaqs
    .map((faq) => `<h3>${escapeHtml(faq.q)}</h3>\n  <p>${escapeHtml(faq.a)}</p>`)
    .join('\n  ')}
  <footer class="site">
    <nav class="occasion-links" aria-label="Occasion lists">
      ${landings.map((page) => `<a href="${withTrailingSlash(page.path)}">${escapeHtml(page.nav)}</a>`).join('\n      ')}
    </nav>
  </footer>
</main>`,
}

const howto = {
  path: '/how-to',
  title: 'How to use GiftLink',
  description:
    'Create a wishlist, paste product links, and share it on WhatsApp. Friends claim a gift so nobody doubles up.',
  body: `<main>
  <p>Simple walkthrough</p>
  <h1>How to use GiftLink</h1>
  <p>You make a list of gifts you want. Friends open one link, pick something, and buy it. Nobody has to guess — and two people won’t buy the same thing.</p>
  <h2>1. Create your list</h2>
  <p>Tap Create wishlist. Type your name and the occasion. Save the private edit link if you want to change the list from another phone.</p>
  <h2>2. Add gifts</h2>
  <p>Copy a product link from Amazon, Flipkart, or any shop. Paste it, then save. If the shop won’t share the name or price, fill those in yourself.</p>
  <h2>3. Share on WhatsApp</h2>
  <p>The list goes live when you add a gift. Tap Share on WhatsApp. Don’t send the private edit link — that’s only for you.</p>
  <h2>4. What friends do</h2>
  <p>They type their name, tap I’ll get this, then buy from the product link. Other people only see that the gift is claimed.</p>
  <p><a href="/new">Create my wishlist</a> <a href="/">Back home</a></p>
  <footer class="site">
    <nav class="occasion-links" aria-label="Occasion lists">
      ${landings.map((page) => `<a href="${withTrailingSlash(page.path)}">${escapeHtml(page.nav)}</a>`).join('\n      ')}
    </nav>
  </footer>
</main>`,
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function landingBody(page) {
  return `<main>
  <p>${escapeHtml(page.eyebrow)}</p>
  <h1>${escapeHtml(page.h1)}</h1>
  <p>${escapeHtml(page.lede)}</p>
  <p>${
    page.path === '/diwali-gift-list'
      ? `<a href="${startWishlistPath(page.startKey)}">Start this wishlist</a> <a href="/new?sample=diwali">Start with a sample Diwali list</a>`
      : `<a href="${startWishlistPath(page.startKey)}">Start this wishlist</a>`
  }</p>
  ${page.points
    .map((point) => `<h2>${escapeHtml(point.h)}</h2>\n  <p>${escapeHtml(point.p)}</p>`)
    .join('\n  ')}
  ${(page.faqs || [])
    .map((faq) => `<h2>${escapeHtml(faq.q)}</h2>\n  <p>${escapeHtml(faq.a)}</p>`)
    .join('\n  ')}
  <p><a href="${startWishlistPath(page.startKey)}">Create your own free wishlist</a> <a href="/">GiftLink home</a></p>
  <footer class="site">
    <nav class="occasion-links" aria-label="Occasion lists">
      ${landings.map((item) => `<a href="${withTrailingSlash(item.path)}">${escapeHtml(item.nav)}</a>`).join('\n      ')}
    </nav>
  </footer>
</main>`
}

function landingJsonLd(page, origin) {
  const url = `${origin}${withTrailingSlash(page.path)}`
  const graph = [
    {
      '@type': 'WebPage',
      name: page.title,
      description: page.description,
      url,
      isPartOf: { '@type': 'WebSite', name: 'GiftLink', url: `${origin}/` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'GiftLink', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: page.nav, item: url },
      ],
    },
  ]
  if (page.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    })
  }
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`
}

function replaceTag(html, pattern, next, label) {
  const fresh = new RegExp(pattern.source, pattern.flags)
  if (!fresh.test(html)) throw new Error(`Built HTML is missing ${label}`)
  return html.replace(pattern, next)
}

function page(source, spec) {
  const url = `${origin}${spec.path === '/' ? '/' : withTrailingSlash(spec.path)}`
  let html = source.replaceAll('https://wiishlist.netlify.app', origin)
  html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${spec.title}</title>`, 'title')
  html = replaceTag(
    html,
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${spec.description}" />`,
    'description',
  )
  html = replaceTag(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${url}" />`,
    'canonical',
  )
  html = replaceTag(
    html,
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${url}" />`,
    'og:url',
  )
  html = replaceTag(
    html,
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${spec.title}" />`,
    'og:title',
  )
  html = replaceTag(
    html,
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${spec.description}" />`,
    'og:description',
  )
  html = replaceTag(
    html,
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${spec.title}" />`,
    'twitter:title',
  )
  html = replaceTag(
    html,
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${spec.description}" />`,
    'twitter:description',
  )
  if (!html.includes(`property="og:image" content="${origin}/og.jpg"`)) {
    throw new Error('Built HTML is missing an absolute og:image')
  }
  if (spec.jsonLd) html = html.replace('</head>', `${spec.jsonLd}\n  </head>`)
  html = html.replace('<div id="root"></div>', `<div id="root">${spec.body}</div>`)
  if (!html.includes('<h1>')) throw new Error(`Prerender for ${spec.path} produced empty content`)
  return html
}

const homeHtml = page(template, home)
if (!homeHtml.includes('href="/new?item=1"') || !homeHtml.includes('href="/new?sample=diwali"')) {
  throw new Error('Prerendered home is missing the first-item calls to action')
}
if (!homeHtml.includes('Curated Gift Ideas') || !homeHtml.includes('tag=giftlink0e-21') || !homeHtml.includes('Check price on Amazon')) {
  throw new Error('Prerendered home is missing the curated Amazon.in gift lists')
}
if (
  homeHtml.includes('As an Amazon Associate I earn from qualifying purchases.') ||
  homeHtml.includes('Other shop links may also be affiliate links.')
) {
  throw new Error('Prerendered home still shows affiliate disclosure text')
}
{
  const curatedHtml = homeHtml.slice(
    homeHtml.indexOf('Curated Gift Ideas'),
    homeHtml.indexOf('Start from an occasion'),
  )
  if (/₹\s*(675|312|880|510|339|352|499|489|430|999|795|1,?699)\b/.test(curatedHtml)) {
    throw new Error('Prerendered curated gifts must not show static INR prices')
  }
}
const homeDiwaliLinks = homeHtml.match(/href="\/diwali-gift-list\/"/g) || []
if (homeDiwaliLinks.length < 3) {
  throw new Error('Prerendered home needs Diwali links in the hero, occasion grid, and footer')
}
if (!homeHtml.includes('name="google-site-verification"')) {
  throw new Error('Prerendered home is missing the Google site verification tag')
}
if (!homeHtml.includes('G-EP4MKTGEZ4')) {
  throw new Error('Prerendered home is missing Google Analytics')
}
if (!homeHtml.includes(`<title>${HOME_TITLE}</title>`)) {
  throw new Error('Prerendered home is missing the shareable-wishlist title')
}
if (!homeHtml.includes(HOME_DESCRIPTION) || !homeHtml.includes(HOME_LEDE)) {
  throw new Error('Prerendered home is missing the shareable-wishlist description or hero copy')
}
if (
  !homeHtml.includes('Questions people ask') ||
  !homeHtml.includes('FAQPage') ||
  !homeHtml.includes('How do I create a shareable wishlist with links from Amazon India and other stores?') ||
  !homeHtml.includes('How does sharing a wishlist link work without exposing my private details?')
) {
  throw new Error('Prerendered home is missing the FAQ section or FAQPage structured data')
}
if (!homeHtml.includes('rel="noopener noreferrer sponsored"')) {
  throw new Error('Prerendered home is missing sponsored Amazon link attributes')
}
fs.writeFileSync(path.join(dist, 'index.html'), homeHtml)
fs.mkdirSync(path.join(dist, 'how-to'), { recursive: true })
const howtoHtml = page(template, howto)
if (!howtoHtml.includes('href="/diwali-gift-list/"')) {
  throw new Error('Prerendered how-to page is missing the Diwali gift list link')
}
fs.writeFileSync(path.join(dist, 'how-to', 'index.html'), howtoHtml)

for (const landing of landings) {
  const dir = path.join(dist, landing.path.replace(/^\//, ''))
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    page(template, {
      path: landing.path,
      title: landing.title,
      description: landing.description,
      body: landingBody(landing),
      jsonLd: landingJsonLd(landing, origin),
    }),
  )
}

const sample = landings[0]
if (sample) {
  const sampleHtml = fs.readFileSync(
    path.join(dist, sample.path.replace(/^\//, ''), 'index.html'),
    'utf8',
  )
  if (!sampleHtml.includes('googletagmanager.com/gtag/js?id=G-EP4MKTGEZ4')) {
    throw new Error('Prerendered landing page is missing Google Analytics')
  }
  if (!sampleHtml.includes('href="/diwali-gift-list/"')) {
    throw new Error('Prerendered landing page is missing the Diwali gift list link')
  }
  if (!sampleHtml.includes('application/ld+json') || !sampleHtml.includes('Start this wishlist')) {
    throw new Error('Prerendered landing page is missing structured data or the start CTA')
  }
}

const amazonLanding = path.join(dist, 'share-amazon-wishlist', 'index.html')
if (fs.existsSync(amazonLanding)) {
  const amazonHtml = fs.readFileSync(amazonLanding, 'utf8')
  if (
    amazonHtml.includes('GiftLink Associates tag') ||
    amazonHtml.includes('As an Amazon Associate I earn from qualifying purchases.')
  ) {
    throw new Error('Prerendered Amazon landing page still shows affiliate tag copy')
  }
}

const sitemap = sitemapXml(origin)
if (!sitemap.includes(`${origin}/diwali-gift-list/</loc>`) || !sitemap.includes('<lastmod>')) {
  throw new Error('Sitemap is missing the Diwali URL or lastmod')
}
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
const robots = `User-agent: *
Allow: /api/og/
Disallow: /api/
Disallow: /me/

Sitemap: ${origin}/sitemap.xml
`
if (!robots.includes(`Sitemap: ${origin}/sitemap.xml`)) {
  throw new Error('robots.txt is missing the sitemap line')
}
fs.writeFileSync(path.join(dist, 'robots.txt'), robots)
