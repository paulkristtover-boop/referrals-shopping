import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Button, Card, Form, Nav, Spinner, Badge, Table } from 'react-bootstrap'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { formatMoney } from '../lib/money'
import { useToast } from '../contexts/ToastContext'
import PageHeader from '../components/PageHeader'

type Cat = 'airtime' | 'data' | 'electricity' | 'cable'

type Biller = { code: string; name: string; category: Cat; hint?: string }

/** Common NG products — codes must match Flutterwave bill types on your account */
const BILLERS: Biller[] = [
  { code: 'AIRTIME', name: 'Any network airtime', category: 'airtime', hint: 'MTN, Glo, Airtel, 9mobile' },
  { code: 'MTN', name: 'MTN airtime', category: 'airtime' },
  { code: 'GLO', name: 'Glo airtime', category: 'airtime' },
  { code: 'AIRTEL', name: 'Airtel airtime', category: 'airtime' },
  { code: '9MOBILE', name: '9mobile airtime', category: 'airtime' },
  { code: 'MTN_DATA', name: 'MTN data', category: 'data' },
  { code: 'GLO_DATA', name: 'Glo data', category: 'data' },
  { code: 'AIRTEL_DATA', name: 'Airtel data', category: 'data' },
  { code: '9MOBILE_DATA', name: '9mobile data', category: 'data' },
  { code: 'IKEDC', name: 'IKEDC (Ikeja electric)', category: 'electricity', hint: 'Meter number' },
  { code: 'EKEDC', name: 'EKEDC (Eko electric)', category: 'electricity', hint: 'Meter number' },
  { code: 'AEDC', name: 'AEDC (Abuja electric)', category: 'electricity', hint: 'Meter number' },
  { code: 'PHED', name: 'PHED (Port Harcourt)', category: 'electricity', hint: 'Meter number' },
  { code: 'DSTV', name: 'DStv', category: 'cable', hint: 'Smartcard number' },
  { code: 'GOTV', name: 'GOtv', category: 'cable', hint: 'Smartcard number' },
  { code: 'STARTIMES', name: 'StarTimes', category: 'cable', hint: 'Smartcard number' },
]

