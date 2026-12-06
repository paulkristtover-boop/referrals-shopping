/** Referrals Shopping — Nigeria-first marketplace, AI-assisted web */

export const BRAND = 'Referrals Shopping'
export const BRAND_SHORT = 'RS'
export const BRAND_TAGLINE = "Nigeria's real-people delivery marketplace"
export const BRAND_SUB = 'Buy delivery · Earn from jobs · Get paid in ₦'
export const BRAND_AI = ''
export const LOCALE = 'en-NG'
export const CURRENCY_NOTE = 'All amounts in Nigerian Naira (₦)'

export const TG = 'https://t.me/referralshopping'
export const IG =
  'https://www.instagram.com/referralshopping?vrfl=bjdsOXFyZ2tteDZt'
export const IG_HANDLE = '@referralshopping'

export const SOCIAL = {
  telegram: TG,
  instagram: IG,
} as const


/** WhatsApp group or business number for updates (digits only for wa.me, or full group invite URL) */
export const WA_GROUP =
  (typeof import.meta !== 'undefined' && (import.meta as { env?: Record<string, string> }).env?.VITE_WA_GROUP) ||
  ''
export const WA_UPDATES_ENABLED = Boolean(WA_GROUP)


/** MSport affiliate / register link (set VITE_MSPORT_AFFILIATE_URL in Vercel) */
export const MSPORT_AFFILIATE_URL =
  (typeof import.meta !== 'undefined' && (import.meta as { env?: Record<string, string> }).env?.VITE_MSPORT_AFFILIATE_URL) ||
  'https://www.msport.com/ng'
export const MSPORT_CODES_DISCLAIMER =
  'Booking codes load selections only. They are not fixed games, sure tips, or guaranteed wins. 18+ only. Bet responsibly.'


/** Operator details shown on Legal / cookies / invoices */
export const BUSINESS = {
  legalName: 'Referrals Shopping',
  tradeName: 'Referrals Shopping',
  region: 'Nigeria',
  supportEmail: 'support@referrals-shopping.app',
  supportPath: '/support',
  currency: 'NGN',
  minAge: 18,
  dataRetentionNote: 'Account and order records kept as needed for payments, fraud prevention, and legal duties.',
} as const
