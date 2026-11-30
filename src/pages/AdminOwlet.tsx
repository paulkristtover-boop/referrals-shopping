import { useState } from 'react'
import { Alert, Button, Card, Form, Spinner, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

async function owletCall(body: Record<string, unknown>) {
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

export default function AdminNetwork() {
  const { profile } = useAuth() as { profile: { role?: string } | null }
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const [balance, setBalance] = useState<string | null>(null)
  const [services, setServices] = useState<Record<string, unknown>[]>([])
  const [q, setQ] = useState('nigeria')
  const [serviceId, setServiceId] = useState('')
  const [link, setLink] = useState('')
  const [qty, setQty] = useState('100')
  const [orderId, setOrderId] = useState('')
  const [status, setStatus] = useState<Record<string, unknown> | null>(null)
  const [lastOrder, setLastOrder] = useState<string | null>(null)

  if (profile?.role !== 'admin') {
    return (
      <p className="p-3">
        Admin only. <Link to="/">Home</Link>
      </p>
    )
  }

  const run = async (fn: () => Promise<void>) => {
    setErr(null)
    setBusy(true)
    try {
      await fn()
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="page-enter">
      <h1 className="h4 fw-bold">Network API lab</h1>
      <p className="small text-muted">
        Test reseller growth (partner catalog). Key stays on server (<code>OWLET_API_KEY</code>). Core product stays CPA referrals — this is optional inventory.
      </p>
      {err && <Alert variant="danger">{err}</Alert>}

      <Card className="rs-card rs-card-static mb-3">
        <Card.Body className="d-flex flex-wrap gap-2 align-items-center">
          <Button
            size="sm"
            disabled={busy}
            onClick={() =>
              void run(async () => {
                const j = await owletCall({ action: 'balance' })
                setBalance(typeof j.balance !== 'undefined' ? String(j.balance) : JSON.stringify(j))
              })
            }
          >
            {busy ? <Spinner size="sm" /> : 'Check network balance'}
          </Button>
          {balance !== null && <strong className="ms-2">Balance: {balance}</strong>}
        </Card.Body>
      </Card>

      <Card className="rs-card rs-card-static mb-3">
        <Card.Body>
          <Form.Group className="mb-2">
            <Form.Label className="small">Filter services</Form.Label>
            <Form.Control size="sm" value={q} onChange={(e) => setQ(e.target.value)} placeholder="nigeria, sabi, instagram…" />
          </Form.Group>
          <Button
            size="sm"
            disabled={busy}
            onClick={() =>
              void run(async () => {
                const j = await owletCall({ action: 'services', q, limit: 50 })
                setServices((j.services as Record<string, unknown>[]) || [])
              })
            }
          >
            Load services
          </Button>
          {services.length > 0 && (
            <div className="table-responsive mt-3">
              <Table size="sm" hover>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Rate</th>
                    <th>Min–Max</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((s) => (
                    <tr key={String(s.service)} style={{ cursor: 'pointer' }} onClick={() => setServiceId(String(s.service))}>
                      <td>{String(s.service)}</td>
                      <td className="small">{String(s.name)}</td>
                      <td className="small">{String(s.rate)}</td>
                      <td className="small">
                        {String(s.min)}–{String(s.max)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
      </Card>

      <Card className="rs-card rs-card-static mb-3">
        <Card.Body>
          <h2 className="h6 fw-bold">Test order (uses network wallet)</h2>
          <Form.Group className="mb-2">
            <Form.Label className="small">Service ID</Form.Label>
            <Form.Control size="sm" value={serviceId} onChange={(e) => setServiceId(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label className="small">Link</Form.Label>
            <Form.Control size="sm" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://…" />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label className="small">Quantity</Form.Label>
            <Form.Control size="sm" type="number" value={qty} onChange={(e) => setQty(e.target.value)} />
          </Form.Group>
          <Button
            size="sm"
            variant="warning"
            disabled={busy || !serviceId || !link}
            onClick={() =>
              void run(async () => {
                const j = await owletCall({
                  action: 'add',
                  service: serviceId,
                  link,
                  quantity: qty,
                })
                const oid = j.order != null ? String(j.order) : JSON.stringify(j)
                setLastOrder(oid)
                setOrderId(oid)
              })
            }
          >
            Place test order
          </Button>
          {lastOrder && <p className="small mt-2 mb-0">Order: {lastOrder}</p>}
        </Card.Body>
      </Card>

      <Card className="rs-card rs-card-static mb-3">
        <Card.Body>
          <Form.Group className="mb-2">
            <Form.Label className="small">Order ID</Form.Label>
            <Form.Control size="sm" value={orderId} onChange={(e) => setOrderId(e.target.value)} />
          </Form.Group>
          <Button
            size="sm"
            disabled={busy || !orderId}
            onClick={() =>
              void run(async () => {
                const j = await owletCall({ action: 'status', order: orderId })
                setStatus(j as Record<string, unknown>)
              })
            }
          >
            Check status
          </Button>
          {status && (
            <pre className="small mt-2 mb-0 p-2 bg-light rounded" style={{ maxHeight: 200, overflow: 'auto' }}>
              {JSON.stringify(status, null, 2)}
            </pre>
          )}
        </Card.Body>
      </Card>

      <p className="small text-muted">
        <Link to="/admin">← Admin</Link>
      </p>
    </div>
  )
}
