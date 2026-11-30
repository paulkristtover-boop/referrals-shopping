/**
 * Order catalog — classification, platform, action type, packages
 * Real people = Earn network · Supplier = Owlet / non-real
 */

export type Platform =
  | 'web'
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

export type ServiceKind =
  | 'referral_signup'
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

/** Who delivers */
export type DeliveryClass = 'real' | 'supplier'

/** What kind of outcome */
export type OrderCategory = 'traffic' | 'engagement' | 'community' | 'installs' | 'content'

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
}

export const PLATFORM_LIST: Platform[] = [
  'web',
  'instagram',
  'tiktok',
  'telegram',
  'whatsapp',
  'youtube',
  'facebook',
  'x',
  'threads',
  'linkedin',
  'app',
  'audiomack',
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

function rp(
  name: string,
  platform: Platform,
  service_kind: ServiceKind,
  order_category: OrderCategory,
  quantity: number,
  priceNgn: number,
  unit: string,
  blurb: string
): CatalogPack {
  return {
    name,
    platform,
    service_kind,
    order_category,
    quantity,
    priceNgn,
    unit,
    category: 'regular',
    delivery: 'real',
    blurb,
  }
}

function sup(
  name: string,
  platform: Platform,
  service_kind: ServiceKind,
  order_category: OrderCategory,
  quantity: number,
  unit: string,
  growthQuery: string
): CatalogPack {
  return {
    name,
    platform,
    service_kind,
    order_category,
    quantity,
    priceNgn: 0,
    unit,
    category: 'regular',
    delivery: 'supplier',
    blurb: 'Live supplier rate + markup · not Earn users',
    growthQuery,
  }
}

/** Real people — Earn network */
export const REAL_PEOPLE_CATALOG: CatalogPack[] = [
  // Traffic
  rp('Link signup 10', 'web', 'referral_signup', 'traffic', 10, 800, 'signups', 'Real people register via your link'),
  rp('Link signup 20', 'web', 'referral_signup', 'traffic', 20, 1500, 'signups', 'Real people register via your link'),
  rp('Link signup 50', 'web', 'referral_signup', 'traffic', 50, 3500, 'signups', 'Real people register via your link'),
  rp('Link signup 100', 'web', 'referral_signup', 'traffic', 100, 6500, 'signups', 'Real people register via your link'),
  rp('Link signup 250', 'web', 'referral_signup', 'traffic', 250, 15000, 'signups', 'Real people register via your link'),
  // Instagram
  rp('IG follow 25', 'instagram', 'follow', 'engagement', 25, 3500, 'follows', 'Real people follow · proof'),
  rp('IG follow 50', 'instagram', 'follow', 'engagement', 50, 6500, 'follows', 'Real people follow · proof'),
  rp('IG follow 100', 'instagram', 'follow', 'engagement', 100, 12000, 'follows', 'Real people follow · proof'),
  rp('IG like 50', 'instagram', 'like', 'engagement', 50, 2500, 'likes', 'Real people like a post'),
  rp('IG like 100', 'instagram', 'like', 'engagement', 100, 4500, 'likes', 'Real people like a post'),
  rp('IG comment 15', 'instagram', 'comment', 'engagement', 15, 4500, 'comments', 'Real people comment · you set text in brief'),
  rp('IG save 30', 'instagram', 'save', 'engagement', 30, 3200, 'saves', 'Real people save your post'),
  rp('IG share 20', 'instagram', 'share', 'engagement', 20, 4000, 'shares', 'Real people share / story'),
  rp('IG story 40', 'instagram', 'story', 'content', 40, 2800, 'views', 'Real people view story'),
  // TikTok
  rp('TT follow 25', 'tiktok', 'follow', 'engagement', 25, 4000, 'follows', 'Real people follow'),
  rp('TT follow 50', 'tiktok', 'follow', 'engagement', 50, 7500, 'follows', 'Real people follow'),
  rp('TT like 50', 'tiktok', 'like', 'engagement', 50, 2800, 'likes', 'Real people like video'),
  rp('TT like 100', 'tiktok', 'like', 'engagement', 100, 5000, 'likes', 'Real people like video'),
  rp('TT view 100', 'tiktok', 'view', 'content', 100, 2000, 'views', 'Real people watch'),
  rp('TT view 250', 'tiktok', 'view', 'content', 250, 4200, 'views', 'Real people watch'),
  rp('TT comment 15', 'tiktok', 'comment', 'engagement', 15, 4800, 'comments', 'Real people comment'),
  rp('TT share 20', 'tiktok', 'share', 'engagement', 20, 4500, 'shares', 'Real people share'),
  // Telegram / WhatsApp
  rp('TG join 25', 'telegram', 'join', 'community', 25, 3000, 'joins', 'Real people join group/channel'),
  rp('TG join 50', 'telegram', 'join', 'community', 50, 5500, 'joins', 'Real people join group/channel'),
  rp('TG join 100', 'telegram', 'join', 'community', 100, 10000, 'joins', 'Real people join group/channel'),
  rp('WA join 25', 'whatsapp', 'join', 'community', 25, 3200, 'joins', 'Real people join WhatsApp'),
  rp('WA join 50', 'whatsapp', 'join', 'community', 50, 5800, 'joins', 'Real people join WhatsApp'),
  // YouTube / Facebook / X
  rp('YT sub 15', 'youtube', 'subscribe', 'engagement', 15, 4500, 'subs', 'Real people subscribe'),
  rp('YT sub 30', 'youtube', 'subscribe', 'engagement', 30, 8500, 'subs', 'Real people subscribe'),
  rp('YT view 50', 'youtube', 'view', 'content', 50, 2500, 'views', 'Real people watch'),
  rp('YT like 30', 'youtube', 'like', 'engagement', 30, 3000, 'likes', 'Real people like'),
  rp('FB follow 25', 'facebook', 'follow', 'engagement', 25, 3000, 'follows', 'Real people follow page'),
  rp('FB like 40', 'facebook', 'like', 'engagement', 40, 2800, 'likes', 'Real people like post'),
  rp('FB join 25', 'facebook', 'join', 'community', 25, 3500, 'joins', 'Real people join group'),
  rp('X follow 25', 'x', 'follow', 'engagement', 25, 3500, 'follows', 'Real people follow'),
  rp('X like 40', 'x', 'like', 'engagement', 40, 2600, 'likes', 'Real people like'),
  rp('X repost 20', 'x', 'repost', 'engagement', 20, 4000, 'reposts', 'Real people repost'),
  // Threads / LinkedIn / App / Audiomack
  rp('Threads follow 25', 'threads', 'follow', 'engagement', 25, 3200, 'follows', 'Real people follow'),
  rp('LI follow 20', 'linkedin', 'follow', 'engagement', 20, 5000, 'follows', 'Real people follow / connect style'),
  rp('App install 15', 'app', 'install', 'installs', 15, 5000, 'installs', 'Real people install + open'),
  rp('App install 30', 'app', 'install', 'installs', 30, 9500, 'installs', 'Real people install + open'),
  rp('App install 50', 'app', 'install', 'installs', 50, 15000, 'installs', 'Real people install + open'),
  rp('Audiomack follow 25', 'audiomack', 'follow', 'engagement', 25, 3000, 'follows', 'Real people follow artist'),
  rp('Audiomack play 50', 'audiomack', 'view', 'content', 50, 2200, 'plays', 'Real people play track'),
]

/** Supplier examples — same Buy UI, live rates on Growth */
export const SUPPLIER_CATALOG: CatalogPack[] = [
  sup('Supplier · IG follow', 'instagram', 'follow', 'engagement', 100, 'follows', 'instagram follow'),
  sup('Supplier · IG like', 'instagram', 'like', 'engagement', 100, 'likes', 'instagram like'),
  sup('Supplier · IG view', 'instagram', 'view', 'content', 1000, 'views', 'instagram view'),
  sup('Supplier · TT follow', 'tiktok', 'follow', 'engagement', 100, 'follows', 'tiktok follow'),
  sup('Supplier · TT like', 'tiktok', 'like', 'engagement', 100, 'likes', 'tiktok like'),
  sup('Supplier · TT view', 'tiktok', 'view', 'content', 1000, 'views', 'tiktok view'),
  sup('Supplier · YT sub', 'youtube', 'subscribe', 'engagement', 100, 'subs', 'youtube subscriber'),
  sup('Supplier · YT view', 'youtube', 'view', 'content', 1000, 'views', 'youtube view'),
  sup('Supplier · TG member', 'telegram', 'join', 'community', 100, 'members', 'telegram'),
  sup('Supplier · FB page', 'facebook', 'follow', 'engagement', 100, 'follows', 'facebook'),
  sup('Supplier · X follow', 'x', 'follow', 'engagement', 100, 'follows', 'twitter follow'),
  sup('Supplier · Snapchat', 'snapchat', 'follow', 'engagement', 100, 'adds', 'snapchat'),
  sup('Supplier · Threads', 'threads', 'follow', 'engagement', 100, 'follows', 'threads'),
  sup('Supplier · LinkedIn', 'linkedin', 'follow', 'engagement', 50, 'follows', 'linkedin'),
  sup('Supplier · Audiomack', 'audiomack', 'view', 'content', 1000, 'plays', 'audiomack'),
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
  real: 'Earn users on this app do the action and upload proof.',
  supplier: 'Owlet supplier network — live rates at checkout. Not your Earn users.',
}
