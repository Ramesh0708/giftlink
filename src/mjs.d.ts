type LandingPoint = { h: string; p: string }
type LandingFaq = { q: string; a: string }

type LandingPage = {
  path: string
  nav: string
  badge: string
  startKey: string
  title: string
  description: string
  eyebrow: string
  h1: string
  lede: string
  points: LandingPoint[]
  faqs?: LandingFaq[]
}

declare module '*.mjs' {
  export const HOME_TITLE: string
  export const HOME_DESCRIPTION: string
  export const HOME_EYEBROW: string
  export const HOME_H1: string
  export const HOME_LEDE: string
  export const homeFaqs: LandingFaq[]
  export const landings: LandingPage[]
  export function withTrailingSlash(path: string): string
  export function startWishlistPath(key?: string): string
  export function templateForOccasion(key?: string | null): {
    key: string
    occasion: string
    message: string
  } | null
  export function diwaliQuickAdds(makeId?: (index: number) => string): {
    id: string
    title: string
    url: string
    image: string
    price: number
    currency: 'INR'
    store: 'amazon'
    notes: string
    priority: 'love' | 'want' | 'nice'
    reservedBy: null
  }[]
  export function diwaliSampleItems(makeId?: (index: number) => string): {
    id: string
    title: string
    url: string
    image: string
    price: number
    currency: 'INR'
    store: 'amazon'
    notes: string
    priority: 'love' | 'want' | 'nice'
    reservedBy: null
  }[]
  export function occasionBanner(
    region: string,
    now?: Date,
  ): { lead: string; body: string; cta: string } | null
  export function themeForOccasion(occasion: string): string
  export function confettiKind(occasion: string): 'marigold' | 'hearts' | 'stars'
  export function shouldSealEnvelope(input: {
    seen?: boolean
    reducedMotion?: boolean
    userAgent?: string
    webdriver?: boolean
  }): boolean
  export function envelopeKey(id: string): string
  export function stepToss(pose: {
    x: number
    y: number
    r: number
    vx: number
    vy: number
    vr: number
  }): {
    pose: { x: number; y: number; r: number; vx: number; vy: number; vr: number }
    settled: boolean
  }
  export function displayPhoto(url: string, kind: 'thumb' | 'card'): string
  export function needsShareNudge(
    list: { published?: boolean; publishedAt?: string | null; updatedAt?: string; opens?: number },
    now?: number,
  ): boolean
  export function needsPublishBanner(
    list: { published?: boolean; items?: unknown[] } | null | undefined,
    pendingShare?: boolean,
  ): boolean
  export const DEFAULT_AMAZON_ASSOCIATE_TAG: string
  export function amazonAffiliateUrl(rawUrl: string, tag: string): string
  export function displayProductUrl(rawUrl: string): string
  export function isAmazonIndiaUrl(rawUrl: string): boolean
  export const AMAZON_PRICE_CTA: string
  export const AMAZON_LINK_REL: string
  export function amazonProductUrl(asin: string): string
  export const curatedGiftLists: {
    id: string
    sample: string
    title: string
    badge: string
    occasion: string
    message: string
    lede: string
    occasions: string[]
    gifts: {
      title: string
      asin: string
      url: string
      why: string
      rating: number
      image: string
    }[]
  }[]
  export function curatedListForSample(sample?: string | null): {
    id: string
    sample: string
    title: string
    badge: string
    occasion: string
    message: string
    lede: string
    occasions: string[]
    gifts: {
      title: string
      asin: string
      url: string
      why: string
      rating: number
      image: string
    }[]
  } | null
  export function curatedListForOccasion(occasion?: string | null): {
    id: string
    sample: string
    title: string
    gifts: { title: string; asin: string; url: string; why: string; rating: number; image: string }[]
  } | null
  export function curatedSampleItems(
    sample: string,
    makeId?: (index: number) => string,
  ): {
    id: string
    title: string
    url: string
    image: string
    price: null
    currency: 'INR'
    store: 'amazon'
    notes: string
    priority: 'love' | 'want' | 'nice'
    reservedBy: null
  }[]
  export function curatedQuickAdds(
    occasion: string,
    makeId?: (index: number) => string,
  ): {
    id: string
    title: string
    url: string
    image: string
    price: null
    currency: 'INR'
    store: 'amazon'
    notes: string
    priority: 'love' | 'want' | 'nice'
    reservedBy: null
  }[]
  export function parseSeasonOverride(value?: string | null): string
  export function seasonForDate(now?: Date, timeZone?: string): 'christmas' | 'newyear' | 'default'
  export function resolveSeason(input?: {
    now?: Date
    search?: string
    timeZone?: string
  }): 'christmas' | 'newyear' | 'default'
  export function seasonCopy(season: string): {
    kicker: string
    title: string
    body: string
    cta: string
    href: string
  } | null
  export const BUDGET_FILTERS: { id: string; label: string }[]
  export const SORT_OPTIONS: { id: string; label: string }[]
  export function visibleItems<T>(
    items: T[],
    opts?: { filter?: string; sort?: string },
  ): T[]
  export function moveItem<T extends { id: string }>(
    items: T[],
    id: string,
    direction: 'up' | 'down' | string,
  ): T[]
  export function reorderItems<T extends { id: string }>(items: T[], fromId: string, toId: string): T[]
  export function countdownLabel(eventDate?: string | null, now?: Date, timeZone?: string): string
  export function groupGiftNote(item: { groupGift?: boolean; groupNote?: string }): string
  export const GIFT_BUDGETS: { id: string; label: string }[]
  export const GIFT_OCCASIONS: { id: string; label: string }[]
  export function ideasFor(opts?: { occasion?: string; budget?: string }): {
    id: string
    title: string
    asin: string
    url: string
    why: string
    occasion: string
    budget: string
    store: 'amazon'
    image: string
  }[]
  export function sampleItemImage(id: string): string
  export function ideaToItem(
    gift: { title: string; url: string; why: string; occasion: string; image?: string; budget?: string },
    id: string,
  ): {
    id: string
    title: string
    url: string
    image: string
    price: null
    currency: 'INR'
    store: 'amazon'
    notes: string
    priority: 'want'
    reservedBy: null
    mostWanted: boolean
    budget: string
    groupGift: boolean
    groupNote: string
  }
  export function demoSampleItems(makeId?: (index: number) => string): {
    id: string
    title: string
    url: string
    image: string
    price: null
    currency: 'INR'
    store: 'amazon'
    notes: string
    priority: 'want'
    reservedBy: null
    mostWanted: boolean
    budget: string
    groupGift: boolean
    groupNote: string
  }[]
  export const DEMO_TEMPLATE: {
    sample: string
    occasion: string
    recipient: string
    message: string
  }
}
