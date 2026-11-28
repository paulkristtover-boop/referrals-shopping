import { adminClient } from '../_lib/supabaseAdmin.js'
import { flwSecret, flwFetch } from '../_lib/flutterwave.js'

/**
 * POST { orderId }
 * Completes a pending bill_orders row via Flutterwave /v3/bills
 * Auth: Bearer user access token (order owner)
 */
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' })

  try {
    try {
      flwSecret()
    } catch {
      return res.status(500).json({
        error: 'FLW_SECRET_KEY missing on Vercel. Bill pay needs Flutterwave Bills enabled on your account.',
      })
    }

    const auth = req.headers.authorization || ''
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : ''
    if (!token) return res.status(401).json({ error: 'Login required' })

    const sb = adminClient()
    const { data: userData, error: userErr } = await sb.auth.getUser(token)
    if (userErr || !userData?.user) return res.status(401).json({ error: 'Invalid session' })
    const uid = userData.user.id

    let body = req.body
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body || '{}')
      } catch {
        return res.status(400).json({ error: 'Invalid JSON' })
      }
    }
    body = body || {}
    const orderId = body.orderId
    if (!orderId) return res.status(400).json({ error: 'orderId required' })

    const { data: order, error: oErr } = await sb
      .from('bill_orders')
      .select('*')
      .eq('id', orderId)
      .maybeSingle()

    if (oErr || !order) return res.status(404).json({ error: 'Bill order not found' })
    if (order.user_id !== uid) return res.status(403).json({ error: 'Not your order' })
    if (order.status !== 'pending') {
      return res.status(400).json({ error: `Order already ${order.status}` })
    }

    const amount = Math.round(Number(order.amount))
    if (!Number.isFinite(amount) || amount < 50) {
      return res.status(400).json({ error: 'Invalid amount' })
    }

    // Normalize NG phone for airtime/data
    let customer = String(order.customer).replace(/\s+/g, '')
    if (order.category === 'airtime' || order.category === 'data') {
      if (customer.startsWith('0') && customer.length === 11) {
        customer = '234' + customer.slice(1)
      } else if (customer.startsWith('+234')) {
        customer = customer.slice(1)
      }
    }

    const ref = `rs_bill_${String(order.id).replace(/-/g, '').slice(0, 18)}`

    // Flutterwave bill payment — type is biller product code
    const payload = {
      country: 'NG',
      customer,
      amount,
      type: order.biller_code,
      reference: ref,
      recurrence: 'ONCE',
    }

    const { ok, status, data } = await flwFetch('/bills', {
      method: 'POST',
      body: JSON.stringify(payload),
    })

    if (!ok || data?.status !== 'success') {
      const msg = data?.message || data?.data?.message || `Bill failed (HTTP ${status})`
      // Refund wallet
      await sb.rpc('refund_bill_order', { p_order_id: orderId, p_error: msg }).catch(async () => {
        await sb
          .from('bill_orders')
          .update({ status: 'failed', error_message: msg, flw_response: data || {} })
          .eq('id', orderId)
        await sb.rpc('refund_bill_order', { p_order_id: orderId, p_error: msg }).catch(() => null)
      })
      // try mark failed if refund helper unavailable
      await sb
        .from('bill_orders')
        .update({ status: 'failed', error_message: msg, flw_response: data || {} })
        .eq('id', orderId)
        .eq('status', 'pending')
      return res.status(400).json({ error: msg, detail: data })
    }

    const txId = data?.data?.tx_ref || data?.data?.flw_ref || data?.data?.reference || ref
    await sb
      .from('bill_orders')
      .update({
        status: 'success',
        flw_reference: ref,
        flw_tx_id: String(txId),
        flw_response: data,
      })
      .eq('id', orderId)

    return res.status(200).json({
      ok: true,
      orderId,
      reference: ref,
      amount,
      message: 'Payment successful',
      data: data?.data || data,
    })
  } catch (e) {
    console.error('bills-pay', e)
    return res.status(500).json({ error: e.message || 'Bill pay failed' })
  }
}
