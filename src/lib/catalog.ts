/** Real-people service catalog (own network) — complements Owlet Growth supplier line */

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
  referral_signup: 'Signup (CPA)',
  referral_deposit: 'Deposit (CPA)',
  follow: 'Follow / subscribe',
  like: 'Like',
  view: 'View',
  join: 'Join group / channel',
  install: 'App install',
  comment: 'Comment',
}

/** Static menu for Promote when DB columns not yet migrated */
export type CatalogPack = {
  name: string
  platform: Platform
  service_kind: ServiceKind
  quantity: number
  priceNgn: number
  unit: string
  category: 'regular' | 'gambling'
  blurb: string
}

export const REAL_PEOPLE_CATALOG: CatalogPack[] = [
  { name: 'Signup 20', platform: 'web', service_kind: 'referral_signup', quantity: 20, priceNgn: 1500, unit: 'signups', category: 'regular', blurb: 'Real people register via your link' },
  { name: 'Signup 50', platform: 'web', service_kind: 'referral_signup', quantity: 50, priceNgn: 3500, unit: 'signups', category: 'regular', blurb: 'Real people register via your link' },
  { name: 'Signup 100', platform: 'web', service_kind: 'referral_signup', quantity: 100, priceNgn: 6500, unit: 'signups', category: 'regular', blurb: 'Real people register via your link' },
  { name: 'Deposit 20', platform: 'web', service_kind: 'referral_deposit', quantity: 20, priceNgn: 2700, unit: 'deposits', category: 'gambling', blurb: 'Signup + deposit via your link' },
  { name: 'Deposit 50', platform: 'web', service_kind: 'referral_deposit', quantity: 50, priceNgn: 6300, unit: 'deposits', category: 'gambling', blurb: 'Signup + deposit via your link' },
  { name: 'Real · IG follow 25', platform: 'instagram', service_kind: 'follow', quantity: 25, priceNgn: 3500, unit: 'follows', category: 'regular', blurb: 'Screenshot proof' },
  { name: 'Real · IG follow 50', platform: 'instagram', service_kind: 'follow', quantity: 50, priceNgn: 6500, unit: 'follows', category: 'regular', blurb: 'Screenshot proof' },
  { name: 'Real · IG like 50', platform: 'instagram', service_kind: 'like', quantity: 50, priceNgn: 2500, unit: 'likes', category: 'regular', blurb: 'On your post' },
  { name: 'Real · TT follow 25', platform: 'tiktok', service_kind: 'follow', quantity: 25, priceNgn: 4000, unit: 'follows', category: 'regular', blurb: 'Real accounts' },
  { name: 'Real · TT like 50', platform: 'tiktok', service_kind: 'like', quantity: 50, priceNgn: 2800, unit: 'likes', category: 'regular', blurb: 'On your video' },
  { name: 'Real · TG join 25', platform: 'telegram', service_kind: 'join', quantity: 25, priceNgn: 3000, unit: 'joins', category: 'regular', blurb: 'Group or channel' },
  { name: 'Real · WA join 25', platform: 'whatsapp', service_kind: 'join', quantity: 25, priceNgn: 3200, unit: 'joins', category: 'regular', blurb: 'Group or channel' },
  { name: 'Real · App install 20', platform: 'app', service_kind: 'install', quantity: 20, priceNgn: 6000, unit: 'installs', category: 'regular', blurb: 'Install + open · strong proof' },
]

export function packsForPlatform(platform: Platform | 'all') {
  if (platform === 'all') return REAL_PEOPLE_CATALOG
  return REAL_PEOPLE_CATALOG.filter((p) => p.platform === platform)
}

/** Competitor positioning (copy only) */
export const CATALOG_COMPARE = {
  us: 'Real people on this platform · proofs you review · ₦ CPA + social tasks',
  owlet: 'Supplier growth API · fast catalog · SABI when selected · not your earners',
  botPanels: 'Cheap unit rates · often bots · weak proof · high drop risk',
}
