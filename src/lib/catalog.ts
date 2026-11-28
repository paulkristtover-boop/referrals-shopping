/** Catalog classified by delivery: real people (this platform) vs supplier / non-real */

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
  | 'referral_deposit'
  | 'follow'
  | 'like'
  | 'view'
  | 'join'
  | 'install'
  | 'comment'

/** Who delivers the result */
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

/** User-facing action labels — no “CPA” / generic “service” */
export const SERVICE_LABEL: Record<ServiceKind, string> = {
  referral_signup: 'Link signups',
  referral_deposit: 'Link deposits',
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
  category: 'regular' | 'gambling'
  /** Always real on Promote — delivered by Earn users */
  delivery: DeliveryClass
  blurb: string
}

/** Promote catalog: only real-people delivery */
export const REAL_PEOPLE_CATALOG: CatalogPack[] = [
  { name: 'Link signup 20', platform: 'web', service_kind: 'referral_signup', quantity: 20, priceNgn: 1500, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people register via your link · proof on Earn' },
  { name: 'Link signup 50', platform: 'web', service_kind: 'referral_signup', quantity: 50, priceNgn: 3500, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people register via your link · proof on Earn' },
  { name: 'Link signup 100', platform: 'web', service_kind: 'referral_signup', quantity: 100, priceNgn: 6500, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people register via your link · proof on Earn' },
  { name: 'Link deposit 20', platform: 'web', service_kind: 'referral_deposit', quantity: 20, priceNgn: 2700, unit: 'deposits', category: 'gambling', delivery: 'real', blurb: 'Real people signup + deposit · proof on Earn' },
  { name: 'Link deposit 50', platform: 'web', service_kind: 'referral_deposit', quantity: 50, priceNgn: 6300, unit: 'deposits', category: 'gambling', delivery: 'real', blurb: 'Real people signup + deposit · proof on Earn' },
  { name: 'IG follow 25', platform: 'instagram', service_kind: 'follow', quantity: 25, priceNgn: 3500, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people follow · screenshot proof' },
  { name: 'IG follow 50', platform: 'instagram', service_kind: 'follow', quantity: 50, priceNgn: 6500, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people follow · screenshot proof' },
  { name: 'IG like 50', platform: 'instagram', service_kind: 'like', quantity: 50, priceNgn: 2500, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people like your post' },
  { name: 'TT follow 25', platform: 'tiktok', service_kind: 'follow', quantity: 25, priceNgn: 4000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people follow on TikTok' },
  { name: 'TT like 50', platform: 'tiktok', service_kind: 'like', quantity: 50, priceNgn: 2800, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people like your video' },
  { name: 'TG join 25', platform: 'telegram', service_kind: 'join', quantity: 25, priceNgn: 3000, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people join group/channel' },
  { name: 'WA join 25', platform: 'whatsapp', service_kind: 'join', quantity: 25, priceNgn: 3200, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people join WhatsApp group' },
  { name: 'App install 20', platform: 'app', service_kind: 'install', quantity: 20, priceNgn: 6000, unit: 'installs', category: 'regular', delivery: 'real', blurb: 'Real people install + open · strong proof' },
]

export function packsForPlatform(platform: Platform | 'all') {
  if (platform === 'all') return REAL_PEOPLE_CATALOG
  return REAL_PEOPLE_CATALOG.filter((p) => p.platform === platform)
}

export const CATALOG_COMPARE = {
  real: 'Real people on this app — Earn users do the action and upload proof. You review delivery.',
  supplier: 'Supplier / non-real growth — routed via Owlet. Faster catalog, not your Earn users.',
}
