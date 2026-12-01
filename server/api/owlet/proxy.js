import { adminClient } from '../_lib/supabaseAdmin.js'
import { owletConfigured, owletRequest, markupPercent, sellPriceNgn } from '../_lib/owlet.js'

async function requireUser(req) {
  const auth = req.headers.authorization || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : ''
  if (!token) return { error: 'Login required', status: 401 }
  const sb = adminClient()
  const { data: userData, error: userErr } = await sb.auth.getUser(token)
  if (userErr || !userData?.user) return { error: 'Invalid session', status: 401 }
  const { data: prof } = await sb.from('profiles').select('role').eq('id', userData.user.id).maybeSingle()
  return { sb, user: userData.user, isAdmin: prof?.role === 'admin', token }
}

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
      })
    }

    const authz = await requireUser(req)
    if (authz.error) return res.status(authz.status).json({ error: authz.error })
    const { sb, user, isAdmin } = authz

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


    // —— category list (Owlet-style structure, our markup metadata) ——
    if (action === 'categories') {
      const r = await owletRequest({ action: 'services' })
      if (!Array.isArray(r.data)) return res.status(400).json({ error: 'Bad services response', detail: r.data })
      const counts = {}
      for (const s of r.data) {
        const c = String(s.category || 'Other').trim() || 'Other'
        if (!counts[c]) counts[c] = { category: c, count: 0, sample: s.name }
        counts[c].count++
      }
      const categories = Object.values(counts).sort((a, b) => b.count - a.count)
      return res.status(200).json({ count: categories.length, categories, source: 'network' })
    }

    if (action === 'mirror_real') {
      // Suggest Real-people packs from live network categories (structure only + our pricing hints)
      const r = await owletRequest({ action: 'services' })
      if (!Array.isArray(r.data)) return res.status(400).json({ error: 'Bad services response', detail: r.data })
      const markup = markupPercent()
      const byKey = new Map()
      for (const s of r.data) {
        const cat = String(s.category || '')
        const name = String(s.name || '')
        const key = cat || name
        if (!key) continue
        if (byKey.has(key)) continue
        const rate = Number(s.rate)
        const min = Number(s.min) || 100
        byKey.set(key, {
          network_category: cat,
          network_name: name,
          network_service: s.service,
          network_min: s.min,
          network_max: s.max,
          network_rate: rate,
          network_sample_price_ngn: sellPriceNgn(rate, min, markup),
          // Real people should price higher — ops multiplies in UI catalog
          suggested_real_multiplier: 3,
          suggested_real_price_ngn: Math.ceil(sellPriceNgn(rate, min, markup) * 3),
          delivery: 'real',
          note: 'Clone structure into Real catalog; delivery is Earn proofs, not network.',
        })
      }
      const suggestions = Array.from(byKey.values()).slice(0, Math.min(Number(body.limit) || 100, 300))
      return res.status(200).json({ count: suggestions.length, suggestions })
    }

    // —— catalog (public logged-in, marked up) ——
    if (action === 'services') {
      const r = await owletRequest({ action: 'services' })
      if (!Array.isArray(r.data)) return res.status(400).json({ error: 'Bad services response', detail: r.data })
      let list = r.data
      const q = String(body.q || '').toLowerCase()
      if (q) {
        list = list.filter(
          (s) =>
            String(s.name || '').toLowerCase().includes(q) ||
            String(s.category || '').toLowerCase().includes(q)
        )
      }
      const markup = markupPercent()
      const services = list.slice(0, Math.min(Number(body.limit) || 80, 200)).map((s) => {
        const rate = Number(s.rate)
        const sampleQty = Math.max(Number(s.min) || 100, 100)
        return {
          service: s.service,
          name: s.name,
          type: s.type,
          category: s.category,
          rate,
          min: s.min,
          max: s.max,
          refill: s.refill,
          cancel: s.cancel,
          markup_percent: markup,
          sample_qty: sampleQty,
          sample_price_ngn: sellPriceNgn(rate, sampleQty, markup),
          price_per_1000_ngn: sellPriceNgn(rate, 1000, markup),
        }
      })
      return res.status(200).json({ count: services.length, markup_percent: markup, services })
    }

    if (action === 'quote') {
      const rate = Number(body.rate)
      const quantity = Number(body.quantity)
      const price = sellPriceNgn(rate, quantity)
      return res.status(200).json({ price_ngn: price, markup_percent: markupPercent() })
    }

    if (action === 'balance') {
      if (!isAdmin) return res.status(403).json({ error: 'Admin only' })
      const r = await owletRequest({ action: 'balance' })
      return res.status(r.ok ? 200 : 400).json(r.data)
    }

    // —— place order: debit user then Owlet add ——
    if (action === 'order') {
      const service = body.service
      const link = String(body.link || '').trim()
      const quantity = Number(body.quantity)
      const rate = Number(body.rate)
      const serviceName = String(body.service_name || '')
      if (!service || !link || !quantity) {
        return res.status(400).json({ error: 'service, link, quantity required' })
      }
      const price = sellPriceNgn(rate, quantity)
      if (price < 50) return res.status(400).json({ error: 'Order too small (min ₦50 after markup)' })

      // Debit via RPC as user — need user-scoped client for auth.uid()
      // Use service role debit after verifying balance
      const { data: prof } = await sb.from('profiles').select('balance').eq('id', user.id).single()
      if (!prof || Number(prof.balance) < price) {
        return res.status(400).json({ error: 'Insufficient wallet balance' })
      }

      const { data: ins, error: insErr } = await sb
        .from('growth_orders')
        .insert({
          user_id: user.id,
          service_id: String(service),
          service_name: serviceName || null,
          link,
          quantity,
          user_paid_ngn: price,
          cost_estimate_ngn: (Number(rate) * quantity) / 1000,
          status: 'pending',
        })
        .select('id')
        .single()

      if (insErr || !ins) {
        return res.status(500).json({
          error: insErr?.message || 'Could not create order — run growth_orders.sql',
        })
      }

      const { error: balErr } = await sb
        .from('profiles')
        .update({ balance: Number(prof.balance) - price })
        .eq('id', user.id)
        .gte('balance', price)

      if (balErr) {
        await sb.from('growth_orders').delete().eq('id', ins.id)
        return res.status(400).json({ error: 'Balance update failed' })
      }

      const params = { action: 'add', service, link, quantity }
      if (body.comments) params.comments = body.comments
      const r = await owletRequest(params)

      if (!r.data?.order && r.data?.error) {
        await sb.from('profiles').update({ balance: Number(prof.balance) }).eq('id', user.id)
        await sb
          .from('growth_orders')
          .update({ status: 'failed', error_message: String(r.data.error), updated_at: new Date().toISOString() })
          .eq('id', ins.id)
        return res.status(400).json({ error: r.data.error || 'Owlet order failed', detail: r.data })
      }

      if (!r.data?.order) {
        await sb.from('profiles').update({ balance: Number(prof.balance) }).eq('id', user.id)
        await sb
          .from('growth_orders')
          .update({ status: 'failed', error_message: 'No order id from Owlet', updated_at: new Date().toISOString() })
          .eq('id', ins.id)
        return res.status(400).json({ error: 'Owlet did not return order id', detail: r.data })
      }

      await sb
        .from('growth_orders')
        .update({
          owlet_order_id: String(r.data.order),
          status: 'processing',
          owlet_status: 'Pending',
          updated_at: new Date().toISOString(),
        })
        .eq('id', ins.id)

      return res.status(200).json({
        ok: true,
        id: ins.id,
        owlet_order_id: String(r.data.order),
        paid_ngn: price,
      })
    }

    // —— sync status (+ proofs if present) ——
    if (action === 'status') {
      const id = body.id // our uuid
      const owletOrder = body.order // owlet id
      let row = null
      if (id) {
        const { data } = await sb.from('growth_orders').select('*').eq('id', id).maybeSingle()
        row = data
        if (row && row.user_id !== user.id && !isAdmin) return res.status(403).json({ error: 'Forbidden' })
      }
      const oid = owletOrder || row?.owlet_order_id
      if (!oid) return res.status(400).json({ error: 'order or id required' })

      const r = await owletRequest({ action: 'status', order: oid })
      const st = r.data || {}
      const mapped = mapOwletStatus(st.status)

      if (row) {
        const proofs = extractProofs(st)
        await sb
          .from('growth_orders')
          .update({
            owlet_status: st.status || row.owlet_status,
            remains: st.remains != null ? String(st.remains) : row.remains,
            start_count: st.start_count != null ? String(st.start_count) : row.start_count,
            charge: st.charge != null ? String(st.charge) : row.charge,
            status: mapped || row.status,
            proofs: proofs.length ? proofs : row.proofs,
            updated_at: new Date().toISOString(),
          })
          .eq('id', row.id)
      }

      return res.status(200).json({ ...st, mapped_status: mapped, id: row?.id })
    }

    if (action === 'cancel') {
      const id = body.id
      if (!id) return res.status(400).json({ error: 'id required' })
      const { data: row } = await sb.from('growth_orders').select('*').eq('id', id).maybeSingle()
      if (!row) return res.status(404).json({ error: 'Not found' })
      if (row.user_id !== user.id && !isAdmin) return res.status(403).json({ error: 'Forbidden' })
      if (!row.owlet_order_id) return res.status(400).json({ error: 'No supplier order' })

      const r = await owletRequest({ action: 'cancel', orders: row.owlet_order_id })
      // Owlet may return array of results
      await sb
        .from('growth_orders')
        .update({
          status: 'canceled',
          owlet_status: 'Canceled',
          updated_at: new Date().toISOString(),
          error_message: JSON.stringify(r.data).slice(0, 500),
        })
        .eq('id', id)

      // Refund if still early (admin can also refund_growth_order)
      if (['pending', 'processing'].includes(row.status)) {
        await sb.rpc('refund_growth_order', { p_order_id: id, p_error: 'canceled' }).catch(() => null)
      }

      return res.status(200).json({ ok: true, owlet: r.data })
    }

    if (action === 'refill') {
      const id = body.id
      if (!id) return res.status(400).json({ error: 'id required' })
      const { data: row } = await sb.from('growth_orders').select('*').eq('id', id).maybeSingle()
      if (!row) return res.status(404).json({ error: 'Not found' })
      if (row.user_id !== user.id && !isAdmin) return res.status(403).json({ error: 'Forbidden' })
      if (!row.owlet_order_id) return res.status(400).json({ error: 'No supplier order' })

      const r = await owletRequest({ action: 'refill', order: row.owlet_order_id })
      const refillId = r.data?.refill != null ? String(r.data.refill) : null
      if (refillId) {
        await sb.from('growth_orders').update({ refill_id: refillId, updated_at: new Date().toISOString() }).eq('id', id)
      }
      return res.status(r.data?.error ? 400 : 200).json(r.data)
    }

    if (action === 'refill_status') {
      const refill = body.refill
      if (!refill) return res.status(400).json({ error: 'refill required' })
      const r = await owletRequest({ action: 'refill_status', refill })
      return res.status(200).json(r.data)
    }

    return res.status(400).json({
      error: 'Unknown action',
      allowed: ['services', 'quote', 'order', 'status', 'cancel', 'refill', 'refill_status', 'balance'],
    })
  } catch (e) {
    console.error('owlet proxy', e)
    return res.status(500).json({ error: e.message || 'Owlet error' })
  }
}

function mapOwletStatus(s) {
  const x = String(s || '').toLowerCase()
  if (x.includes('complete')) return 'completed'
  if (x.includes('partial')) return 'partial'
  if (x.includes('cancel')) return 'canceled'
  if (x.includes('fail') || x.includes('error')) return 'failed'
  if (x.includes('progress') || x.includes('pending') || x.includes('processing')) return 'processing'
  return null
}

function extractProofs(st) {
  const out = []
  if (!st || typeof st !== 'object') return out
  for (const [k, v] of Object.entries(st)) {
    if (/proof|screenshot|before|after|image|url/i.test(k) && v) {
      out.push({ key: k, value: v })
    }
  }
  if (Array.isArray(st.proofs)) out.push(...st.proofs.map((p) => ({ value: p })))
  return out
}
