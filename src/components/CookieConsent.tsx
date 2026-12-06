import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from 'react-bootstrap'

const KEY = 'rs_cookie_consent'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true)
    } catch {
      setVisible(true)
    }
  }, [])

  const save = (value: 'essential' | 'all') => {
    try {
      localStorage.setItem(KEY, value)
      localStorage.setItem('rs_cookie_consent_at', new Date().toISOString())
    } catch {
      /* ignore */
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="cookie-consent" role="dialog" aria-label="Cookie consent">
      <div className="cookie-consent-inner">
        <p className="cookie-consent-text mb-2">
          We use essential cookies to run the portal (login, security). Optional analytics only if you allow them.{' '}
          <Link to="/cookies">Cookie policy</Link> · <Link to="/privacy">Privacy</Link>
        </p>
        <div className="cookie-consent-actions">
          <Button size="sm" variant="outline-secondary" onClick={() => save('essential')}>
            Essential only
          </Button>
          <Button size="sm" variant="primary" onClick={() => save('all')}>
            Allow all
          </Button>
        </div>
      </div>
    </div>
  )
}
