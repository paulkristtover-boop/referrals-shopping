import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
import { useAuth } from '../contexts/AuthContext'
import { BRAND, BRAND_TAGLINE, TG, IG, IG_HANDLE } from '../lib/brand'
import { formatMoney } from '../lib/money'
import { timeGreeting, seasonNote, personalGreeting } from '../lib/greeting'

type PortalTile = {
  to: string
  icon: string
  title: string
  desc: string
  badge?: string
  tone?: 'primary' | 'success' | 'neutral'
  auth?: boolean
}

export default function Home() {
  const { user, profile } = useAuth()
  const loggedIn = !!user
  const isAdmin = profile?.role === 'admin'
  const bal = Number(profile?.balance || 0)

  const greet = loggedIn
    ? personalGreeting({ username: profile?.username, full_name: profile?.full_name })
    : timeGreeting()
  const season = seasonNote()

  const path = (member: string, guest: string) => (loggedIn && !isAdmin ? member : guest)

  const tiles: PortalTile[] = [
    {
      to: path('/promote', '/register?intent=promote'),
      icon: 'bi-bag-plus',
      title: 'Buy',
      desc: 'Order real delivery or supplier network',
      badge: 'Orders',
      tone: 'primary',
    },
    {
      to: path('/earn', '/register?intent=earn'),
      icon: 'bi-cash-coin',
      title: 'Earn',
      desc: 'Jobs · proof · get paid in ₦',
      badge: 'Work',
      tone: 'success',
    },
    {
      to: path('/dashboard', '/login'),
      icon: 'bi-grid-1x2',
      title: 'Dashboard',
      desc: 'Balance, ads, and activity',
      auth: true,
    },
    {
      to: path('/bills', '/login'),
      icon: 'bi-phone',
      title: 'Bills',
      desc: 'Airtime · data · power · TV',
      auth: true,
    },
    {
      to: path('/growth', '/login'),
      icon: 'bi-graph-up-arrow',
      title: 'Growth',
      desc: 'Supplier / non-real network',
      auth: true,
    },
    {
      to: path('/wallet', '/login'),
      icon: 'bi-bank',
      title: 'Withdraw',
      desc: 'Bank or crypto cash-out',
      auth: true,
    },
    {
      to: '/codes',
      icon: 'bi-ticket-perforated',
      title: 'Codes',
      desc: 'Free engagement tips',
    },
    {
      to: '/guide',
      icon: 'bi-book',
      title: 'Guide',
      desc: 'How the portal works',
    },
    {
      to: '/faq',
      icon: 'bi-question-circle',
      title: 'FAQ',
      desc: 'Short answers',
    },
    {
      to: path('/account', '/login'),
      icon: 'bi-person-circle',
      title: 'Account',
      desc: 'Profile · security · settings',
      auth: true,
    },
    {
      to: path('/history', '/login'),
      icon: 'bi-clock-history',
      title: 'History',
      desc: 'Past activity',
      auth: true,
    },
    {
      to: path('/support', '/support'),
      icon: 'bi-headset',
      title: 'Support',
      desc: 'Get help',
    },
  ]

  const visible = tiles.filter((t) => !t.auth || loggedIn)

  return (
    <div className="page-enter portal-page">
      <header className="portal-header">
        <div className="portal-header-top">
          <div className="portal-brand">
            <Logo size={40} showText={false} />
            <div>
              <div className="portal-brand-name">{BRAND}</div>
              <div className="portal-brand-tag">{BRAND_TAGLINE}</div>
            </div>
          </div>
          <div className="portal-header-actions">
            {loggedIn ? (
              <>
                <div className="portal-balance">
                  <span>Wallet</span>
                  <strong>{formatMoney(bal)}</strong>
                </div>
                {isAdmin ? (
                  <Link to="/admin" className="btn btn-sm btn-primary">
                    Admin
                  </Link>
                ) : (
                  <Link to="/account" className="btn btn-sm btn-outline-primary">
                    Me
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-sm btn-outline-primary">
                  Login
                </Link>
                <Link to="/register" className="btn btn-sm btn-primary">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="portal-greet">
          <h1 className="portal-greet-title">{greet}</h1>
          <p className="portal-greet-sub">
            {season || (loggedIn ? 'Choose a module below to continue.' : 'Nigeria portal for real delivery and task earnings.')}
          </p>
        </div>

        {!loggedIn && (
          <div className="portal-auth-strip">
            <Link to="/register?intent=promote" className="btn btn-primary">
              Open Buy portal
            </Link>
            <Link to="/register?intent=earn" className="btn btn-outline-primary">
              Open Earn portal
            </Link>
          </div>
        )}
      </header>

      <section className="portal-section">
        <div className="portal-section-head">
          <h2>Modules</h2>
          <span className="text-muted small">Tap any service</span>
        </div>
        <div className="portal-grid">
          {visible.map((t) => (
            <Link key={t.title} to={t.to} className={`portal-tile tone-${t.tone || 'neutral'}`}>
              <span className="portal-tile-icon">
                <i className={`bi ${t.icon}`} />
              </span>
              <span className="portal-tile-body">
                <span className="portal-tile-title">
                  {t.title}
                  {t.badge ? <span className="portal-tile-badge">{t.badge}</span> : null}
                </span>
                <span className="portal-tile-desc">{t.desc}</span>
              </span>
              <i className="bi bi-chevron-right portal-tile-chevron" aria-hidden />
            </Link>
          ))}
        </div>
      </section>

      <section className="portal-section">
        <div className="portal-section-head">
          <h2>Classes</h2>
        </div>
        <div className="portal-class-row">
          <div className="portal-class-card real">
            <strong>Real people</strong>
            <p>Earn users on this portal do the action and upload proof.</p>
            <Link to={path('/promote', '/register?intent=promote')}>Order real →</Link>
          </div>
          <div className="portal-class-card supplier">
            <strong>Supplier / non-real</strong>
            <p>Partner network rates · pay from wallet · not Earn users.</p>
            <Link to={path('/growth', '/login')}>Open Growth →</Link>
          </div>
        </div>
      </section>

      <footer className="portal-footer">
        <Link to="/guide">Guide</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/legal">Legal</Link>
        <a href={TG} target="_blank" rel="noreferrer">
          Telegram
        </a>
        <a href={IG} target="_blank" rel="noreferrer">
          {IG_HANDLE}
        </a>
      </footer>
    </div>
  )
}
