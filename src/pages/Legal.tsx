import { Link } from 'react-router-dom'
import { Card, Row, Col, ListGroup } from 'react-bootstrap'
import { BRAND, BUSINESS, CURRENCY_NOTE } from '../lib/brand'
import PageHeader from '../components/PageHeader'

const links = [
  { to: '/terms', title: 'Terms of service', desc: 'Rules, payments, liability' },
  { to: '/privacy', title: 'Privacy policy', desc: 'Data we process and why' },
  { to: '/cookies', title: 'Cookie policy', desc: 'Essential vs optional storage' },
  { to: '/refunds', title: 'Refund policy', desc: 'When reviews and refunds apply' },
  { to: '/guide', title: 'How it works', desc: 'Buy + Earn model' },
  { to: '/faq', title: 'FAQ', desc: 'Common questions' },
  { to: '/support', title: 'Support', desc: 'Contact the team' },
]

export default function Legal() {
  return (
    <div className="page-enter legal-page">
      <PageHeader
        title="Legal & compliance"
        lead={`${BRAND} aims to be clear on price, data, and proofs. Read these before paying or earning.`}
      />

      <Card className="rs-card rs-card-static mb-3">
        <Card.Body>
          <h2 className="h6 fw-bold">Business details</h2>
          <ListGroup variant="flush" className="small">
            <ListGroup.Item className="px-0">Trade name: {BUSINESS.tradeName}</ListGroup.Item>
            <ListGroup.Item className="px-0">Region: {BUSINESS.region}</ListGroup.Item>
            <ListGroup.Item className="px-0">{CURRENCY_NOTE}</ListGroup.Item>
            <ListGroup.Item className="px-0">Minimum age: {BUSINESS.minAge}+</ListGroup.Item>
            <ListGroup.Item className="px-0">
              Support: <Link to="/support">in-app Support</Link>
            </ListGroup.Item>
          </ListGroup>
          <p className="small text-muted mb-0 mt-2">
            Package prices are shown in ₦ before you pay. No hidden add-on fees at checkout beyond what the summary lists
            (including any published tax if enabled). Free trial is clearly labelled and once per account.
          </p>
        </Card.Body>
      </Card>

      <Row className="g-3 mb-3">
        {links.map((l) => (
          <Col md={6} key={l.to}>
            <Card className="rs-card h-100">
              <Card.Body>
                <Link to={l.to} className="fw-bold text-decoration-none stretched-link">
                  {l.title}
                </Link>
                <p className="small text-muted mb-0 mt-1">{l.desc}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Card className="rs-card rs-card-static">
        <Card.Body className="small">
          <h2 className="h6 fw-bold">Commitments</h2>
          <ul className="mb-0">
            <li>No fake reviews or fabricated social proof on this site</li>
            <li>No “sure win” or guaranteed outcome claims on free codes</li>
            <li>Real people vs supplier/non-real are labelled separately</li>
            <li>You can request account data deletion from Account or Support</li>
            <li>Marketing messages include a way to stop updates (Support / unsubscribe request)</li>
          </ul>
        </Card.Body>
      </Card>
    </div>
  )
}
