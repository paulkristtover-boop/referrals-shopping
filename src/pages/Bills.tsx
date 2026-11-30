import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Button, Card, Col, Form, Row, Spinner, Badge } from 'react-bootstrap'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { formatMoney } from '../lib/money'
import { useToast } from '../contexts/ToastContext'
import PageHeader from '../components/PageHeader'

type Cat = 'airtime' | 'data' | 'electricity' | 'cable'

type Biller = { code: string; name: string; category: Cat; hint?: string }

const BILLERS: Biller[] = [
  { code: 'AIRTIME', name: 'Any network', category: 'airtime', hint: 'MTN, Glo, Airtel, 9mobile' },
  { code: 'MTN', name: 'MTN', category: 'airtime' },
  { code: 'GLO', name: 'Glo', category: 'airtime' },
  { code: 'AIRTEL', name: 'Airtel', category: 'airtime' },
  { code: '9MOBILE', name: '9mobile', category: 'airtime' },
  { code: 'MTN_DATA', name: 'MTN data', category: 'data' },
  { code: 'GLO_DATA', name: 'Glo data', category: 'data' },
  { code: 'AIRTEL_DATA', name: 'Airtel data', category: 'data' },
  { code: '9MOBILE_DATA', name: '9mobile data', category: 'data' },
  { code: 'IKEDC', name: 'IKEDC (Ikeja)', category: 'electricity', hint: 'Meter number' },
  { code: 'EKEDC', name: 'EKEDC (Eko)', category: 'electricity', hint: 'Meter number' },
  { code: 'AEDC', name: 'AEDC (Abuja)', category: 'electricity', hint: 'Meter number' },
  { code: 'PHED', name: 'PHED (Port Harcourt)', category: 'electricity', hint: 'Meter number' },
  { code: 'JED', name: 'JED (Jos)', category: 'electricity', hint: 'Meter number' },
  { code: 'KEDCO', name: 'KEDCO (Kano)', category: 'electricity', hint: 'Meter number' },
  { code: 'DSTV', name: 'DStv', category: 'cable', hint: 'Smartcard number' },
  { code: 'GOTV', name: 'GOtv', category: 'cable', hint: 'Smartcard number' },
  { code: 'STARTIMES', name: 'StarTimes', category: 'cable', hint: 'Smartcard number' },
]

const TABS: { id: Cat; label: string; icon: string }[] = [
  { id: 'airtime', label: 'Airtime', icon: 'bi-phone' },
  { id: 'data', label: 'Data', icon: 'bi-wifi' },
  { id: 'electricity', label: 'Power', icon: 'bi-lightning-charge' },
  { id: 'cable', label: 'TV', icon: 'bi-tv' },
]

const QUICK = [100, 200, 500, 1000, 2000, 5000]

