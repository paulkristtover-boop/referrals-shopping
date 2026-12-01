import { REAL_PEOPLE_FROM_NETWORK } from './realCatalog'
/** Expanded order catalog — real people + supplier */
export type Platform =
  'web'
  | 'instagram'
  | 'tiktok'
  | 'telegram'
  | 'whatsapp'
  | 'youtube'
  | 'facebook'
  | 'x'
  | 'threads'
  | 'linkedin'
  | 'snapchat'
  | 'app'
  | 'audiomack'
  | 'spotify'
  | 'discord'
  | 'reddit'
export type ServiceKind =
  'referral_signup'
  | 'follow'
  | 'like'
  | 'view'
  | 'join'
  | 'install'
  | 'comment'
  | 'share'
  | 'save'
  | 'subscribe'
  | 'repost'
  | 'story'
  | 'review'
  | 'vote'
  | 'download'
  | 'watch'
export type DeliveryClass = 'real' | 'supplier'
export type OrderCategory =
  'traffic'
  | 'engagement'
  | 'community'
  | 'installs'
  | 'content'
  | 'votes'
export const PLATFORM_LABEL: Record<Platform, string> = {
  web: 'Website / link',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  telegram: 'Telegram',
  whatsapp: 'WhatsApp',
  youtube: 'YouTube',
  facebook: 'Facebook',
  x: 'X',
  threads: 'Threads',
  linkedin: 'LinkedIn',
  snapchat: 'Snapchat',
  app: 'Mobile app',
  audiomack: 'Audiomack',
  spotify: 'Spotify',
  discord: 'Discord',
  reddit: 'Reddit'
}
export const PLATFORM_LIST: Platform[] = [
  'web', 'instagram', 'tiktok', 'telegram', 'whatsapp', 'youtube', 'facebook', 'x', 'threads', 'linkedin', 'snapchat', 'app', 'audiomack', 'spotify', 'discord', 'reddit'
]
export const SERVICE_LABEL: Record<ServiceKind, string> = {
  referral_signup: 'Link signups',
  follow: 'Follows',
  like: 'Likes',
  view: 'Views',
  join: 'Joins',
  install: 'Installs',
  comment: 'Comments',
  share: 'Shares',
  save: 'Saves',
  subscribe: 'Subscribes',
  repost: 'Reposts',
  story: 'Story views',
  review: 'Reviews',
  vote: 'Votes',
  download: 'Downloads',
  watch: 'Watch time'
}
export const DELIVERY_LABEL: Record<DeliveryClass, string> = {
  real: 'Real people',
  supplier: 'Supplier / non-real',
}
export const ORDER_CATEGORY_LABEL: Record<OrderCategory, string> = {
  traffic: 'Traffic / signups',
  engagement: 'Engagement',
  community: 'Community',
  installs: 'App installs',
  content: 'Content boost',
  votes: 'Votes / contests'
}
export type CatalogPack = {
  name: string
  platform: Platform
  service_kind: ServiceKind
  order_category: OrderCategory
  quantity: number
  priceNgn: number
  unit: string
  category: 'regular'
  delivery: DeliveryClass
  blurb: string
  growthQuery?: string
}

export const REAL_PEOPLE_CATALOG: CatalogPack[] = REAL_PEOPLE_FROM_NETWORK as CatalogPack[]


export const SUPPLIER_CATALOG: CatalogPack[] = [
  { name: 'Supplier · Instagram Follows', platform: 'instagram', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'instagram follow' },
  { name: 'Supplier · Instagram Likes', platform: 'instagram', service_kind: 'like', order_category: 'engagement', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'instagram like' },
  { name: 'Supplier · Instagram Views', platform: 'instagram', service_kind: 'view', order_category: 'content', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'instagram view' },
  { name: 'Supplier · TikTok Follows', platform: 'tiktok', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'tiktok follow' },
  { name: 'Supplier · TikTok Likes', platform: 'tiktok', service_kind: 'like', order_category: 'engagement', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'tiktok like' },
  { name: 'Supplier · TikTok Views', platform: 'tiktok', service_kind: 'view', order_category: 'content', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'tiktok view' },
  { name: 'Supplier · YouTube Subscribes', platform: 'youtube', service_kind: 'subscribe', order_category: 'engagement', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'youtube subscriber' },
  { name: 'Supplier · YouTube Views', platform: 'youtube', service_kind: 'view', order_category: 'content', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'youtube view' },
  { name: 'Supplier · Telegram Joins', platform: 'telegram', service_kind: 'join', order_category: 'community', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'telegram' },
  { name: 'Supplier · Facebook Follows', platform: 'facebook', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'facebook' },
  { name: 'Supplier · X Follows', platform: 'x', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'twitter follow' },
  { name: 'Supplier · Snapchat Follows', platform: 'snapchat', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'snapchat' },
  { name: 'Supplier · Threads Follows', platform: 'threads', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'threads' },
  { name: 'Supplier · LinkedIn Follows', platform: 'linkedin', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'linkedin' },
  { name: 'Supplier · Spotify Views', platform: 'spotify', service_kind: 'view', order_category: 'content', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'spotify' },
  { name: 'Supplier · Audiomack Views', platform: 'audiomack', service_kind: 'view', order_category: 'content', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'audiomack' },
  { name: 'Supplier · Discord Joins', platform: 'discord', service_kind: 'join', order_category: 'community', quantity: 100, priceNgn: 0, unit: 'units', category: 'regular', delivery: 'supplier', blurb: 'Live network rate + platform fee', growthQuery: 'discord' },
]

export function packsFor(
  delivery: DeliveryClass | 'all',
  platform: Platform | 'all',
  orderCategory: OrderCategory | 'all' = 'all',
  serviceKind: ServiceKind | 'all' = 'all'
) {
  let base =
    delivery === 'real'
      ? REAL_PEOPLE_CATALOG
      : delivery === 'supplier'
        ? SUPPLIER_CATALOG
        : [...REAL_PEOPLE_CATALOG, ...SUPPLIER_CATALOG]
  if (platform !== 'all') base = base.filter((p) => p.platform === platform)
  if (orderCategory !== 'all') base = base.filter((p) => p.order_category === orderCategory)
  if (serviceKind !== 'all') base = base.filter((p) => p.service_kind === serviceKind)
  return base
}

export const CATALOG_COMPARE = {
  real: 'People on this app do the job and upload proof. You pay ₦; they earn ₦.',
  supplier: 'Partner delivery network. Faster list, live price on Growth. Not the same as Earn users.',
}

export const HOW_IT_WORKS = [
  { step: '1', title: 'Choose class', body: 'Real people (this app) or Supplier / non-real .' },
  { step: '2', title: 'Pick what you need', body: 'Category → platform → action → package size.' },
  { step: '3', title: 'Pay in ₦', body: 'Card / bank / USSD (or wallet for supplier).' },
  { step: '4', title: 'Delivery', body: 'Real: Earn users + proof. Supplier: network status / proofs.' },
]
