import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

type Tab = { to: string; icon: string; label: string; end?: boolean; match?: string[] }

export default function BottomTabBar() {
  const { user, profile } = useAuth()
  const { pathname } = useLocation()

  if (!user) {
    return (
      <TabBar
        tabs={[
          { to: '/', icon: 'bi-house', label: 'Home', end: true },
          { to: '/codes', icon: 'bi-ticket-perforated', label: 'Free' },
          { to: '/guide', icon: 'bi-book', label: 'How' },
          { to: '/login', icon: 'bi-box-arrow-in-right', label: 'Login' },
        ]}
        pathname={pathname}
      />
    )
  }

  if (profile?.role === 'admin') {
    return (
      <TabBar
        tabs={[
          { to: '/admin', icon: 'bi-grid-1x2', label: 'Admin', end: true, match: ['/admin'] },
          { to: '/codes', icon: 'bi-ticket-perforated', label: 'Free' },
          { to: '/admin/support', icon: 'bi-headset', label: 'Help' },
          { to: '/account', icon: 'bi-person-circle', label: 'Me', match: ['/account', '/wallet', '/bills', '/growth', '/security'] },
        ]}
        pathname={pathname}
      />
    )
  }

  /**
   * Plain map:
   * Home = overview · Earn = get paid · Buy = order delivery · Free = codes · Me = money & settings
   */
  return (
    <TabBar
      tabs={[
        { to: '/dashboard', icon: 'bi-house', label: 'Home', match: ['/dashboard'] },
        { to: '/earn', icon: 'bi-cash-coin', label: 'Earn' },
        { to: '/promote', icon: 'bi-bag-plus', label: 'Buy' },
        { to: '/codes', icon: 'bi-ticket-perforated', label: 'Free' },
        {
          to: '/account',
          icon: 'bi-person-circle',
          label: 'Me',
          match: ['/account', '/wallet', '/bills', '/growth', '/security', '/history', '/receipts', '/proofs', '/invite'],
        },
      ]}
      pathname={pathname}
    />
  )
}

function TabBar({ tabs, pathname }: { tabs: Tab[]; pathname: string }) {
  return (
    <nav className="bottom-tab-bar" aria-label="Main">
      {tabs.map((t) => {
        const extra = t.match?.some((m) => pathname === m || pathname.startsWith(m + '/'))
        return (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.end}
            className={({ isActive }) => `bottom-tab ${isActive || extra ? 'active' : ''}`}
          >
            <span className="bottom-tab-icon">
              <i className={`bi ${t.icon}`} />
            </span>
            <span className="bottom-tab-label">{t.label}</span>
          </NavLink>
        )
      })}
    </nav>
  )
}
