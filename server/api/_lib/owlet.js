const OWLET_URL = (process.env.OWLET_API_URL || 'https://theowlet.com/api/v2').replace(/\/$/, '')

export function owletKey() {
  const k = (process.env.OWLET_API_KEY || '').trim()
  if (!k) throw new Error('OWLET_API_KEY not set on server')
  return k
}

export function owletConfigured() {
  return Boolean((process.env.OWLET_API_KEY || '').trim())
}

export function markupPercent() {
  const n = Number(process.env.OWLET_MARKUP_PERCENT || 40)
  return Number.isFinite(n) && n >= 0 ? n : 40
}

/** Apply markup to Owlet rate (often per 1000) → sell price NGN for quantity */
export function sellPriceNgn(rate, quantity, markupPct = markupPercent()) {
  const r = Number(rate)
  const q = Number(quantity)
  if (!Number.isFinite(r) || !Number.isFinite(q) || q <= 0) return 0
  // rate is typically cost per 1000 units
  const cost = (r * q) / 1000
  return Math.ceil(cost * (1 + markupPct / 100))
}

export async function owletRequest(params) {
  const body = new URLSearchParams()
  body.set('key', owletKey())
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null || v === '') continue
    body.set(k, String(v))
  }
  const res = await fetch(OWLET_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
    body,
  })
  const text = await res.text()
  let data
  try {
    data = JSON.parse(text)
  } catch {
    data = { raw: text }
  }
  return { ok: res.ok, status: res.status, data }
}
