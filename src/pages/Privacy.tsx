import { Link } from 'react-router-dom'
import { Card } from 'react-bootstrap'
import { BRAND, BUSINESS } from '../lib/brand'

const UPDATED = '14 November 2026'

export default function Privacy() {
  return (
    <div className="page-enter legal-page">
      <h1 className="fw-bold mb-1">Privacy Policy</h1>
      <p className="text-muted small mb-4">Last updated: {UPDATED}. How {BRAND} handles personal data.</p>

      <Card className="rs-card rs-card-static mb-3">
        <Card.Body>
          <h5 className="fw-bold">Data we process</h5>
          <ul className="text-muted mb-0">
            <li>Account: email, name, password hashes (via auth provider), account ID</li>
            <li>Optional: tax/billing fields you enter</li>
            <li>Orders: links, packages, payment references, amounts</li>
            <li>Earn: task sessions, screenshots you upload for proof</li>
            <li>Security: 2FA status, session metadata where enabled</li>
            <li>Technical: basic device/browser data needed to run the site</li>
          </ul>
        </Card.Body>
      </Card>

      <Card className="rs-card rs-card-static mb-3">
        <Card.Body>
          <h5 className="fw-bold">Why we process it</h5>
          <ul className="text-muted mb-0">
            <li>Provide Promote / Earn marketplace features</li>
            <li>Process payments and withdrawals</li>
            <li>Prevent fraud and abuse</li>
            <li>Support, invoices, and legal obligations</li>
          </ul>
        </Card.Body>
      </Card>

      <Card className="rs-card rs-card-static mb-3">
        <Card.Body>
          <h5 className="fw-bold">Processors & sharing</h5>
          <p className="text-muted mb-0">
            We use infrastructure and payment providers (for example hosting, database/auth, Flutterwave, and blockchain
            networks for crypto). They process data under their terms. We do not sell your personal data. Screenshots and links
            you submit are visible to reviewers (poster/admin) as needed to run the service.
          </p>
        </Card.Body>
      </Card>

      <Card className="rs-card rs-card-static mb-3">
        <Card.Body>
          <h5 className="fw-bold">Retention & security</h5>
          <p className="text-muted mb-0">
            We keep data as long as your account is active and as required for disputes, taxes, and law. Use a strong password
            and 2FA. No method of transmission is 100% secure.
          </p>
        </Card.Body>
      </Card>

      <Card className="rs-card rs-card-static mb-3">
        <Card.Body>
          <h5 className="fw-bold">Your choices</h5>
          <p className="text-muted mb-0">
            Update profile/billing in Account. Request support for access or deletion where applicable law allows (we may retain
            records required for legal or fraud prevention). Contact via <Link to="/support">Support</Link>.
          </p>
        </Card.Body>
      </Card>

      <p className="small text-muted">
        <Link to="/terms">Terms</Link> · <Link to="/refunds">Refunds</Link>
      </p>

      <Card className="rs-card rs-card-static mb-3">
        <Card.Body>
          <h5 className="fw-bold">Data minimisation</h5>
          <p className="text-muted mb-0">
            We collect what is needed to run accounts, orders, proofs, payouts, and security. Optional fields stay optional.
          </p>
        </Card.Body>
      </Card>
      <Card className="rs-card rs-card-static mb-3">
        <Card.Body>
          <h5 className="fw-bold">Third-party services</h5>
          <p className="text-muted mb-0">
            Auth and database (Supabase), payments (e.g. Flutterwave), hosting (e.g. Vercel), and optional partner delivery
            networks process data only to provide those features. Review their policies for processor terms.
          </p>
        </Card.Body>
      </Card>
      <Card className="rs-card rs-card-static mb-3">
        <Card.Body>
          <h5 className="fw-bold">Data deletion</h5>
          <p className="text-muted mb-0">
            Request deletion from <Link to="/account">Account</Link> or <Link to="/support">Support</Link>.
            We remove or anonymise personal data where we can, except records we must keep for payments, disputes, or law
            ({BUSINESS.dataRetentionNote}).
          </p>
        </Card.Body>
      </Card>
    </div>
  )
}
