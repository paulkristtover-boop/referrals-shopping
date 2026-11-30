import { Card, Col, Row, Alert } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { BRAND, IG_HANDLE, TG } from '../lib/brand'
import { HOW_IT_WORKS, DELIVERY_LABEL, ORDER_CATEGORY_LABEL } from '../lib/catalog'
import PageHeader from '../components/PageHeader'

export default function Guide() {
  return (
    <div className="page-enter">
      <PageHeader title="How it works" lead={`${BRAND} in plain words — who does what, and how you get results.`} />

      <Alert variant="light" className="border mb-4">
        <strong>Two sides</strong>
        <ul className="mb-0 small mt-2">
          <li>
            <strong>Buy</strong> — you pay ₦ for delivery (signups, follows, joins, installs…).
          </li>
          <li>
            <strong>Earn</strong> — people complete the job, upload proof, and get paid from the budget.
          </li>
        </ul>
      </Alert>

      <h2 className="h5 fw-bold mb-3">Buy in 4 steps</h2>
      <Row className="g-2 mb-4">
        {HOW_IT_WORKS.map((s) => (
          <Col key={s.step} xs={6} md={3}>
            <Card className="rs-card rs-card-static h-100">
              <Card.Body className="py-3">
                <div className="text-muted small">Step {s.step}</div>
                <div className="fw-bold">{s.title}</div>
                <p className="small text-muted mb-0">{s.body}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <h2 className="h5 fw-bold mb-3">Classification (very important)</h2>
      <Row className="g-3 mb-4">
        <Col md={6}>
          <Card className="rs-card rs-card-static border-success h-100">
            <Card.Body>
              <h3 className="h6 fw-bold text-success">{DELIVERY_LABEL.real}</h3>
              <p className="small mb-2">Jobs done by people who use <strong>this</strong> app.</p>
              <ul className="small mb-0">
                <li>They open your link or social page</li>
                <li>They upload a screenshot</li>
                <li>You / admin approve fair proofs</li>
                <li>Slower than bots, higher trust</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="rs-card rs-card-static border-secondary h-100">
            <Card.Body>
              <h3 className="h6 fw-bold">{DELIVERY_LABEL.supplier}</h3>
              <p className="small mb-2">Partner delivery network. Same Buy screen, different class.</p>
              <ul className="small mb-0">
                <li>Live rates at checkout</li>
                <li>Paid from wallet on Growth</li>
                <li>Not the same people as Earn</li>
                <li>Use when you want speed or volume</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <h2 className="h5 fw-bold mb-2">What you can order</h2>
      <p className="small text-muted mb-2">Categories on the Buy page:</p>
      <ul className="small mb-4">
        {Object.entries(ORDER_CATEGORY_LABEL).map(([k, label]) => (
          <li key={k}>
            <strong>{label}</strong>
          </li>
        ))}
      </ul>
      <p className="small text-muted mb-4">
        Platforms include website links, Instagram, TikTok, YouTube, Telegram, WhatsApp, Facebook, X, Threads, LinkedIn, apps,
        Audiomack, Spotify, Discord, and more. Each one supports actions such as follow, like, view, join, install, and comment.
      </p>

      <h2 className="h5 fw-bold mb-3">Earn (get paid)</h2>
      <Card className="rs-card rs-card-static mb-4">
        <Card.Body>
          <ol className="small mb-0">
            <li>
              Open <Link to="/earn">Earn</Link>
            </li>
            <li>Pick a live job (only paid, approved orders show)</li>
            <li>Do the action · wait the timer · upload clear proof</li>
            <li>When approved, ₦ is added to your balance</li>
            <li>
              Withdraw or use <Link to="/bills">Bills</Link> (airtime / data / power)
            </li>
          </ol>
        </Card.Body>
      </Card>

      <h2 className="h5 fw-bold mb-3">Money</h2>
      <ul className="small mb-4">
        <li>Budgets and balances are in <strong>₦</strong></li>
        <li>Buy (real people): Flutterwave card / bank / USSD (crypto optional)</li>
        <li>Supplier orders: pay from wallet after funding</li>
        <li>Not an investment product, not guaranteed profit, and not a bank.</li>
      </ul>

      <p className="small text-muted">
        Free tips: <Link to="/codes">Codes</Link> · Help:{' '}
        <a href={TG} target="_blank" rel="noreferrer">
          Telegram
        </a>{' '}
        · {IG_HANDLE}
      </p>
      <p className="small">
        <Link to="/faq">FAQ</Link> · <Link to="/promote">Buy</Link> · <Link to="/earn">Earn</Link>
      </p>
    </div>
  )
}
