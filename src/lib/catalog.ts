/** Same UI classifies delivery: real people vs supplier / non-real */

export type Platform =
  | 'web'
  | 'instagram'
  | 'tiktok'
  | 'telegram'
  | 'whatsapp'
  | 'youtube'
  | 'facebook'
  | 'x'
  | 'app'

export type ServiceKind =
  | 'referral_signup'
  | 'follow'
  | 'like'
  | 'view'
  | 'join'
  | 'install'
  | 'comment'

export type DeliveryClass = 'real' | 'supplier'

export const PLATFORM_LABEL: Record<Platform, string> = {
  web: 'Website / link',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  telegram: 'Telegram',
  whatsapp: 'WhatsApp',
  youtube: 'YouTube',
  facebook: 'Facebook',
  x: 'X',
  app: 'Mobile app',
}

export const SERVICE_LABEL: Record<ServiceKind, string> = {
  referral_signup: 'Link signups',
  follow: 'Follows',
  like: 'Likes',
  view: 'Views',
  join: 'Joins',
  install: 'Installs',
  comment: 'Comments',
}

export const DELIVERY_LABEL: Record<DeliveryClass, string> = {
  real: 'Real people',
  supplier: 'Supplier / non-real',
}

export type CatalogPack = {
  name: string
  platform: Platform
  service_kind: ServiceKind
  quantity: number
  priceNgn: number
  unit: string
  category: 'regular'
  delivery: DeliveryClass
  blurb: string
  /** Supplier rows deep-link into Growth search */
  growthQuery?: string
}

/** Real people — Earn network only (no deposit product) */
export const REAL_PEOPLE_CATALOG: CatalogPack[] = [
  { name: 'Link signup 20', platform: 'web', service_kind: 'referral_signup', quantity: 20, priceNgn: 1500, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people register via your link · proof on Earn' },
  { name: 'Link signup 50', platform: 'web', service_kind: 'referral_signup', quantity: 50, priceNgn: 3500, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people register via your link · proof on Earn' },
  { name: 'Link signup 100', platform: 'web', service_kind: 'referral_signup', quantity: 100, priceNgn: 6500, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people register via your link · proof on Earn' },
  { name: 'IG follow 25', platform: 'instagram', service_kind: 'follow', quantity: 25, priceNgn: 3500, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people follow · screenshot proof' },
  { name: 'IG follow 50', platform: 'instagram', service_kind: 'follow', quantity: 50, priceNgn: 6500, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people follow · screenshot proof' },
  { name: 'IG like 50', platform: 'instagram', service_kind: 'like', quantity: 50, priceNgn: 2500, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people like your post' },
  { name: 'TT follow 25', platform: 'tiktok', service_kind: 'follow', quantity: 25, priceNgn: 4000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people follow on TikTok' },
  { name: 'TT like 50', platform: 'tiktok', service_kind: 'like', quantity: 50, priceNgn: 2800, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people like your video' },
  { name: 'TG join 25', platform: 'telegram', service_kind: 'join', quantity: 25, priceNgn: 3000, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people join group/channel' },
  { name: 'WA join 25', platform: 'whatsapp', service_kind: 'join', quantity: 25, priceNgn: 3200, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people join WhatsApp group' },
  { name: 'App install 20', platform: 'app', service_kind: 'install', quantity: 20, priceNgn: 6000, unit: 'installs', category: 'regular', delivery: 'real', blurb: 'Real people install + open · strong proof' },
]

/** Supplier examples in the same picker — checkout completes on Growth (Owlet) */
export const SUPPLIER_CATALOG: CatalogPack[] = [
  { name: 'Supplier · IG follow', platform: 'instagram', service_kind: 'follow', quantity: 100, priceNgn: 0, unit: 'follows', category: 'regular', delivery: 'supplier', blurb: 'Owlet rate + markup · not Earn users', growthQuery: 'instagram follow' },
  { name: 'Supplier · IG like', platform: 'instagram', service_kind: 'like', quantity: 100, priceNgn: 0, unit: 'likes', category: 'regular', delivery: 'supplier', blurb: 'Owlet rate + markup', growthQuery: 'instagram like' },
  { name: 'Supplier · TT follow', platform: 'tiktok', service_kind: 'follow', quantity: 100, priceNgn: 0, unit: 'follows', category: 'regular', delivery: 'supplier', blurb: 'Owlet rate + markup', growthQuery: 'tiktok follow' },
  { name: 'Supplier · TT view', platform: 'tiktok', service_kind: 'view', quantity: 1000, priceNgn: 0, unit: 'views', category: 'regular', delivery: 'supplier', blurb: 'Owlet rate + markup', growthQuery: 'tiktok view' },
  { name: 'Supplier · YT view', platform: 'youtube', service_kind: 'view', quantity: 1000, priceNgn: 0, unit: 'views', category: 'regular', delivery: 'supplier', blurb: 'Owlet rate + markup', growthQuery: 'youtube view' },
  { name: 'Supplier · TG member', platform: 'telegram', service_kind: 'join', quantity: 100, priceNgn: 0, unit: 'members', category: 'regular', delivery: 'supplier', blurb: 'Owlet rate + markup', growthQuery: 'telegram' },
]

export function packsFor(delivery: DeliveryClass | 'all', platform: Platform | 'all') {
  const base =
    delivery === 'real' ? REAL_PEOPLE_CATALOG : delivery === 'supplier' ? SUPPLIER_CATALOG : [...REAL_PEOPLE_CATALOG, ...SUPPLIER_CATALOG]
  if (platform === 'all') return base
  return base.filter((p) => p.platform === platform)
}

export const CATALOG_COMPARE = {
  real: 'Earn users on this app do the action and upload proof.',
  supplier: 'Owlet supplier network — live rates at checkout. Not your Earn users.',
}
