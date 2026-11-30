import { useCallback, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Alert, Badge, Button, Card, Form, Spinner, Table } from 'react-bootstrap'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { formatMoney } from '../lib/money'
import { useToast } from '../contexts/ToastContext'
import PageHeader from '../components/PageHeader'

type Svc = {
  service: string | number
  name: string
  category?: string
  rate: number
  min: number | string
  max: number | string
  refill?: boolean
  sample_price_ngn?: number
  price_per_1000_ngn?: number
}

async function api(body: Record<string, unknown>) {
  const { data: sess } = await supabase.auth.getSession()
  const token = sess.session?.access_token
  if (!token) throw new Error('Login required')
  const res = await fetch('/api/owlet/proxy', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  })
  const j = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(j.error || j.message || 'Request failed')
  return j
}

export default function Growth() {
  const { user, profile, refreshProfile } = useAuth() as {
    user: { id: string } | null
    profile: { balance?: number } | null
    refreshProfile?: () => Promise<void>
  }
  const toast = useToast()
  const [params] = useSearchParams()
  const [q, setQ] = useState(() => params.get('q') || 'instagram')
  const [services, setServices] = useState<Svc[]>([])
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const [pick, setPick] = useState<Svc | null>(null)
  const [link, setLink] = useState('')
  const [qty, setQty] = useState('100')
  const [price, setPrice] = useState(0)
  const [busy, setBusy] = useState(false)
  const [orders, setOrders] = useState<Record<string, unknown>[]>([])

  const bal = Number(profile?.balance || 0)

  const loadOrders = useCallback(async () => {
    if (!user) return
    const { data } = await supabase
      .from('growth_orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(30)
    setOrders((data as Record<string, unknown>[]) || [])
  }, [user?.id])

  useEffect(() => {
    void loadOrders()
  }, [loadOrders])

  useEffect(() => {
    const qq = params.get('q')
    if (qq) {
      setQ(qq)
      // user can press Search; optional auto
    }
  }, [params])

  useEffect(() => {
    if (!pick) {
      setPrice(0)
      return
    }
    const quantity = Number(qty) || 0
    void api({ action: 'quote', rate: pick.rate, quantity })
      .then((j) => setPrice(Number(j.price_ngn) || 0))
      .catch(() => setPrice(0))
  }, [pick, qty])

  const search = async () => {
    setErr(null)
    setLoading(true)
    try {
      const j = await api({ action: 'services', q, limit: 60 })
      setServices((j.services as Svc[]) || [])
      if (!(j.services as Svc[])?.length) setErr('No services match — try instagram, tiktok, nigeria, sabi')
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Failed')
      setServices([])
    } finally {
      setLoading(false)
    }
  }

  const order = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!pick) return
    setErr(null)
    setMsg(null)
    setBusy(true)
    try {
      const j = await api({
        action: 'order',
        service: pick.service,
        service_name: pick.name,
        link: link.trim(),
        quantity: Number(qty),
        rate: pick.rate,
      })
      setMsg(`Ordered · paid ${formatMoney(j.paid_ngn)} · #${j.owlet_order_id}`)
      toast.success('Growth order placed')
      setLink('')
      setPick(null)
      await refreshProfile?.()
      await loadOrders()
    } catch (ex) {
      const m = ex instanceof Error ? ex.message : 'Failed'
      setErr(m)
      toast.error(m)
      await refreshProfile?.()
    } finally {
      setBusy(false)
    }
  }

  const refreshStatus = async (id: string) => {
    try {
      await api({ action: 'status', id })
      await loadOrders()
      toast.success('Status updated')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Status failed')
    }
  }

  const cancelOrder = async (id: string) => {
    if (!confirm('Cancel this order?')) return
    try {
      await api({ action: 'cancel', id })
      await refreshProfile?.()
      await loadOrders()
      toast.success('Cancel requested')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Cancel failed')
    }
  }

  const refillOrder = async (id: string) => {
    try {
      await api({ action: 'refill', id })
      await loadOrders()
      toast.success('Refill requested')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Refill failed')
    }
  }

  if (!user) {
    return (
      <div className="page-enter">
        <p>
          <Link to="/login">Login</Link> to order growth services.
        </p>
      </div>
    )
  }

  return (
    <div className="page-enter">
      <PageHeader title="Growth · supplier" lead="Supplier / non-real only · live Owlet rates · wallet pay · not Earn users." />

      <div className="stat-card mb-3">
        <div className="text-muted small">Wallet</div>
        <div className="stat-value">{formatMoney(bal)}</div>
        <Link to="/account" className="small">
          Account →
        </Link>
      </div>

      {msg && (
        <Alert variant="success" dismissible onClose={() => setMsg(null)}>
          {msg}
        </Alert>
      )}
      {err && (
        <Alert variant="danger" dismissible onClose={() => setErr(null)}>
          {err}
        </Alert>
      )}

      <Card className="rs-card rs-card-static mb-3">
        <Card.Body>
          <Form
            className="d-flex flex-wrap gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              void search()
            }}
          >
            <Form.Control
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search: instagram, tiktok, nigeria, sabi…"
              style={{ maxWidth: 280 }}
            />
            <Button type="submit" disabled={loading}>
              {loading ? <Spinner size="sm" /> : 'Search'}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {services.length > 0 && (
        <div className="table-responsive mb-4">
          <Table size="sm" hover className="rs-card">
            <thead>
              <tr>
                <th>Service</th>
                <th>From ₦</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
                <tr key={String(s.service)}>
                  <td className="small">
                    <div className="fw-semibold">{s.name}</div>
                    <span className="text-muted">
                      {s.category} · min {s.min}
                    </span>
                  </td>
                  <td className="small">{formatMoney(s.sample_price_ngn || s.price_per_1000_ngn || 0)}</td>
                  <td>
                    <Button size="sm" variant="outline-primary" onClick={() => {
                      setPick(s)
                      setQty(String(s.min || 100))
                    }}>
                      Select
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}

      {pick && (
        <Card className="rs-card rs-card-static mb-4 border-primary">
          <Card.Body>
            <h2 className="h6 fw-bold">{pick.name}</h2>
            <Form onSubmit={(e) => void order(e)}>
              <Form.Group className="mb-2">
                <Form.Label className="small">Link</Form.Label>
                <Form.Control value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://…" required />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label className="small">Quantity</Form.Label>
                <Form.Control
                  type="number"
                  min={Number(pick.min) || 1}
                  max={Number(pick.max) || undefined}
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  required
                />
              </Form.Group>
              <p className="mb-2">
                You pay <strong>{formatMoney(price)}</strong>
                {price > bal && <span className="text-danger small ms-2">Insufficient balance</span>}
              </p>
              <div className="d-flex gap-2">
                <Button type="submit" disabled={busy || price > bal || price < 50}>
                  {busy ? 'Ordering…' : 'Pay from wallet'}
                </Button>
                <Button type="button" variant="outline-secondary" onClick={() => setPick(null)}>
                  Cancel
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      )}

      <h2 className="h6 fw-bold">My growth orders</h2>
      {orders.length === 0 ? (
        <p className="small text-muted">None yet.</p>
      ) : (
        <div className="d-flex flex-column gap-2">
          {orders.map((o) => {
            const proofs = Array.isArray(o.proofs) ? (o.proofs as { key?: string; value?: unknown }[]) : []
            return (
              <Card key={String(o.id)} className="rs-card rs-card-static">
                <Card.Body className="py-2">
                  <div className="d-flex flex-wrap justify-content-between gap-2">
                    <div className="min-w-0">
                      <div className="fw-semibold text-truncate">{String(o.service_name || o.service_id)}</div>
                      <div className="small text-muted text-truncate">{String(o.link)}</div>
                      <div className="small">
                        x{String(o.quantity)} · {formatMoney(o.user_paid_ngn || 0)} ·{' '}
                        <Badge bg={o.status === 'completed' ? 'success' : o.status === 'failed' || o.status === 'canceled' ? 'secondary' : 'primary'}>
                          {String(o.status)}
                        </Badge>
                        {o.owlet_status ? <span className="text-muted"> · {String(o.owlet_status)}</span> : null}
                      </div>
                      {proofs.length > 0 && (
                        <ul className="small mb-0 mt-1">
                          {proofs.slice(0, 4).map((p, i) => (
                            <li key={i}>
                              {p.key ? `${p.key}: ` : ''}
                              {typeof p.value === 'string' && String(p.value).startsWith('http') ? (
                                <a href={String(p.value)} target="_blank" rel="noreferrer">
                                  proof
                                </a>
                              ) : (
                                String(p.value)
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="d-flex flex-wrap gap-1 align-items-start">
                      <Button size="sm" variant="outline-secondary" onClick={() => void refreshStatus(String(o.id))}>
                        Status
                      </Button>
                      {o.status === 'completed' || o.status === 'partial' ? (
                        <Button size="sm" variant="outline-primary" onClick={() => void refillOrder(String(o.id))}>
                          Refill
                        </Button>
                      ) : null}
                      {o.status === 'processing' || o.status === 'pending' ? (
                        <Button size="sm" variant="outline-danger" onClick={() => void cancelOrder(String(o.id))}>
                          Cancel
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </Card.Body>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
