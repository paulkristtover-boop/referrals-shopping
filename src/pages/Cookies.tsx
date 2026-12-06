import { Link } from 'react-router-dom'
import { Alert, Card } from 'react-bootstrap'
import { BRAND, BUSINESS } from '../lib/brand'
import PageHeader from '../components/PageHeader'

export default function Cookies() {
  return (
    <div className="page-enter">
      <PageHeader title="Cookie policy" lead={`How ${BRAND} uses cookies and similar storage.`} />
      <Alert variant="light" className="border small">
        Essential storage keeps you logged in and remembers preferences. Analytics stay off until you allow them in the banner.
      </Alert>
      <Card className="rs-card rs-card-static mb-3">
        <Card.Body className="small">
          <h2 className="h6 fw-bold">Essential</h2>
          <ul>
            <li>Auth session — required to stay signed in</li>
            <li>Theme preference (light / dark)</li>
            <li>Your cookie consent choice</li>
          </ul>
          <h2 className="h6 fw-bold">Optional</h2>
          <ul>
            <li>Product analytics — only if you choose Allow all</li>
          </ul>
          <h2 className="h6 fw-bold">Third parties</h2>
          <p>
            Payment and auth providers may set their own cookies when you pay or sign in. Review their policies separately.
          </p>
          <p className="mb-0">
            Operator: {BUSINESS.legalName} ({BUSINESS.region}). Support:{' '}
            <Link to={BUSINESS.supportPath}>Support</Link>.
          </p>
        </Card.Body>
      </Card>
      <p className="small">
        <Link to="/privacy">Privacy</Link> · <Link to="/legal">Legal hub</Link>
      </p>
    </div>
  )
}
