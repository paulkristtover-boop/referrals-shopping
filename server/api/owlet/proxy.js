import { adminClient } from '../_lib/supabaseAdmin.js'
import { owletConfigured, owletRequest } from '../_lib/owlet.js'

/**
 * POST { action, ...fields }
 * actions: balance | services | add | status
 * Auth: Bearer user JWT (admin for services/add; any logged-in for status of own orders later)
 * For growth experiment: admin-only until public catalog is priced.
 */
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' })

  try {
    if (!owletConfigured()) {
      return res.status(503).json({
        error: 'Owlet not configured',
        need: ['OWLET_API_KEY'],
        docs: 'https://the-owlet.com/buy/smm-api',
        hint: 'Create key on Owlet Account/Developers, fund NGN wallet, set OWLET_API_KEY on Vercel.',
      })
    }

    const auth = req.headers.authorization || ''
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : ''
    if (!token) return res.status(401).json({ error: 'Login required' })

    const sb = adminClient()
    const { data: userData, error: userErr } = await sb.auth.getUser(token)
    if (userErr || !userData?.user) return res.status(401).json({ error: 'Invalid session' })

    const { data: prof } = await sb.from('profiles').select('role').eq('id', userData.user.id).maybeSingle()
    const isAdmin = prof?.role === 'admin'

    let body = req.body
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body || '{}')
      } catch {
        return res.status(400).json({ error: 'Invalid JSON' })
      }
    }
    body = body || {}
    const action = String(body.action || '').toLowerCase()

    if (!['balance', 'services', 'add', 'status'].includes(action)) {
      return res.status(400).json({ error: 'action must be balance|services|add|status' })
    }

    // Public users: only status for now; catalog/order is admin until margins set
    if (!isAdmin && action !== 'status') {
      return res.status(403).json({ error: 'Admin only until Growth storefront is priced' })
    }

    if (action === 'balance') {
      const r = await owletRequest({ action: 'balance' })
      return res.status(r.ok ? 200 : 400).json(r.data)
    }

    if (action === 'services') {
      const r = await owletRequest({ action: 'services' })
      if (!r.ok) return res.status(400).json(r.data)
      let list = Array.isArray(r.data) ? r.data : []
      // optional filter: SABI / Nigeria
      const q = String(body.q || '').toLowerCase()
      if (q) {
        list = list.filter(
          (s) =>
            String(s.name || '').toLowerCase().includes(q) ||
            String(s.category || '').toLowerCase().includes(q)
        )
      }
      const limit = Math.min(Number(body.limit) || 100, 500)
      return res.status(200).json({ count: list.length, services: list.slice(0, limit) })
    }

    if (action === 'status') {
      const order = body.order
      if (!order) return res.status(400).json({ error: 'order required' })
      const r = await owletRequest({ action: 'status', order })
      return res.status(r.ok ? 200 : 400).json(r.data)
    }

    if (action === 'add') {
      const service = body.service
      const link = body.link
      const quantity = body.quantity
      if (!service || !link || !quantity) {
        return res.status(400).json({ error: 'service, link, quantity required' })
      }
      const params = {
        action: 'add',
        service,
        link,
        quantity,
      }
      // SABI / custom fields if Owlet supports them
      if (body.comments) params.comments = body.comments
      if (body.runs) params.runs = body.runs
      if (body.interval) params.interval = body.interval
      const r = await owletRequest(params)
      return res.status(r.ok || r.data?.order ? 200 : 400).json(r.data)
    }

    return res.status(400).json({ error: 'Unknown action' })
  } catch (e) {
    console.error('owlet proxy', e)
    return res.status(500).json({ error: e.message || 'Owlet error' })
  }
}
