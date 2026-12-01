import {
  MIRRORED_NETWORK_CATEGORIES,
  REAL_QTY_TIERS,
  realPriceNgn,
} from './networkTaxonomy'

const PLATFORM_NAME: Record<string, string> = {
  web: 'Website / link',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  facebook: 'Facebook',
  x: 'X',
  telegram: 'Telegram',
  whatsapp: 'WhatsApp',
  threads: 'Threads',
  linkedin: 'LinkedIn',
  snapchat: 'Snapchat',
  discord: 'Discord',
  reddit: 'Reddit',
  audiomack: 'Audiomack',
  spotify: 'Spotify',
  app: 'Mobile app',
}

const KIND_NAME: Record<string, string> = {
  referral_signup: 'signups',
  follow: 'follows',
  like: 'likes',
  view: 'views',
  comment: 'comments',
  share: 'shares',
  save: 'saves',
  subscribe: 'subs',
  repost: 'reposts',
  join: 'joins',
  install: 'installs',
  download: 'downloads',
  story: 'story views',
  review: 'reviews',
  vote: 'votes',
  watch: 'watches',
}

const SHORT: Record<string, string> = {
  web: 'Link',
  instagram: 'IG',
  tiktok: 'TT',
  youtube: 'YT',
  facebook: 'FB',
  x: 'X',
  telegram: 'TG',
  whatsapp: 'WA',
  threads: 'TH',
  linkedin: 'LI',
  snapchat: 'SC',
  discord: 'DC',
  reddit: 'RD',
  audiomack: 'AM',
  spotify: 'SP',
  app: 'App',
}

function orderCat(kind: string) {
  if (kind === 'referral_signup') return 'traffic'
  if (kind === 'install' || kind === 'download') return 'installs'
  if (kind === 'join') return 'community'
  if (kind === 'view' || kind === 'story' || kind === 'watch') return 'content'
  if (kind === 'vote') return 'votes'
  return 'engagement'
}

/** Plain objects — catalog.ts casts to CatalogPack[] */
export function buildRealCatalogFromNetworkMirror() {
  const packs: Record<string, unknown>[] = []
  const seen = new Set<string>()

  for (const cat of MIRRORED_NETWORK_CATEGORIES) {
    for (const kind of cat.kinds) {
      const tiers = REAL_QTY_TIERS[kind] || [25, 50]
      for (const qty of tiers) {
        const key = `${cat.platform}:${kind}:${qty}`
        if (seen.has(key)) continue
        seen.add(key)
        const short = SHORT[cat.platform] || cat.platform
        const unit = KIND_NAME[kind] || kind
        packs.push({
          name: `${short} ${kind} ${qty}`,
          platform: cat.platform,
          service_kind: kind,
          order_category: orderCat(kind),
          quantity: qty,
          priceNgn: realPriceNgn(kind, qty),
          unit,
          category: 'regular',
          delivery: 'real',
          blurb: `Real people · ${PLATFORM_NAME[cat.platform] || cat.platform} · ${unit} · proof on Earn`,
        })
      }
    }
  }
  return packs
}

export const REAL_PEOPLE_FROM_NETWORK = buildRealCatalogFromNetworkMirror()