export default function Bills() {
  const { user, profile, refreshProfile } = useAuth() as {
    user: { id: string } | null
    profile: { balance?: number } | null
    refreshProfile?: () => Promise<void>
  }
  const toast = useToast()
  const [tab, setTab] = useState<Cat>('airtime')
  const [biller, setBiller] = useState('AIRTIME')
  const [customer, setCustomer] = useState('')
  const [amount, setAmount] = useState('500')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [history, setHistory] = useState<Record<string, unknown>[]>([])

  const bal = Number(profile?.balance || 0)
  const list = useMemo(() => BILLERS.filter((b) => b.category === tab), [tab])
  const selected = list.find((b) => b.code === biller) || list[0]
  const amt = Number(amount) || 0

  useEffect(() => {
    if (list.length && !list.some((b) => b.code === biller)) {
      setBiller(list[0].code)
    }
  }, [tab, list, biller])

  const loadHistory = async () => {
    if (!user) return
    const { data } = await supabase
      .from('bill_orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(20)
    setHistory((data as Record<string, unknown>[]) || [])
  }

  useEffect(() => {
    void loadHistory()
  }, [user?.id])

  const customerLabel =
    tab === 'airtime' || tab === 'data' ? 'Phone number' : tab === 'electricity' ? 'Meter number' : 'Smartcard number'

  const customerPlaceholder =
    tab === 'airtime' || tab === 'data' ? '080XXXXXXXX' : tab === 'electricity' ? 'Meter / account no.' : 'Smartcard no.'

  const pay = async (e: React.FormEvent) => {
    e.preventDefault()
    setErr(null)
    setMsg(null)
    if (!user) {
      setErr('Login required')
      return
    }
    if (!customer.trim()) {
      setErr(`Enter ${customerLabel.toLowerCase()}`)
      return
    }
    if (amt < 50) {
      setErr('Minimum ₦50')
      return
    }
    if (amt > bal) {
      setErr('Insufficient balance — fund wallet first')
      return
    }
    setBusy(true)
    try {
      const { data: sess } = await supabase.auth.getSession()
      const token = sess.session?.access_token
      if (!token) throw new Error('Session expired — login again')
      const res = await fetch('/api/payments/bills-pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          type: tab,
          biller_code: biller,
          customer: customer.trim(),
          amount: amt,
        }),
      })
      const j = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(j.error || j.message || 'Payment failed')
      setMsg(j.message || 'Bill submitted')
      toast.success('Bill order placed')
      setCustomer('')
      await refreshProfile?.()
      await loadHistory()
    } catch (e: unknown) {
      const m = e instanceof Error ? e.message : 'Failed'
      setErr(m)
      toast.error(m)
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
        lead="Pay from wallet balance · Nigeria networks"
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
        {TABS.map((t) => (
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

      <Row className="g-3">
        <Col xs={12} lg={7}>
          <Card className="rs-card rs-card-static bills-form-card">
            <Card.Body>
              <Form onSubmit={pay} className="bills-form">
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Provider</Form.Label>
                  <div className="biller-chip-grid">
                    {list.map((b) => (
                      <button
                        key={b.code}
                        type="button"
                        className={`biller-chip ${biller === b.code ? 'active' : ''}`}
                        onClick={() => setBiller(b.code)}
                      >
                        {b.name}
                      </button>
                    ))}
                  </div>
                  {selected?.hint && <Form.Text className="text-muted">{selected.hint}</Form.Text>}
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">{customerLabel}</Form.Label>
                  <Form.Control
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                    placeholder={customerPlaceholder}
                    inputMode={tab === 'airtime' || tab === 'data' ? 'tel' : 'text'}
                    autoComplete="tel"
                    size="lg"
                    className="bills-input"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Amount (₦)</Form.Label>
                  <Form.Control
                    type="number"
                    min={50}
                    step={50}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    size="lg"
                    className="bills-input"
                  />
                  <div className="quick-amt-row mt-2">
                    {QUICK.map((q) => (
                      <button key={q} type="button" className={`quick-amt ${Number(amount) === q ? 'active' : ''}`} onClick={() => setAmount(String(q))}>
                        ₦{q.toLocaleString()}
                      </button>
                    ))}
                  </div>
                </Form.Group>

                <div className="bills-summary mb-3">
                  <div>
                    <span className="text-muted small">You pay</span>
                    <div className="fs-4 fw-bold text-primary">{formatMoney(amt)}</div>
                  </div>
                  <div className="text-end">
                    <span className="text-muted small">After</span>
                    <div className="fw-semibold">{formatMoney(Math.max(0, bal - amt))}</div>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-100" disabled={busy || amt < 50 || amt > bal}>
                  {busy ? (
                    <>
                      <Spinner size="sm" className="me-2" /> Paying…
                    </>
                  ) : (
                    <>Pay {formatMoney(amt)}</>
                  )}
                </Button>
                <p className="small text-muted text-center mt-2 mb-0">Debited from wallet · not a loan</p>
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
                        <div className="fw-semibold text-truncate">{String(o.biller_code || o.type || 'Bill')}</div>
                        <div className="small text-muted text-truncate">{String(o.customer || '')}</div>
                      </div>
                      <div className="text-end flex-shrink-0">
                        <div className="fw-semibold">{formatMoney(o.amount || 0)}</div>
                        <Badge bg={o.status === 'success' || o.status === 'successful' ? 'success' : o.status === 'failed' ? 'danger' : 'secondary'}>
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
