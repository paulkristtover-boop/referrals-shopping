/** Owlet / Perfect Panel v2 client — https://theowlet.com/api/v2 */
const OWLET_URL = (process.env.OWLET_API_URL || 'https://theowlet.com/api/v2').replace(/\/$/, '')

export function owletKey() {
  const k = (process.env.OWLET_API_KEY || '').trim()
  if (!k) throw new Error('OWLET_API_KEY not set on server')
  return k
}

export function owletConfigured() {
  return Boolean((process.env.OWLET_API_KEY || '').trim())
}

/**
 * @param {Record<string, string | number | undefined>} params
 */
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
