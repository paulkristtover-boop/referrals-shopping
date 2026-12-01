import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Alert, Badge, Button, Card, Col, Form, Row, Spinner } from 'react-bootstrap'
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

const QUICK_Q = ['instagram', 'tiktok', 'youtube', 'telegram', 'facebook', 'twitter']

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
  const [view, setView] = useState<'shop' | 'orders'>('shop')
  const [categories, setCategories] = useState<{ category: string; count: number }[]>([])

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
    if (!user) return
    void (async () => {
      try {
        const j = await api({ action: 'categories' })
        setCategories((j.categories || []).slice(0, 24))
      } catch {
        /* optional */
      }
    })()
  }, [user?.id])


  useEffect(() => {
    const qq = params.get('q')
    if (qq) setQ(qq)
  }, [params])

  const search = async (query?: string) => {
    const term = (query ?? q).trim()
    if (!term) return
    setLoading(true)
    setErr(null)
    setPick(null)
    try {
      const j = await api({ action: 'services', q: term, limit: 40 })
      const list = (j.services || j.data || []) as Svc[]
      setServices(Array.isArray(list) ? list : [])
      if (!list?.length) setErr('No services for that search — try another platform keyword.')
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : 'Search failed')
      setServices([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (params.get('q')) void search(params.get('q') || undefined)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const quote = async (svc: Svc, quantity: number) => {
    try {
      const j = await api({ action: 'quote', service: svc.service, quantity })
      setPrice(Number(j.price_ngn || j.price || svc.sample_price_ngn || 0))
    } catch {
      const per = Number(svc.price_per_1000_ngn || svc.rate || 0)
      setPrice(per > 0 ? Math.ceil((per * quantity) / 1000) : Number(svc.sample_price_ngn || 0))
    }
  }

  const selectSvc = (svc: Svc) => {
    setPick(svc)
    const min = Number(svc.min) || 10
    setQty(String(min))
    void quote(svc, min)
  }

  const onQty = (v: string) => {
    setQty(v)
    const n = Number(v) || 0
    if (pick && n > 0) void quote(pick, n)
  }

  const order = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!pick || !user) return
    setBusy(true)
    setErr(null)
    setMsg(null)
    try {
      const j = await api({
        action: 'order',
        service: pick.service,
        link: link.trim(),
        quantity: Number(qty),
      })
      setMsg(`Ordered · paid ${formatMoney(j.paid_ngn)} · #${j.network_order_id || j.owlet_order_id || j.order}`)
      toast.success('Order placed')
      setLink('')
      setPick(null)
      await refreshProfile?.()
      await loadOrders()
      setView('orders')
    } catch (e: unknown) {
      const m = e instanceof Error ? e.message : 'Order failed'
      setErr(m)
      toast.error(m)
    } finally {
      setBusy(false)
    }
  }

  const refreshStatus = async (id: string) => {
    try {
      await api({ action: 'status', order_id: id })
      await loadOrders()
      toast.success('Status updated')
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : 'Status failed')
    }
  }

  const refillOrder = async (id: string) => {
    try {
      await api({ action: 'refill', order_id: id })
      await loadOrders()
      toast.success('Refill requested')
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : 'Refill failed')
    }
  }

  const cancelOrder = async (id: string) => {
    try {
      await api({ action: 'cancel', order_id: id })
      await loadOrders()
      toast.success('Cancel requested')
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : 'Cancel failed')
    }
  }

  const filtered = useMemo(() => services, [services])

  if (!user) {
    return (
      <div className="page-enter">
        <PageHeader title="Growth" lead="Supplier / non-real delivery · live network rates." />
        <Alert variant="info">
          <Link to="/login">Login</Link> to order from the partner network.
        </Alert>
      </div>
    )
  }

  return (
    <div className="page-enter growth-page">
      <PageHeader
        title="Growth"
        lead="Supplier / non-real only. Live network rates, pay from wallet. Not Earn users."
        actions={
          <div className="bills-balance-pill">
            <span className="small text-muted">Balance</span>
            <strong className="text-success">{formatMoney(bal)}</strong>
            <Link to="/wallet" className="btn btn-sm btn-outline-primary">
              Fund
            </Link>
          </div>
        }
      />

      <div className="bills-tabs mb-3">
        <button type="button" className={`bills-tab ${view === 'shop' ? 'active' : ''}`} onClick={() => setView('shop')}>
          <i className="bi bi-shop" />
          <span>Shop</span>
        </button>
        <button type="button" className={`bills-tab ${view === 'orders' ? 'active' : ''}`} onClick={() => setView('orders')}>
          <i className="bi bi-receipt" />
          <span>Orders ({orders.length})</span>
        </button>
      </div>

      {err && (
        <Alert variant="danger" dismissible onClose={() => setErr(null)}>
          {err}
        </Alert>
      )}
      {msg && (
        <Alert variant="success" dismissible onClose={() => setMsg(null)}>
          {msg}
        </Alert>
      )}

      {view === 'shop' && (
        <Row className="g-3">
          <Col xs={12} lg={pick ? 6 : 12}>
            <Card className="rs-card rs-card-static mb-0">
              <Card.Body>
                <Form
                  onSubmit={(e) => {
                    e.preventDefault()
                    void search()
                  }}
                  className="growth-search"
                >
                  <Form.Label className="fw-semibold">Search services</Form.Label>
                  <div className="d-flex flex-column flex-sm-row gap-2">
                    <Form.Control
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      placeholder="e.g. instagram follow, tiktok view"
                      size="lg"
                      className="bills-input"
                    />
                    <Button type="submit" size="lg" disabled={loading} className="flex-shrink-0">
                      {loading ? <Spinner size="sm" /> : 'Search'}
                    </Button>
                  </div>
                  <div className="quick-amt-row mt-2">
                    {(categories.length
                      ? categories.map((c) => c.category)
                      : QUICK_Q
                    ).map((k) => (
                      <button
                        key={k}
                        type="button"
                        className={`quick-amt ${q === k ? 'active' : ''}`}
                        onClick={() => {
                          setQ(k)
                          void search(k)
                        }}
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                </Form>

                <div className="growth-svc-list mt-3">
                  {loading && (
                    <div className="text-center py-4">
                      <Spinner />
                    </div>
                  )}
                  {!loading && filtered.length === 0 && <p className="small text-muted mb-0">Search a platform to see live rates.</p>}
                  {filtered.map((s) => (
                    <button
                      key={String(s.service)}
                      type="button"
                      className={`growth-svc-row ${pick?.service === s.service ? 'active' : ''}`}
                      onClick={() => selectSvc(s)}
                    >
                      <div className="min-w-0 text-start">
                        <div className="fw-semibold text-truncate">{s.name}</div>
                        <div className="small text-muted">
                          {s.category || 'Service'} · min {String(s.min)}
                          {s.refill ? ' · refill' : ''}
                        </div>
                      </div>
                      <div className="text-end flex-shrink-0 small">
                        {s.sample_price_ngn ? formatMoney(s.sample_price_ngn) : s.price_per_1000_ngn ? `${formatMoney(s.price_per_1000_ngn)}/1k` : 'Rate'}
                      </div>
                    </button>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>

          {pick && (
            <Col xs={12} lg={6}>
              <Card className="rs-card rs-card-static growth-order-card sticky-lg-top">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                    <div>
                      <div className="small text-muted">Selected</div>
                      <div className="fw-bold">{pick.name}</div>
                    </div>
                    <Button size="sm" variant="outline-secondary" onClick={() => setPick(null)}>
                      Change
                    </Button>
                  </div>
                  <Form onSubmit={order}>
                    <Form.Group className="mb-3">
                      <Form.Label className="fw-semibold">Link / username</Form.Label>
                      <Form.Control
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                        placeholder="https://… or @handle"
                        required
                        size="lg"
                        className="bills-input"
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label className="fw-semibold">Quantity</Form.Label>
                      <Form.Control
                        type="number"
                        value={qty}
                        onChange={(e) => onQty(e.target.value)}
                        min={Number(pick.min) || 1}
                        max={Number(pick.max) || undefined}
                        size="lg"
                        className="bills-input"
                        required
                      />
                      <Form.Text className="text-muted">
                        Min {String(pick.min)}
                        {pick.max ? ` · max ${String(pick.max)}` : ''}
                      </Form.Text>
                    </Form.Group>
                    <div className="bills-summary mb-3">
                      <div>
                        <span className="text-muted small">You pay</span>
                        <div className="fs-4 fw-bold text-primary">{formatMoney(price)}</div>
                      </div>
                      <div className="text-end">
                        <span className="text-muted small">Wallet</span>
                        <div className="fw-semibold">{formatMoney(bal)}</div>
                      </div>
                    </div>
                    <Button type="submit" size="lg" className="w-100" disabled={busy || !link.trim() || price <= 0 || price > bal}>
                      {busy ? (
                        <>
                          <Spinner size="sm" className="me-2" /> Ordering…
                        </>
                      ) : (
                        <>Pay {formatMoney(price)} from wallet</>
                      )}
                    </Button>
                    {price > bal && <p className="small text-danger mt-2 mb-0">Insufficient balance</p>}
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          )}
        </Row>
      )}

      {view === 'orders' && (
        <div className="growth-orders">
          {orders.length === 0 ? (
            <Card className="rs-card rs-card-static">
              <Card.Body className="text-center text-muted py-4">No growth orders yet</Card.Body>
            </Card>
          ) : (
            orders.map((o) => {
              const proofs = (Array.isArray(o.proofs) ? o.proofs : []) as { key?: string; value?: string }[]
              return (
                <Card key={String(o.id)} className="rs-card rs-card-static mb-2">
                  <Card.Body className="py-3">
                    <div className="d-flex flex-column flex-md-row justify-content-between gap-2">
                      <div className="min-w-0">
                        <div className="fw-semibold text-truncate">{String(o.service_name || o.service_id)}</div>
                        <div className="small text-muted text-truncate">{String(o.link)}</div>
                        <div className="small mt-1">
                          x{String(o.quantity)} · {formatMoney(o.user_paid_ngn || 0)} ·{' '}
                          <Badge bg={o.status === 'completed' ? 'success' : o.status === 'failed' || o.status === 'canceled' ? 'secondary' : 'primary'}>
                            {String(o.status)}
                          </Badge>
                          {o.owlet_status || o.network_status ? (
                            <span className="text-muted"> · {String(o.network_status || o.owlet_status)}</span>
                          ) : null}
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
            })
          )}
        </div>
      )}
    </div>
  )
}
