/**
 * Map network (Owlet-style) category/name → our platform + action.
 * Used to clone structure into Real-people catalog without copying their brand.
 */

type Platform = string
type ServiceKind = string
type OrderCategory = string

export function parseNetworkLabel(category: string, name = ''): {
  platform: Platform | null
  service_kind: ServiceKind | null
  order_category: OrderCategory
} {
  const t = `${category} ${name}`.toLowerCase()

  let platform: Platform | null = null
  if (/instagram|\big\b/.test(t)) platform = 'instagram'
  else if (/tiktok|tik tok/.test(t)) platform = 'tiktok'
  else if (/youtube|yt\b/.test(t)) platform = 'youtube'
  else if (/telegram|tg\b/.test(t)) platform = 'telegram'
  else if (/whatsapp|wa\b/.test(t)) platform = 'whatsapp'
  else if (/facebook|\bfb\b/.test(t)) platform = 'facebook'
  else if (/\btwitter\b|\bx\b|tweet/.test(t)) platform = 'x'
  else if (/threads/.test(t)) platform = 'threads'
  else if (/linkedin/.test(t)) platform = 'linkedin'
  else if (/snapchat|snap\b/.test(t)) platform = 'snapchat'
  else if (/discord/.test(t)) platform = 'discord'
  else if (/reddit/.test(t)) platform = 'reddit'
  else if (/spotify/.test(t)) platform = 'spotify'
  else if (/audiomack/.test(t)) platform = 'audiomack'
  else if (/app store|play store|install|apk/.test(t)) platform = 'app'
  else if (/website|traffic|url|link/.test(t)) platform = 'web'

  let service_kind: ServiceKind | null = null
  if (/follow|follower/.test(t)) service_kind = 'follow'
  else if (/subscriber|subscribe/.test(t)) service_kind = 'subscribe'
  else if (/like/.test(t)) service_kind = 'like'
  else if (/view|play|watch/.test(t)) service_kind = 'view'
  else if (/comment/.test(t)) service_kind = 'comment'
  else if (/share|retweet|repost/.test(t)) service_kind = /repost|retweet/.test(t) ? 'repost' : 'share'
  else if (/save|bookmark/.test(t)) service_kind = 'save'
  else if (/member|join|group|channel/.test(t)) service_kind = 'join'
  else if (/install|download/.test(t)) service_kind = /install/.test(t) ? 'install' : 'download'
  else if (/story/.test(t)) service_kind = 'story'
  else if (/review|rating/.test(t)) service_kind = 'review'
  else if (/vote|poll/.test(t)) service_kind = 'vote'
  else if (/signup|sign up|register|lead/.test(t)) service_kind = 'referral_signup'

  const order_category: OrderCategory =
    service_kind === 'referral_signup'
      ? 'traffic'
      : service_kind === 'install' || service_kind === 'download'
        ? 'installs'
        : service_kind === 'join'
          ? 'community'
          : service_kind === 'view' || service_kind === 'story' || service_kind === 'watch'
            ? 'content'
            : service_kind === 'vote'
              ? 'votes'
              : 'engagement'

  return { platform, service_kind, order_category }
}

/** Typical network panel categories we mirror as OUR real options */
export const MIRRORED_NETWORK_CATEGORIES: {
  category: string
  platform: Platform
  kinds: ServiceKind[]
}[] = [
  { category: 'Instagram', platform: 'instagram', kinds: ['follow', 'like', 'view', 'comment', 'share', 'save', 'story'] },
  { category: 'TikTok', platform: 'tiktok', kinds: ['follow', 'like', 'view', 'comment', 'share', 'repost'] },
  { category: 'YouTube', platform: 'youtube', kinds: ['subscribe', 'view', 'like', 'comment'] },
  { category: 'Facebook', platform: 'facebook', kinds: ['follow', 'like', 'share', 'comment', 'join'] },
  { category: 'X / Twitter', platform: 'x', kinds: ['follow', 'like', 'repost', 'comment'] },
  { category: 'Telegram', platform: 'telegram', kinds: ['join', 'view'] },
  { category: 'WhatsApp', platform: 'whatsapp', kinds: ['join'] },
  { category: 'Threads', platform: 'threads', kinds: ['follow', 'like'] },
  { category: 'LinkedIn', platform: 'linkedin', kinds: ['follow', 'like', 'comment'] },
  { category: 'Snapchat', platform: 'snapchat', kinds: ['follow', 'view'] },
  { category: 'Discord', platform: 'discord', kinds: ['join'] },
  { category: 'Spotify', platform: 'spotify', kinds: ['follow', 'view'] },
  { category: 'Audiomack', platform: 'audiomack', kinds: ['follow', 'view'] },
  { category: 'App installs', platform: 'app', kinds: ['install', 'review'] },
  { category: 'Website / links', platform: 'web', kinds: ['referral_signup'] },
]

/** Real-people unit rates (₦) — higher than bot/network panels */
export const REAL_UNIT_NGN: Partial<Record<ServiceKind, number>> = {
  referral_signup: 70,
  follow: 140,
  like: 55,
  view: 18,
  comment: 300,
  share: 200,
  save: 100,
  subscribe: 300,
  repost: 220,
  join: 125,
  install: 330,
  download: 280,
  story: 70,
  review: 500,
  vote: 80,
  watch: 25,
}

export const REAL_QTY_TIERS: Partial<Record<ServiceKind, number[]>> = {
  referral_signup: [10, 20, 50, 100, 250],
  follow: [15, 25, 50, 100],
  like: [25, 50, 100, 200],
  view: [50, 100, 250, 500],
  comment: [10, 15, 25],
  share: [10, 20, 40],
  save: [15, 30, 50],
  subscribe: [10, 15, 30],
  repost: [10, 20, 40],
  join: [15, 25, 50, 100],
  install: [10, 15, 30, 50],
  download: [10, 20, 40],
  story: [25, 40, 80],
  review: [5, 10, 20],
  vote: [20, 50, 100],
  watch: [50, 100, 200],
}

export function realPriceNgn(kind: ServiceKind, qty: number): number {
  const unit = REAL_UNIT_NGN[kind] ?? 100
  const raw = unit * qty
  // light volume discount
  const factor = qty >= 100 ? 0.92 : qty >= 50 ? 0.96 : 1
  return Math.max(500, Math.round((raw * factor) / 50) * 50)
}
