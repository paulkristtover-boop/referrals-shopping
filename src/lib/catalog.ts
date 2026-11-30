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

export const REAL_PEOPLE_CATALOG: CatalogPack[] = [
  { name: 'Link signup 5', platform: 'web', service_kind: 'referral_signup', order_category: 'traffic', quantity: 5, priceNgn: 500, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people open your link and sign up · proof on Earn' },
  { name: 'Link signup 10', platform: 'web', service_kind: 'referral_signup', order_category: 'traffic', quantity: 10, priceNgn: 800, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people open your link and sign up · proof on Earn' },
  { name: 'Link signup 15', platform: 'web', service_kind: 'referral_signup', order_category: 'traffic', quantity: 15, priceNgn: 1100, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people open your link and sign up · proof on Earn' },
  { name: 'Link signup 20', platform: 'web', service_kind: 'referral_signup', order_category: 'traffic', quantity: 20, priceNgn: 1500, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people open your link and sign up · proof on Earn' },
  { name: 'Link signup 30', platform: 'web', service_kind: 'referral_signup', order_category: 'traffic', quantity: 30, priceNgn: 2200, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people open your link and sign up · proof on Earn' },
  { name: 'Link signup 40', platform: 'web', service_kind: 'referral_signup', order_category: 'traffic', quantity: 40, priceNgn: 2800, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people open your link and sign up · proof on Earn' },
  { name: 'Link signup 50', platform: 'web', service_kind: 'referral_signup', order_category: 'traffic', quantity: 50, priceNgn: 3500, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people open your link and sign up · proof on Earn' },
  { name: 'Link signup 75', platform: 'web', service_kind: 'referral_signup', order_category: 'traffic', quantity: 75, priceNgn: 5000, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people open your link and sign up · proof on Earn' },
  { name: 'Link signup 100', platform: 'web', service_kind: 'referral_signup', order_category: 'traffic', quantity: 100, priceNgn: 6500, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people open your link and sign up · proof on Earn' },
  { name: 'Link signup 150', platform: 'web', service_kind: 'referral_signup', order_category: 'traffic', quantity: 150, priceNgn: 9500, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people open your link and sign up · proof on Earn' },
  { name: 'Link signup 200', platform: 'web', service_kind: 'referral_signup', order_category: 'traffic', quantity: 200, priceNgn: 12000, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people open your link and sign up · proof on Earn' },
  { name: 'Link signup 250', platform: 'web', service_kind: 'referral_signup', order_category: 'traffic', quantity: 250, priceNgn: 15000, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people open your link and sign up · proof on Earn' },
  { name: 'Link signup 500', platform: 'web', service_kind: 'referral_signup', order_category: 'traffic', quantity: 500, priceNgn: 28000, unit: 'signups', category: 'regular', delivery: 'real', blurb: 'Real people open your link and sign up · proof on Earn' },
  { name: 'IG follow 15', platform: 'instagram', service_kind: 'follow', order_category: 'engagement', quantity: 15, priceNgn: 2100, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'IG follow 25', platform: 'instagram', service_kind: 'follow', order_category: 'engagement', quantity: 25, priceNgn: 3500, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'IG follow 40', platform: 'instagram', service_kind: 'follow', order_category: 'engagement', quantity: 40, priceNgn: 5600, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'IG follow 50', platform: 'instagram', service_kind: 'follow', order_category: 'engagement', quantity: 50, priceNgn: 7000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'IG follow 75', platform: 'instagram', service_kind: 'follow', order_category: 'engagement', quantity: 75, priceNgn: 10500, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'IG follow 100', platform: 'instagram', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 13300, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'IG like 15', platform: 'instagram', service_kind: 'like', order_category: 'engagement', quantity: 15, priceNgn: 750, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'IG like 25', platform: 'instagram', service_kind: 'like', order_category: 'engagement', quantity: 25, priceNgn: 1250, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'IG like 40', platform: 'instagram', service_kind: 'like', order_category: 'engagement', quantity: 40, priceNgn: 2000, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'IG like 50', platform: 'instagram', service_kind: 'like', order_category: 'engagement', quantity: 50, priceNgn: 2500, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'IG like 75', platform: 'instagram', service_kind: 'like', order_category: 'engagement', quantity: 75, priceNgn: 3750, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'IG like 100', platform: 'instagram', service_kind: 'like', order_category: 'engagement', quantity: 100, priceNgn: 4750, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'IG comment 15', platform: 'instagram', service_kind: 'comment', order_category: 'engagement', quantity: 15, priceNgn: 4500, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'IG comment 25', platform: 'instagram', service_kind: 'comment', order_category: 'engagement', quantity: 25, priceNgn: 7500, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'IG comment 40', platform: 'instagram', service_kind: 'comment', order_category: 'engagement', quantity: 40, priceNgn: 12000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'IG comment 50', platform: 'instagram', service_kind: 'comment', order_category: 'engagement', quantity: 50, priceNgn: 15000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'IG comment 75', platform: 'instagram', service_kind: 'comment', order_category: 'engagement', quantity: 75, priceNgn: 22500, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'IG comment 100', platform: 'instagram', service_kind: 'comment', order_category: 'engagement', quantity: 100, priceNgn: 28500, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'IG save 15', platform: 'instagram', service_kind: 'save', order_category: 'engagement', quantity: 15, priceNgn: 1500, unit: 'saves', category: 'regular', delivery: 'real', blurb: 'Real people · saves · proof on Earn' },
  { name: 'IG save 25', platform: 'instagram', service_kind: 'save', order_category: 'engagement', quantity: 25, priceNgn: 2500, unit: 'saves', category: 'regular', delivery: 'real', blurb: 'Real people · saves · proof on Earn' },
  { name: 'IG save 40', platform: 'instagram', service_kind: 'save', order_category: 'engagement', quantity: 40, priceNgn: 4000, unit: 'saves', category: 'regular', delivery: 'real', blurb: 'Real people · saves · proof on Earn' },
  { name: 'IG save 50', platform: 'instagram', service_kind: 'save', order_category: 'engagement', quantity: 50, priceNgn: 5000, unit: 'saves', category: 'regular', delivery: 'real', blurb: 'Real people · saves · proof on Earn' },
  { name: 'IG save 75', platform: 'instagram', service_kind: 'save', order_category: 'engagement', quantity: 75, priceNgn: 7500, unit: 'saves', category: 'regular', delivery: 'real', blurb: 'Real people · saves · proof on Earn' },
  { name: 'IG save 100', platform: 'instagram', service_kind: 'save', order_category: 'engagement', quantity: 100, priceNgn: 9500, unit: 'saves', category: 'regular', delivery: 'real', blurb: 'Real people · saves · proof on Earn' },
  { name: 'IG share 15', platform: 'instagram', service_kind: 'share', order_category: 'engagement', quantity: 15, priceNgn: 3000, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'IG share 25', platform: 'instagram', service_kind: 'share', order_category: 'engagement', quantity: 25, priceNgn: 5000, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'IG share 40', platform: 'instagram', service_kind: 'share', order_category: 'engagement', quantity: 40, priceNgn: 8000, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'IG share 50', platform: 'instagram', service_kind: 'share', order_category: 'engagement', quantity: 50, priceNgn: 10000, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'IG share 75', platform: 'instagram', service_kind: 'share', order_category: 'engagement', quantity: 75, priceNgn: 15000, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'IG share 100', platform: 'instagram', service_kind: 'share', order_category: 'engagement', quantity: 100, priceNgn: 19000, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'IG story 15', platform: 'instagram', service_kind: 'story', order_category: 'content', quantity: 15, priceNgn: 1050, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'IG story 25', platform: 'instagram', service_kind: 'story', order_category: 'content', quantity: 25, priceNgn: 1750, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'IG story 40', platform: 'instagram', service_kind: 'story', order_category: 'content', quantity: 40, priceNgn: 2800, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'IG story 50', platform: 'instagram', service_kind: 'story', order_category: 'content', quantity: 50, priceNgn: 3500, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'IG story 75', platform: 'instagram', service_kind: 'story', order_category: 'content', quantity: 75, priceNgn: 5250, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'IG story 100', platform: 'instagram', service_kind: 'story', order_category: 'content', quantity: 100, priceNgn: 6650, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'IG view 50', platform: 'instagram', service_kind: 'view', order_category: 'content', quantity: 50, priceNgn: 1000, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'IG view 100', platform: 'instagram', service_kind: 'view', order_category: 'content', quantity: 100, priceNgn: 1900, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'IG view 200', platform: 'instagram', service_kind: 'view', order_category: 'content', quantity: 200, priceNgn: 3800, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'IG view 500', platform: 'instagram', service_kind: 'view', order_category: 'content', quantity: 500, priceNgn: 9500, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'TT follow 15', platform: 'tiktok', service_kind: 'follow', order_category: 'engagement', quantity: 15, priceNgn: 2400, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'TT follow 25', platform: 'tiktok', service_kind: 'follow', order_category: 'engagement', quantity: 25, priceNgn: 4000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'TT follow 40', platform: 'tiktok', service_kind: 'follow', order_category: 'engagement', quantity: 40, priceNgn: 6400, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'TT follow 50', platform: 'tiktok', service_kind: 'follow', order_category: 'engagement', quantity: 50, priceNgn: 8000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'TT follow 75', platform: 'tiktok', service_kind: 'follow', order_category: 'engagement', quantity: 75, priceNgn: 12000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'TT follow 100', platform: 'tiktok', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 15200, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'TT like 15', platform: 'tiktok', service_kind: 'like', order_category: 'engagement', quantity: 15, priceNgn: 825, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'TT like 25', platform: 'tiktok', service_kind: 'like', order_category: 'engagement', quantity: 25, priceNgn: 1375, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'TT like 40', platform: 'tiktok', service_kind: 'like', order_category: 'engagement', quantity: 40, priceNgn: 2200, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'TT like 50', platform: 'tiktok', service_kind: 'like', order_category: 'engagement', quantity: 50, priceNgn: 2750, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'TT like 75', platform: 'tiktok', service_kind: 'like', order_category: 'engagement', quantity: 75, priceNgn: 4125, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'TT like 100', platform: 'tiktok', service_kind: 'like', order_category: 'engagement', quantity: 100, priceNgn: 5225, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'TT comment 15', platform: 'tiktok', service_kind: 'comment', order_category: 'engagement', quantity: 15, priceNgn: 4800, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'TT comment 25', platform: 'tiktok', service_kind: 'comment', order_category: 'engagement', quantity: 25, priceNgn: 8000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'TT comment 40', platform: 'tiktok', service_kind: 'comment', order_category: 'engagement', quantity: 40, priceNgn: 12800, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'TT comment 50', platform: 'tiktok', service_kind: 'comment', order_category: 'engagement', quantity: 50, priceNgn: 16000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'TT comment 75', platform: 'tiktok', service_kind: 'comment', order_category: 'engagement', quantity: 75, priceNgn: 24000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'TT comment 100', platform: 'tiktok', service_kind: 'comment', order_category: 'engagement', quantity: 100, priceNgn: 30400, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'TT share 15', platform: 'tiktok', service_kind: 'share', order_category: 'engagement', quantity: 15, priceNgn: 3300, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'TT share 25', platform: 'tiktok', service_kind: 'share', order_category: 'engagement', quantity: 25, priceNgn: 5500, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'TT share 40', platform: 'tiktok', service_kind: 'share', order_category: 'engagement', quantity: 40, priceNgn: 8800, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'TT share 50', platform: 'tiktok', service_kind: 'share', order_category: 'engagement', quantity: 50, priceNgn: 11000, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'TT share 75', platform: 'tiktok', service_kind: 'share', order_category: 'engagement', quantity: 75, priceNgn: 16500, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'TT share 100', platform: 'tiktok', service_kind: 'share', order_category: 'engagement', quantity: 100, priceNgn: 20900, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'TT view 50', platform: 'tiktok', service_kind: 'view', order_category: 'content', quantity: 50, priceNgn: 750, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'TT view 100', platform: 'tiktok', service_kind: 'view', order_category: 'content', quantity: 100, priceNgn: 1425, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'TT view 200', platform: 'tiktok', service_kind: 'view', order_category: 'content', quantity: 200, priceNgn: 2850, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'TT view 500', platform: 'tiktok', service_kind: 'view', order_category: 'content', quantity: 500, priceNgn: 7125, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'TT repost 15', platform: 'tiktok', service_kind: 'repost', order_category: 'engagement', quantity: 15, priceNgn: 3750, unit: 'reposts', category: 'regular', delivery: 'real', blurb: 'Real people · reposts · proof on Earn' },
  { name: 'TT repost 25', platform: 'tiktok', service_kind: 'repost', order_category: 'engagement', quantity: 25, priceNgn: 6250, unit: 'reposts', category: 'regular', delivery: 'real', blurb: 'Real people · reposts · proof on Earn' },
  { name: 'TT repost 40', platform: 'tiktok', service_kind: 'repost', order_category: 'engagement', quantity: 40, priceNgn: 10000, unit: 'reposts', category: 'regular', delivery: 'real', blurb: 'Real people · reposts · proof on Earn' },
  { name: 'TT repost 50', platform: 'tiktok', service_kind: 'repost', order_category: 'engagement', quantity: 50, priceNgn: 12500, unit: 'reposts', category: 'regular', delivery: 'real', blurb: 'Real people · reposts · proof on Earn' },
  { name: 'TT repost 75', platform: 'tiktok', service_kind: 'repost', order_category: 'engagement', quantity: 75, priceNgn: 18750, unit: 'reposts', category: 'regular', delivery: 'real', blurb: 'Real people · reposts · proof on Earn' },
  { name: 'TT repost 100', platform: 'tiktok', service_kind: 'repost', order_category: 'engagement', quantity: 100, priceNgn: 23750, unit: 'reposts', category: 'regular', delivery: 'real', blurb: 'Real people · reposts · proof on Earn' },
  { name: 'YT subscribe 15', platform: 'youtube', service_kind: 'subscribe', order_category: 'engagement', quantity: 15, priceNgn: 4500, unit: 'subs', category: 'regular', delivery: 'real', blurb: 'Real people · subs · proof on Earn' },
  { name: 'YT subscribe 25', platform: 'youtube', service_kind: 'subscribe', order_category: 'engagement', quantity: 25, priceNgn: 7500, unit: 'subs', category: 'regular', delivery: 'real', blurb: 'Real people · subs · proof on Earn' },
  { name: 'YT subscribe 40', platform: 'youtube', service_kind: 'subscribe', order_category: 'engagement', quantity: 40, priceNgn: 12000, unit: 'subs', category: 'regular', delivery: 'real', blurb: 'Real people · subs · proof on Earn' },
  { name: 'YT subscribe 50', platform: 'youtube', service_kind: 'subscribe', order_category: 'engagement', quantity: 50, priceNgn: 15000, unit: 'subs', category: 'regular', delivery: 'real', blurb: 'Real people · subs · proof on Earn' },
  { name: 'YT subscribe 75', platform: 'youtube', service_kind: 'subscribe', order_category: 'engagement', quantity: 75, priceNgn: 22500, unit: 'subs', category: 'regular', delivery: 'real', blurb: 'Real people · subs · proof on Earn' },
  { name: 'YT subscribe 100', platform: 'youtube', service_kind: 'subscribe', order_category: 'engagement', quantity: 100, priceNgn: 28500, unit: 'subs', category: 'regular', delivery: 'real', blurb: 'Real people · subs · proof on Earn' },
  { name: 'YT like 15', platform: 'youtube', service_kind: 'like', order_category: 'engagement', quantity: 15, priceNgn: 1500, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'YT like 25', platform: 'youtube', service_kind: 'like', order_category: 'engagement', quantity: 25, priceNgn: 2500, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'YT like 40', platform: 'youtube', service_kind: 'like', order_category: 'engagement', quantity: 40, priceNgn: 4000, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'YT like 50', platform: 'youtube', service_kind: 'like', order_category: 'engagement', quantity: 50, priceNgn: 5000, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'YT like 75', platform: 'youtube', service_kind: 'like', order_category: 'engagement', quantity: 75, priceNgn: 7500, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'YT like 100', platform: 'youtube', service_kind: 'like', order_category: 'engagement', quantity: 100, priceNgn: 9500, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'YT view 50', platform: 'youtube', service_kind: 'view', order_category: 'content', quantity: 50, priceNgn: 2500, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'YT view 100', platform: 'youtube', service_kind: 'view', order_category: 'content', quantity: 100, priceNgn: 4750, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'YT view 200', platform: 'youtube', service_kind: 'view', order_category: 'content', quantity: 200, priceNgn: 9500, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'YT view 500', platform: 'youtube', service_kind: 'view', order_category: 'content', quantity: 500, priceNgn: 23750, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'YT comment 15', platform: 'youtube', service_kind: 'comment', order_category: 'engagement', quantity: 15, priceNgn: 5250, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'YT comment 25', platform: 'youtube', service_kind: 'comment', order_category: 'engagement', quantity: 25, priceNgn: 8750, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'YT comment 40', platform: 'youtube', service_kind: 'comment', order_category: 'engagement', quantity: 40, priceNgn: 14000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'YT comment 50', platform: 'youtube', service_kind: 'comment', order_category: 'engagement', quantity: 50, priceNgn: 17500, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'YT comment 75', platform: 'youtube', service_kind: 'comment', order_category: 'engagement', quantity: 75, priceNgn: 26250, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'YT comment 100', platform: 'youtube', service_kind: 'comment', order_category: 'engagement', quantity: 100, priceNgn: 33250, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'FB follow 15', platform: 'facebook', service_kind: 'follow', order_category: 'engagement', quantity: 15, priceNgn: 1800, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'FB follow 25', platform: 'facebook', service_kind: 'follow', order_category: 'engagement', quantity: 25, priceNgn: 3000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'FB follow 40', platform: 'facebook', service_kind: 'follow', order_category: 'engagement', quantity: 40, priceNgn: 4800, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'FB follow 50', platform: 'facebook', service_kind: 'follow', order_category: 'engagement', quantity: 50, priceNgn: 6000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'FB follow 75', platform: 'facebook', service_kind: 'follow', order_category: 'engagement', quantity: 75, priceNgn: 9000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'FB follow 100', platform: 'facebook', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 11400, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'FB like 15', platform: 'facebook', service_kind: 'like', order_category: 'engagement', quantity: 15, priceNgn: 825, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'FB like 25', platform: 'facebook', service_kind: 'like', order_category: 'engagement', quantity: 25, priceNgn: 1375, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'FB like 40', platform: 'facebook', service_kind: 'like', order_category: 'engagement', quantity: 40, priceNgn: 2200, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'FB like 50', platform: 'facebook', service_kind: 'like', order_category: 'engagement', quantity: 50, priceNgn: 2750, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'FB like 75', platform: 'facebook', service_kind: 'like', order_category: 'engagement', quantity: 75, priceNgn: 4125, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'FB like 100', platform: 'facebook', service_kind: 'like', order_category: 'engagement', quantity: 100, priceNgn: 5225, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'FB join 15', platform: 'facebook', service_kind: 'join', order_category: 'community', quantity: 15, priceNgn: 2100, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'FB join 25', platform: 'facebook', service_kind: 'join', order_category: 'community', quantity: 25, priceNgn: 3500, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'FB join 40', platform: 'facebook', service_kind: 'join', order_category: 'community', quantity: 40, priceNgn: 5600, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'FB join 50', platform: 'facebook', service_kind: 'join', order_category: 'community', quantity: 50, priceNgn: 7000, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'FB join 75', platform: 'facebook', service_kind: 'join', order_category: 'community', quantity: 75, priceNgn: 10500, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'FB join 100', platform: 'facebook', service_kind: 'join', order_category: 'community', quantity: 100, priceNgn: 13300, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'FB share 15', platform: 'facebook', service_kind: 'share', order_category: 'engagement', quantity: 15, priceNgn: 2700, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'FB share 25', platform: 'facebook', service_kind: 'share', order_category: 'engagement', quantity: 25, priceNgn: 4500, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'FB share 40', platform: 'facebook', service_kind: 'share', order_category: 'engagement', quantity: 40, priceNgn: 7200, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'FB share 50', platform: 'facebook', service_kind: 'share', order_category: 'engagement', quantity: 50, priceNgn: 9000, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'FB share 75', platform: 'facebook', service_kind: 'share', order_category: 'engagement', quantity: 75, priceNgn: 13500, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'FB share 100', platform: 'facebook', service_kind: 'share', order_category: 'engagement', quantity: 100, priceNgn: 17100, unit: 'shares', category: 'regular', delivery: 'real', blurb: 'Real people · shares · proof on Earn' },
  { name: 'FB comment 15', platform: 'facebook', service_kind: 'comment', order_category: 'engagement', quantity: 15, priceNgn: 4200, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'FB comment 25', platform: 'facebook', service_kind: 'comment', order_category: 'engagement', quantity: 25, priceNgn: 7000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'FB comment 40', platform: 'facebook', service_kind: 'comment', order_category: 'engagement', quantity: 40, priceNgn: 11200, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'FB comment 50', platform: 'facebook', service_kind: 'comment', order_category: 'engagement', quantity: 50, priceNgn: 14000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'FB comment 75', platform: 'facebook', service_kind: 'comment', order_category: 'engagement', quantity: 75, priceNgn: 21000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'FB comment 100', platform: 'facebook', service_kind: 'comment', order_category: 'engagement', quantity: 100, priceNgn: 26600, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'X follow 15', platform: 'x', service_kind: 'follow', order_category: 'engagement', quantity: 15, priceNgn: 2100, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'X follow 25', platform: 'x', service_kind: 'follow', order_category: 'engagement', quantity: 25, priceNgn: 3500, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'X follow 40', platform: 'x', service_kind: 'follow', order_category: 'engagement', quantity: 40, priceNgn: 5600, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'X follow 50', platform: 'x', service_kind: 'follow', order_category: 'engagement', quantity: 50, priceNgn: 7000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'X follow 75', platform: 'x', service_kind: 'follow', order_category: 'engagement', quantity: 75, priceNgn: 10500, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'X follow 100', platform: 'x', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 13300, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'X like 15', platform: 'x', service_kind: 'like', order_category: 'engagement', quantity: 15, priceNgn: 825, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'X like 25', platform: 'x', service_kind: 'like', order_category: 'engagement', quantity: 25, priceNgn: 1375, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'X like 40', platform: 'x', service_kind: 'like', order_category: 'engagement', quantity: 40, priceNgn: 2200, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'X like 50', platform: 'x', service_kind: 'like', order_category: 'engagement', quantity: 50, priceNgn: 2750, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'X like 75', platform: 'x', service_kind: 'like', order_category: 'engagement', quantity: 75, priceNgn: 4125, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'X like 100', platform: 'x', service_kind: 'like', order_category: 'engagement', quantity: 100, priceNgn: 5225, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'X repost 15', platform: 'x', service_kind: 'repost', order_category: 'engagement', quantity: 15, priceNgn: 3000, unit: 'reposts', category: 'regular', delivery: 'real', blurb: 'Real people · reposts · proof on Earn' },
  { name: 'X repost 25', platform: 'x', service_kind: 'repost', order_category: 'engagement', quantity: 25, priceNgn: 5000, unit: 'reposts', category: 'regular', delivery: 'real', blurb: 'Real people · reposts · proof on Earn' },
  { name: 'X repost 40', platform: 'x', service_kind: 'repost', order_category: 'engagement', quantity: 40, priceNgn: 8000, unit: 'reposts', category: 'regular', delivery: 'real', blurb: 'Real people · reposts · proof on Earn' },
  { name: 'X repost 50', platform: 'x', service_kind: 'repost', order_category: 'engagement', quantity: 50, priceNgn: 10000, unit: 'reposts', category: 'regular', delivery: 'real', blurb: 'Real people · reposts · proof on Earn' },
  { name: 'X repost 75', platform: 'x', service_kind: 'repost', order_category: 'engagement', quantity: 75, priceNgn: 15000, unit: 'reposts', category: 'regular', delivery: 'real', blurb: 'Real people · reposts · proof on Earn' },
  { name: 'X repost 100', platform: 'x', service_kind: 'repost', order_category: 'engagement', quantity: 100, priceNgn: 19000, unit: 'reposts', category: 'regular', delivery: 'real', blurb: 'Real people · reposts · proof on Earn' },
  { name: 'X comment 15', platform: 'x', service_kind: 'comment', order_category: 'engagement', quantity: 15, priceNgn: 4200, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'X comment 25', platform: 'x', service_kind: 'comment', order_category: 'engagement', quantity: 25, priceNgn: 7000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'X comment 40', platform: 'x', service_kind: 'comment', order_category: 'engagement', quantity: 40, priceNgn: 11200, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'X comment 50', platform: 'x', service_kind: 'comment', order_category: 'engagement', quantity: 50, priceNgn: 14000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'X comment 75', platform: 'x', service_kind: 'comment', order_category: 'engagement', quantity: 75, priceNgn: 21000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'X comment 100', platform: 'x', service_kind: 'comment', order_category: 'engagement', quantity: 100, priceNgn: 26600, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'TG join 15', platform: 'telegram', service_kind: 'join', order_category: 'community', quantity: 15, priceNgn: 1800, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'TG join 25', platform: 'telegram', service_kind: 'join', order_category: 'community', quantity: 25, priceNgn: 3000, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'TG join 40', platform: 'telegram', service_kind: 'join', order_category: 'community', quantity: 40, priceNgn: 4800, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'TG join 50', platform: 'telegram', service_kind: 'join', order_category: 'community', quantity: 50, priceNgn: 6000, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'TG join 75', platform: 'telegram', service_kind: 'join', order_category: 'community', quantity: 75, priceNgn: 9000, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'TG join 100', platform: 'telegram', service_kind: 'join', order_category: 'community', quantity: 100, priceNgn: 11400, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'TG view 50', platform: 'telegram', service_kind: 'view', order_category: 'content', quantity: 50, priceNgn: 1250, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'TG view 100', platform: 'telegram', service_kind: 'view', order_category: 'content', quantity: 100, priceNgn: 2375, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'TG view 200', platform: 'telegram', service_kind: 'view', order_category: 'content', quantity: 200, priceNgn: 4750, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'TG view 500', platform: 'telegram', service_kind: 'view', order_category: 'content', quantity: 500, priceNgn: 11875, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'WA join 15', platform: 'whatsapp', service_kind: 'join', order_category: 'community', quantity: 15, priceNgn: 1950, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'WA join 25', platform: 'whatsapp', service_kind: 'join', order_category: 'community', quantity: 25, priceNgn: 3250, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'WA join 40', platform: 'whatsapp', service_kind: 'join', order_category: 'community', quantity: 40, priceNgn: 5200, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'WA join 50', platform: 'whatsapp', service_kind: 'join', order_category: 'community', quantity: 50, priceNgn: 6500, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'WA join 75', platform: 'whatsapp', service_kind: 'join', order_category: 'community', quantity: 75, priceNgn: 9750, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'WA join 100', platform: 'whatsapp', service_kind: 'join', order_category: 'community', quantity: 100, priceNgn: 12350, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'TH follow 15', platform: 'threads', service_kind: 'follow', order_category: 'engagement', quantity: 15, priceNgn: 1950, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'TH follow 25', platform: 'threads', service_kind: 'follow', order_category: 'engagement', quantity: 25, priceNgn: 3250, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'TH follow 40', platform: 'threads', service_kind: 'follow', order_category: 'engagement', quantity: 40, priceNgn: 5200, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'TH follow 50', platform: 'threads', service_kind: 'follow', order_category: 'engagement', quantity: 50, priceNgn: 6500, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'TH follow 75', platform: 'threads', service_kind: 'follow', order_category: 'engagement', quantity: 75, priceNgn: 9750, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'TH follow 100', platform: 'threads', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 12350, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'TH like 15', platform: 'threads', service_kind: 'like', order_category: 'engagement', quantity: 15, priceNgn: 825, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'TH like 25', platform: 'threads', service_kind: 'like', order_category: 'engagement', quantity: 25, priceNgn: 1375, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'TH like 40', platform: 'threads', service_kind: 'like', order_category: 'engagement', quantity: 40, priceNgn: 2200, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'TH like 50', platform: 'threads', service_kind: 'like', order_category: 'engagement', quantity: 50, priceNgn: 2750, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'TH like 75', platform: 'threads', service_kind: 'like', order_category: 'engagement', quantity: 75, priceNgn: 4125, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'TH like 100', platform: 'threads', service_kind: 'like', order_category: 'engagement', quantity: 100, priceNgn: 5225, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'LI follow 15', platform: 'linkedin', service_kind: 'follow', order_category: 'engagement', quantity: 15, priceNgn: 3750, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'LI follow 25', platform: 'linkedin', service_kind: 'follow', order_category: 'engagement', quantity: 25, priceNgn: 6250, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'LI follow 40', platform: 'linkedin', service_kind: 'follow', order_category: 'engagement', quantity: 40, priceNgn: 10000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'LI follow 50', platform: 'linkedin', service_kind: 'follow', order_category: 'engagement', quantity: 50, priceNgn: 12500, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'LI follow 75', platform: 'linkedin', service_kind: 'follow', order_category: 'engagement', quantity: 75, priceNgn: 18750, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'LI follow 100', platform: 'linkedin', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 23750, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'LI like 15', platform: 'linkedin', service_kind: 'like', order_category: 'engagement', quantity: 15, priceNgn: 1800, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'LI like 25', platform: 'linkedin', service_kind: 'like', order_category: 'engagement', quantity: 25, priceNgn: 3000, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'LI like 40', platform: 'linkedin', service_kind: 'like', order_category: 'engagement', quantity: 40, priceNgn: 4800, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'LI like 50', platform: 'linkedin', service_kind: 'like', order_category: 'engagement', quantity: 50, priceNgn: 6000, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'LI like 75', platform: 'linkedin', service_kind: 'like', order_category: 'engagement', quantity: 75, priceNgn: 9000, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'LI like 100', platform: 'linkedin', service_kind: 'like', order_category: 'engagement', quantity: 100, priceNgn: 11400, unit: 'likes', category: 'regular', delivery: 'real', blurb: 'Real people · likes · proof on Earn' },
  { name: 'LI comment 15', platform: 'linkedin', service_kind: 'comment', order_category: 'engagement', quantity: 15, priceNgn: 6000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'LI comment 25', platform: 'linkedin', service_kind: 'comment', order_category: 'engagement', quantity: 25, priceNgn: 10000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'LI comment 40', platform: 'linkedin', service_kind: 'comment', order_category: 'engagement', quantity: 40, priceNgn: 16000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'LI comment 50', platform: 'linkedin', service_kind: 'comment', order_category: 'engagement', quantity: 50, priceNgn: 20000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'LI comment 75', platform: 'linkedin', service_kind: 'comment', order_category: 'engagement', quantity: 75, priceNgn: 30000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'LI comment 100', platform: 'linkedin', service_kind: 'comment', order_category: 'engagement', quantity: 100, priceNgn: 38000, unit: 'comments', category: 'regular', delivery: 'real', blurb: 'Real people · comments · proof on Earn' },
  { name: 'SC follow 15', platform: 'snapchat', service_kind: 'follow', order_category: 'engagement', quantity: 15, priceNgn: 2250, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'SC follow 25', platform: 'snapchat', service_kind: 'follow', order_category: 'engagement', quantity: 25, priceNgn: 3750, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'SC follow 40', platform: 'snapchat', service_kind: 'follow', order_category: 'engagement', quantity: 40, priceNgn: 6000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'SC follow 50', platform: 'snapchat', service_kind: 'follow', order_category: 'engagement', quantity: 50, priceNgn: 7500, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'SC follow 75', platform: 'snapchat', service_kind: 'follow', order_category: 'engagement', quantity: 75, priceNgn: 11250, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'SC follow 100', platform: 'snapchat', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 14250, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'SC view 50', platform: 'snapchat', service_kind: 'view', order_category: 'content', quantity: 50, priceNgn: 2000, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'SC view 100', platform: 'snapchat', service_kind: 'view', order_category: 'content', quantity: 100, priceNgn: 3800, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'SC view 200', platform: 'snapchat', service_kind: 'view', order_category: 'content', quantity: 200, priceNgn: 7600, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'SC view 500', platform: 'snapchat', service_kind: 'view', order_category: 'content', quantity: 500, priceNgn: 19000, unit: 'views', category: 'regular', delivery: 'real', blurb: 'Real people · views · proof on Earn' },
  { name: 'DC join 15', platform: 'discord', service_kind: 'join', order_category: 'community', quantity: 15, priceNgn: 2250, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'DC join 25', platform: 'discord', service_kind: 'join', order_category: 'community', quantity: 25, priceNgn: 3750, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'DC join 40', platform: 'discord', service_kind: 'join', order_category: 'community', quantity: 40, priceNgn: 6000, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'DC join 50', platform: 'discord', service_kind: 'join', order_category: 'community', quantity: 50, priceNgn: 7500, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'DC join 75', platform: 'discord', service_kind: 'join', order_category: 'community', quantity: 75, priceNgn: 11250, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'DC join 100', platform: 'discord', service_kind: 'join', order_category: 'community', quantity: 100, priceNgn: 14250, unit: 'joins', category: 'regular', delivery: 'real', blurb: 'Real people · joins · proof on Earn' },
  { name: 'RD follow 15', platform: 'reddit', service_kind: 'follow', order_category: 'engagement', quantity: 15, priceNgn: 2700, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'RD follow 25', platform: 'reddit', service_kind: 'follow', order_category: 'engagement', quantity: 25, priceNgn: 4500, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'RD follow 40', platform: 'reddit', service_kind: 'follow', order_category: 'engagement', quantity: 40, priceNgn: 7200, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'RD follow 50', platform: 'reddit', service_kind: 'follow', order_category: 'engagement', quantity: 50, priceNgn: 9000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'RD follow 75', platform: 'reddit', service_kind: 'follow', order_category: 'engagement', quantity: 75, priceNgn: 13500, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'RD follow 100', platform: 'reddit', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 17100, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'RD vote 15', platform: 'reddit', service_kind: 'vote', order_category: 'votes', quantity: 15, priceNgn: 1200, unit: 'votes', category: 'regular', delivery: 'real', blurb: 'Real people · votes · proof on Earn' },
  { name: 'RD vote 25', platform: 'reddit', service_kind: 'vote', order_category: 'votes', quantity: 25, priceNgn: 2000, unit: 'votes', category: 'regular', delivery: 'real', blurb: 'Real people · votes · proof on Earn' },
  { name: 'RD vote 40', platform: 'reddit', service_kind: 'vote', order_category: 'votes', quantity: 40, priceNgn: 3200, unit: 'votes', category: 'regular', delivery: 'real', blurb: 'Real people · votes · proof on Earn' },
  { name: 'RD vote 50', platform: 'reddit', service_kind: 'vote', order_category: 'votes', quantity: 50, priceNgn: 4000, unit: 'votes', category: 'regular', delivery: 'real', blurb: 'Real people · votes · proof on Earn' },
  { name: 'RD vote 75', platform: 'reddit', service_kind: 'vote', order_category: 'votes', quantity: 75, priceNgn: 6000, unit: 'votes', category: 'regular', delivery: 'real', blurb: 'Real people · votes · proof on Earn' },
  { name: 'RD vote 100', platform: 'reddit', service_kind: 'vote', order_category: 'votes', quantity: 100, priceNgn: 7600, unit: 'votes', category: 'regular', delivery: 'real', blurb: 'Real people · votes · proof on Earn' },
  { name: 'AM follow 15', platform: 'audiomack', service_kind: 'follow', order_category: 'engagement', quantity: 15, priceNgn: 1800, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'AM follow 25', platform: 'audiomack', service_kind: 'follow', order_category: 'engagement', quantity: 25, priceNgn: 3000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'AM follow 40', platform: 'audiomack', service_kind: 'follow', order_category: 'engagement', quantity: 40, priceNgn: 4800, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'AM follow 50', platform: 'audiomack', service_kind: 'follow', order_category: 'engagement', quantity: 50, priceNgn: 6000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'AM follow 75', platform: 'audiomack', service_kind: 'follow', order_category: 'engagement', quantity: 75, priceNgn: 9000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'AM follow 100', platform: 'audiomack', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 11400, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'AM view 50', platform: 'audiomack', service_kind: 'view', order_category: 'content', quantity: 50, priceNgn: 2000, unit: 'plays', category: 'regular', delivery: 'real', blurb: 'Real people · plays · proof on Earn' },
  { name: 'AM view 100', platform: 'audiomack', service_kind: 'view', order_category: 'content', quantity: 100, priceNgn: 3800, unit: 'plays', category: 'regular', delivery: 'real', blurb: 'Real people · plays · proof on Earn' },
  { name: 'AM view 200', platform: 'audiomack', service_kind: 'view', order_category: 'content', quantity: 200, priceNgn: 7600, unit: 'plays', category: 'regular', delivery: 'real', blurb: 'Real people · plays · proof on Earn' },
  { name: 'AM view 500', platform: 'audiomack', service_kind: 'view', order_category: 'content', quantity: 500, priceNgn: 19000, unit: 'plays', category: 'regular', delivery: 'real', blurb: 'Real people · plays · proof on Earn' },
  { name: 'SP follow 15', platform: 'spotify', service_kind: 'follow', order_category: 'engagement', quantity: 15, priceNgn: 3000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'SP follow 25', platform: 'spotify', service_kind: 'follow', order_category: 'engagement', quantity: 25, priceNgn: 5000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'SP follow 40', platform: 'spotify', service_kind: 'follow', order_category: 'engagement', quantity: 40, priceNgn: 8000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'SP follow 50', platform: 'spotify', service_kind: 'follow', order_category: 'engagement', quantity: 50, priceNgn: 10000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'SP follow 75', platform: 'spotify', service_kind: 'follow', order_category: 'engagement', quantity: 75, priceNgn: 15000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'SP follow 100', platform: 'spotify', service_kind: 'follow', order_category: 'engagement', quantity: 100, priceNgn: 19000, unit: 'follows', category: 'regular', delivery: 'real', blurb: 'Real people · follows · proof on Earn' },
  { name: 'SP view 50', platform: 'spotify', service_kind: 'view', order_category: 'content', quantity: 50, priceNgn: 2500, unit: 'plays', category: 'regular', delivery: 'real', blurb: 'Real people · plays · proof on Earn' },
  { name: 'SP view 100', platform: 'spotify', service_kind: 'view', order_category: 'content', quantity: 100, priceNgn: 4750, unit: 'plays', category: 'regular', delivery: 'real', blurb: 'Real people · plays · proof on Earn' },
  { name: 'SP view 200', platform: 'spotify', service_kind: 'view', order_category: 'content', quantity: 200, priceNgn: 9500, unit: 'plays', category: 'regular', delivery: 'real', blurb: 'Real people · plays · proof on Earn' },
  { name: 'SP view 500', platform: 'spotify', service_kind: 'view', order_category: 'content', quantity: 500, priceNgn: 23750, unit: 'plays', category: 'regular', delivery: 'real', blurb: 'Real people · plays · proof on Earn' },
  { name: 'App install 15', platform: 'app', service_kind: 'install', order_category: 'installs', quantity: 15, priceNgn: 4950, unit: 'installs', category: 'regular', delivery: 'real', blurb: 'Real people · installs · proof on Earn' },
  { name: 'App install 25', platform: 'app', service_kind: 'install', order_category: 'installs', quantity: 25, priceNgn: 8250, unit: 'installs', category: 'regular', delivery: 'real', blurb: 'Real people · installs · proof on Earn' },
  { name: 'App install 40', platform: 'app', service_kind: 'install', order_category: 'installs', quantity: 40, priceNgn: 13200, unit: 'installs', category: 'regular', delivery: 'real', blurb: 'Real people · installs · proof on Earn' },
  { name: 'App install 50', platform: 'app', service_kind: 'install', order_category: 'installs', quantity: 50, priceNgn: 16500, unit: 'installs', category: 'regular', delivery: 'real', blurb: 'Real people · installs · proof on Earn' },
  { name: 'App install 75', platform: 'app', service_kind: 'install', order_category: 'installs', quantity: 75, priceNgn: 24750, unit: 'installs', category: 'regular', delivery: 'real', blurb: 'Real people · installs · proof on Earn' },
  { name: 'App install 100', platform: 'app', service_kind: 'install', order_category: 'installs', quantity: 100, priceNgn: 31350, unit: 'installs', category: 'regular', delivery: 'real', blurb: 'Real people · installs · proof on Earn' },
  { name: 'App review 15', platform: 'app', service_kind: 'review', order_category: 'engagement', quantity: 15, priceNgn: 7500, unit: 'reviews', category: 'regular', delivery: 'real', blurb: 'Real people · reviews · proof on Earn' },
  { name: 'App review 25', platform: 'app', service_kind: 'review', order_category: 'engagement', quantity: 25, priceNgn: 12500, unit: 'reviews', category: 'regular', delivery: 'real', blurb: 'Real people · reviews · proof on Earn' },
  { name: 'App review 40', platform: 'app', service_kind: 'review', order_category: 'engagement', quantity: 40, priceNgn: 20000, unit: 'reviews', category: 'regular', delivery: 'real', blurb: 'Real people · reviews · proof on Earn' },
  { name: 'App review 50', platform: 'app', service_kind: 'review', order_category: 'engagement', quantity: 50, priceNgn: 25000, unit: 'reviews', category: 'regular', delivery: 'real', blurb: 'Real people · reviews · proof on Earn' },
  { name: 'App review 75', platform: 'app', service_kind: 'review', order_category: 'engagement', quantity: 75, priceNgn: 37500, unit: 'reviews', category: 'regular', delivery: 'real', blurb: 'Real people · reviews · proof on Earn' },
  { name: 'App review 100', platform: 'app', service_kind: 'review', order_category: 'engagement', quantity: 100, priceNgn: 47500, unit: 'reviews', category: 'regular', delivery: 'real', blurb: 'Real people · reviews · proof on Earn' },
  { name: 'App download 15', platform: 'app', service_kind: 'download', order_category: 'installs', quantity: 15, priceNgn: 4500, unit: 'downloads', category: 'regular', delivery: 'real', blurb: 'Real people · downloads · proof on Earn' },
  { name: 'App download 25', platform: 'app', service_kind: 'download', order_category: 'installs', quantity: 25, priceNgn: 7500, unit: 'downloads', category: 'regular', delivery: 'real', blurb: 'Real people · downloads · proof on Earn' },
  { name: 'App download 40', platform: 'app', service_kind: 'download', order_category: 'installs', quantity: 40, priceNgn: 12000, unit: 'downloads', category: 'regular', delivery: 'real', blurb: 'Real people · downloads · proof on Earn' },
  { name: 'App download 50', platform: 'app', service_kind: 'download', order_category: 'installs', quantity: 50, priceNgn: 15000, unit: 'downloads', category: 'regular', delivery: 'real', blurb: 'Real people · downloads · proof on Earn' },
  { name: 'App download 75', platform: 'app', service_kind: 'download', order_category: 'installs', quantity: 75, priceNgn: 22500, unit: 'downloads', category: 'regular', delivery: 'real', blurb: 'Real people · downloads · proof on Earn' },
  { name: 'App download 100', platform: 'app', service_kind: 'download', order_category: 'installs', quantity: 100, priceNgn: 28500, unit: 'downloads', category: 'regular', delivery: 'real', blurb: 'Real people · downloads · proof on Earn' },
]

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