const QUICK_AIRTIME = [100, 200, 500, 1000, 2000]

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

  const list = BILLERS.filter((b) => b.category === tab)
  const bal = Number(profile?.balance || 0)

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

  useEffect(() => {
    const first = BILLERS.find((b) => b.category === tab)
    if (first) setBiller(first.code)
  }, [tab])

  const pay = async (e: React.FormEvent) => {
    e.preventDefault()
    setErr(null)
    setMsg(null)
    if (!user) {
      setErr('Login required')
      return
    }
    const amt = Math.round(Number(amount))
    if (!Number.isFinite(amt) || amt < 50) {
      setErr('Minimum ₦50')
      return
    }
    if (amt > bal) {
      setErr('Insufficient wallet balance — earn or wait for proofs')
      return
    }
    const phone = customer.trim()
    if (phone.length < 6) {
      setErr(tab === 'airtime' || tab === 'data' ? 'Enter a valid phone number' : 'Enter meter / smartcard number')
      return
    }

    setBusy(true)
    try {
      const b = BILLERS.find((x) => x.code === biller)
      const { data: orderId, error: debitErr } = await supabase.rpc('debit_for_bill', {
        p_category: tab,
        p_biller_code: biller,
        p_biller_name: b?.name || biller,
        p_customer: phone,
        p_amount: amt,
      })
      if (debitErr) throw new Error(debitErr.message)

      const { data: sess } = await supabase.auth.getSession()
      const token = sess.session?.access_token
      if (!token) throw new Error('Session expired — login again')

      const res = await fetch('/api/payments/bills-pay', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orderId }),
      })
      const j = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(j.error || 'Bill payment failed')

      setMsg(`Success — ${formatMoney(amt)} · ref ${j.reference || ''}`)
      toast.success('Bill paid')
      setCustomer('')
      await refreshProfile?.()
      await loadHistory()
    } catch (ex) {
      const m = ex instanceof Error ? ex.message : 'Failed'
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
        <p>
          <Link to="/login">Login</Link> to buy airtime, data, or pay bills from your wallet.
        </p>
      </div>
    )
  }

  return (
    <div className="page-enter">
      <PageHeader title="Bills" lead="Airtime, data, electricity, cable — paid from wallet balance." />

      <div className="stat-card mb-3">
        <div className="text-muted small">Wallet</div>
        <div className="stat-value">{formatMoney(bal)}</div>
        <Link to="/wallet" className="small">
          Withdrawals →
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

      <Nav variant="pills" className="bills-tabs mb-3 flex-nowrap overflow-auto">
        {(
          [
            ['airtime', 'Airtime'],
            ['data', 'Data'],
            ['electricity', 'Power'],
            ['cable', 'Cable'],
          ] as [Cat, string][]
        ).map(([k, label]) => (
          <Nav.Item key={k}>
            <Nav.Link active={tab === k} onClick={() => setTab(k)}>
              {label}
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav>

      <Card className="rs-card rs-card-static mb-4">
        <Card.Body>
          <Form onSubmit={(e) => void pay(e)}>
            <Form.Group className="mb-3">
              <Form.Label>Provider</Form.Label>
              <Form.Select value={biller} onChange={(e) => setBiller(e.target.value)}>
                {list.map((b) => (
                  <option key={b.code} value={b.code}>
                    {b.name}
                  </option>
                ))}
              </Form.Select>
              {list.find((b) => b.code === biller)?.hint && (
                <Form.Text className="text-muted">{list.find((b) => b.code === biller)?.hint}</Form.Text>
              )}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>
                {tab === 'airtime' || tab === 'data' ? 'Phone number' : tab === 'cable' ? 'Smartcard' : 'Meter number'}
              </Form.Label>
              <Form.Control
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                placeholder={tab === 'airtime' || tab === 'data' ? '0801 234 5678' : 'Number on bill / meter'}
                required
                inputMode={tab === 'airtime' || tab === 'data' ? 'tel' : 'text'}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Amount (₦)</Form.Label>
              {(tab === 'airtime' || tab === 'data') && (
                <div className="d-flex flex-wrap gap-1 mb-2">
                  {QUICK_AIRTIME.map((n) => (
                    <Button key={n} type="button" size="sm" variant={amount === String(n) ? 'primary' : 'outline-secondary'} onClick={() => setAmount(String(n))}>
                      ₦{n}
                    </Button>
                  ))}
                </div>
              )}
              <Form.Control
                type="number"
                min={50}
                step={1}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
              <Form.Text className="text-muted">Min ₦50 · debited from wallet</Form.Text>
            </Form.Group>

            <Button type="submit" disabled={busy || bal < 50} className="w-100">
              {busy ? (
                <>
                  <Spinner size="sm" className="me-1" /> Paying…
                </>
              ) : (
                `Pay ${formatMoney(Math.round(Number(amount) || 0))}`
              )}
            </Button>
          </Form>
          <p className="small text-muted mt-3 mb-0">
            Uses Flutterwave Bills. Provider codes must be enabled on your FLW account. Failed pays refund the wallet when possible.
          </p>
        </Card.Body>
      </Card>

      <h2 className="h6 fw-bold">Recent</h2>
      {history.length === 0 ? (
        <p className="small text-muted">No bills yet.</p>
      ) : (
        <Table size="sm" responsive className="rs-card">
          <thead>
            <tr>
              <th>What</th>
              <th>Amount</th>
              <th>Status</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {history.map((h) => (
              <tr key={String(h.id)}>
                <td className="small">
                  {String(h.biller_name || h.biller_code)} · {String(h.customer)}
                </td>
                <td className="small">{formatMoney(h.amount || 0)}</td>
                <td>
                  <Badge
                    bg={
                      h.status === 'success' ? 'success' : h.status === 'pending' ? 'warning' : h.status === 'refunded' ? 'secondary' : 'danger'
                    }
                  >
                    {String(h.status)}
                  </Badge>
                </td>
                <td className="small">{h.created_at ? new Date(String(h.created_at)).toLocaleString() : ''}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  )
}
