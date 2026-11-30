import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Button, Card, Col, Form, Row, Spinner, Badge } from 'react-bootstrap'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { formatMoney } from '../lib/money'
import { useToast } from '../contexts/ToastContext'
import PageHeader from '../components/PageHeader'
import {
  BILL_TABS,
  type BillCategory,
  providersFor,
  plansFor,
  type BillPlan,
} from '../lib/billsCatalog'

export default function Bills() {
  const { user, profile, refreshProfile } = useAuth() as {
    user: { id: string } | null
    profile: { balance?: number } | null
    refreshProfile?: () => Promise<void>
  }
  const toast = useToast()
  const [tab, setTab] = useState<BillCategory>('airtime')
  const providers = useMemo(() => providersFor(tab), [tab])
  const [providerCode, setProviderCode] = useState(providers[0]?.code || '')
  const plans = useMemo(() => plansFor(providerCode), [providerCode])
  const [planId, setPlanId] = useState('')
  const [customer, setCustomer] = useState('')
  const [customAmount, setCustomAmount] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [history, setHistory] = useState<Record<string, unknown>[]>([])

  const bal = Number(profile?.balance || 0)
  const provider = providers.find((p) => p.code === providerCode) || providers[0]
  const plan: BillPlan | undefined = plans.find((p) => p.id === planId) || plans[0]

  useEffect(() => {
    if (providers.length && !providers.some((p) => p.code === providerCode)) {
      setProviderCode(providers[0].code)
    }
  }, [tab, providers, providerCode])

  useEffect(() => {
    if (plans.length) {
      setPlanId(plans[0].id)
      if (!plans[0].custom) setCustomAmount('')
    }
  }, [providerCode]) // eslint-disable-line react-hooks/exhaustive-deps

  const amount = plan?.custom ? Number(customAmount) || 0 : Number(plan?.amountNgn || 0)

  const loadHistory = async () => {
    if (!user) return
    const { data } = await supabase
      .from('bill_orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(25)
    setHistory((data as Record<string, unknown>[]) || [])
  }

  useEffect(() => {
    void loadHistory()
  }, [user?.id])

  const customerLabel =
    tab === 'airtime' || tab === 'data' ? 'Phone number' : tab === 'electricity' ? 'Meter number' : 'Smartcard / IUC'

  const pay = async (e: React.FormEvent) => {
    e.preventDefault()
    setErr(null)
    setMsg(null)
    if (!user) {
      setErr('Login required')
      return
    }
    if (!customer.trim() || customer.trim().length < 6) {
      setErr(`Enter a valid ${customerLabel.toLowerCase()}`)
      return
    }
    if (amount < 50) {
      setErr('Minimum ₦50')
      return
    }
    if (amount > bal) {
      setErr('Insufficient balance — fund wallet first')
      return
    }
    setBusy(true)
    try {
      const billerName = `${provider?.name || providerCode}${plan && !plan.custom ? ` · ${plan.label}` : ''}`
      const { data: orderId, error: debitErr } = await supabase.rpc('debit_for_bill', {
        p_category: tab,
        p_biller_code: providerCode,
        p_biller_name: billerName,
        p_customer: customer.trim(),
        p_amount: amount,
      })
      if (debitErr) throw new Error(debitErr.message)
      if (!orderId) throw new Error('Could not create bill order')

      const { data: sess } = await supabase.auth.getSession()
      const token = sess.session?.access_token
      if (!token) throw new Error('Session expired — login again')

      const res = await fetch('/api/payments/bills-pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ orderId }),
      })
      const j = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(j.error || j.message || 'Bill payment failed')

      setMsg(j.message || 'Bill submitted successfully')
      toast.success('Bill paid')
      setCustomer('')
      await refreshProfile?.()
      await loadHistory()
    } catch (e: unknown) {
      const m = e instanceof Error ? e.message : 'Failed'
      setErr(m)
      toast.error(m)
      await refreshProfile?.()
      await loadHistory()
    } finally {
      setBusy(false)
    }
  }

  if (!user) {
    return (
      <div className="page-enter">
        <PageHeader title="Bills" lead="Airtime, data, power, and TV from your wallet." />
        <Alert variant="info">
          <Link to="/login">Login</Link> to pay bills from your balance.
        </Alert>
      </div>
    )
  }

  return (
    <div className="page-enter bills-page">
      <PageHeader
        title="Bills"
        lead="Choose category → provider → plan → pay from wallet"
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

      <div className="bills-tabs mb-3" role="tablist">
        {BILL_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`bills-tab ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            <i className={`bi ${t.icon}`} />
            <span>{t.label}</span>
          </button>
        ))}
      </div>
      <p className="small text-muted mb-3">{BILL_TABS.find((t) => t.id === tab)?.blurb}</p>

      <Row className="g-3">
        <Col xs={12} lg={7}>
          <Card className="rs-card rs-card-static bills-form-card">
            <Card.Body>
              <Form onSubmit={pay} className="bills-form">
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">1. Provider</Form.Label>
                  <div className="biller-chip-grid">
                    {providers.map((p) => (
                      <button
                        key={p.code}
                        type="button"
                        className={`biller-chip ${providerCode === p.code ? 'active' : ''}`}
                        onClick={() => setProviderCode(p.code)}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                  {provider?.hint && <Form.Text className="text-muted">{provider.hint}</Form.Text>}
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">2. Plan / amount</Form.Label>
                  <div className="plan-chip-grid">
                    {plans.map((pl) => (
                      <button
                        key={pl.id}
                        type="button"
                        className={`plan-chip ${planId === pl.id ? 'active' : ''}`}
                        onClick={() => {
                          setPlanId(pl.id)
                          if (!pl.custom) setCustomAmount('')
                        }}
                      >
                        <span className="plan-chip-label">{pl.label}</span>
                        {pl.detail && <span className="plan-chip-detail">{pl.detail}</span>}
                        {!pl.custom && pl.amountNgn > 0 && (
                          <span className="plan-chip-price">{formatMoney(pl.amountNgn)}</span>
                        )}
                      </button>
                    ))}
                  </div>
                  {plan?.custom && (
                    <Form.Control
                      type="number"
                      min={50}
                      step={50}
                      className="bills-input mt-2"
                      size="lg"
                      placeholder="Enter amount (₦)"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      required
                    />
                  )}
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">3. {customerLabel}</Form.Label>
                  <Form.Control
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                    placeholder={tab === 'airtime' || tab === 'data' ? '080XXXXXXXX' : 'Account / meter / smartcard'}
                    inputMode={tab === 'airtime' || tab === 'data' ? 'tel' : 'text'}
                    size="lg"
                    className="bills-input"
                    required
                  />
                </Form.Group>

                <div className="bills-summary mb-3">
                  <div>
                    <span className="text-muted small">You pay</span>
                    <div className="fs-4 fw-bold text-primary">{formatMoney(amount)}</div>
                    <div className="small text-muted text-truncate">
                      {provider?.name}
                      {plan && !plan.custom ? ` · ${plan.label}` : ''}
                    </div>
                  </div>
                  <div className="text-end">
                    <span className="text-muted small">After</span>
                    <div className="fw-semibold">{formatMoney(Math.max(0, bal - amount))}</div>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-100" disabled={busy || amount < 50 || amount > bal}>
                  {busy ? (
                    <>
                      <Spinner size="sm" className="me-2" /> Paying…
                    </>
                  ) : (
                    <>Pay {formatMoney(amount)}</>
                  )}
                </Button>
                <p className="small text-muted text-center mt-2 mb-0">
                  Wallet debit · plans are guide prices — delivery depends on the provider rail
                </p>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} lg={5}>
          <h2 className="h6 fw-bold mb-2">Recent bills</h2>
          {history.length === 0 ? (
            <Card className="rs-card rs-card-static">
              <Card.Body className="text-muted small py-4 text-center">No bills yet</Card.Body>
            </Card>
          ) : (
            <div className="bills-history">
              {history.map((o) => (
                <Card key={String(o.id)} className="rs-card rs-card-static mb-2">
                  <Card.Body className="py-2 px-3">
                    <div className="d-flex justify-content-between gap-2">
                      <div className="min-w-0">
                        <div className="fw-semibold text-truncate">{String(o.biller_name || o.biller_code || 'Bill')}</div>
                        <div className="small text-muted text-truncate">
                          {String(o.category || '')} · {String(o.customer || '')}
                        </div>
                      </div>
                      <div className="text-end flex-shrink-0">
                        <div className="fw-semibold">{formatMoney(o.amount || 0)}</div>
                        <Badge
                          bg={
                            o.status === 'success' || o.status === 'successful'
                              ? 'success'
                              : o.status === 'failed'
                                ? 'danger'
                                : o.status === 'refunded'
                                  ? 'warning'
                                  : 'secondary'
                          }
                        >
                          {String(o.status || 'pending')}
                        </Badge>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              ))}
            </div>
          )}
        </Col>
      </Row>
    </div>
  )
}
