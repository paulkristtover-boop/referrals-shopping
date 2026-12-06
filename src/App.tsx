import { lazy, Suspense, type ReactNode } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Spinner } from 'react-bootstrap'
import Layout from './components/Layout'
import { useAuth } from './contexts/AuthContext'

/** Lazy page modules — split chunks per route */
const Home = lazy(() => import('./pages/Home'))
const Guide = lazy(() => import('./pages/Guide'))
const Terms = lazy(() => import('./pages/Terms'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Refunds = lazy(() => import('./pages/Refunds'))
const Legal = lazy(() => import('./pages/Legal'))
const Cookies = lazy(() => import('./pages/Cookies'))
const Faq = lazy(() => import('./pages/Faq'))
const Codes = lazy(() => import('./pages/Codes'))
const Support = lazy(() => import('./pages/Support'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Promote = lazy(() => import('./pages/Promote'))
const Earn = lazy(() => import('./pages/Earn'))
const Wallet = lazy(() => import('./pages/Wallet'))
const Invite = lazy(() => import('./pages/Invite'))
const Security = lazy(() => import('./pages/Security'))
const Account = lazy(() => import('./pages/Account'))
const Bills = lazy(() => import('./pages/Bills'))
const Growth = lazy(() => import('./pages/Growth'))
const PosterProofs = lazy(() => import('./pages/PosterProofs'))
const History = lazy(() => import('./pages/History'))
const Receipts = lazy(() => import('./pages/Receipts'))
const Admin = lazy(() => import('./pages/Admin'))
const AdminOwlet = lazy(() => import('./pages/AdminOwlet'))
const AdminSupport = lazy(() => import('./pages/AdminSupport'))

function PageFallback() {
  return (
    <div className="portal-page-fallback text-center py-5">
      <Spinner animation="border" variant="primary" />
      <div className="small text-muted mt-2">Loading module…</div>
    </div>
  )
}

function L({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageFallback />}>{children}</Suspense>
}

function Private({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  if (loading)
    return (
      <div className="text-center py-5">
        <Spinner />
      </div>
    )
  if (!user) return <Navigate to="/login" replace />
  return <>{children}</>
}

function UserOnly({ children }: { children: ReactNode }) {
  const { profile, loading } = useAuth()
  if (loading)
    return (
      <div className="text-center py-5">
        <Spinner />
      </div>
    )
  if (profile?.role === 'admin') return <Navigate to="/admin" replace />
  return <>{children}</>
}

function AdminOnly({ children }: { children: ReactNode }) {
  const { profile, loading } = useAuth()
  if (loading)
    return (
      <div className="text-center py-5">
        <Spinner />
      </div>
    )
  if (profile?.role !== 'admin') return <Navigate to="/dashboard" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={
            <L>
              <Home />
            </L>
          }
        />
        <Route path="guide" element={<L><Guide /></L>} />
        <Route path="faq" element={<L><Faq /></L>} />
        <Route path="codes" element={<L><Codes /></L>} />
        <Route path="support" element={<L><Support /></L>} />
        <Route path="terms" element={<L><Terms /></L>} />
        <Route path="privacy" element={<L><Privacy /></L>} />
        <Route path="refunds" element={<L><Refunds /></L>} />
        <Route path="legal" element={<L><Legal /></L>} />
        <Route path="cookies" element={<L><Cookies /></L>} />
        <Route path="login" element={<L><Login /></L>} />
        <Route path="register" element={<L><Register /></L>} />

        <Route
          path="dashboard"
          element={
            <Private>
              <UserOnly>
                <L>
                  <Dashboard />
                </L>
              </UserOnly>
            </Private>
          }
        />
        <Route
          path="promote"
          element={
            <Private>
              <UserOnly>
                <L>
                  <Promote />
                </L>
              </UserOnly>
            </Private>
          }
        />
        <Route
          path="earn"
          element={
            <Private>
              <UserOnly>
                <L>
                  <Earn />
                </L>
              </UserOnly>
            </Private>
          }
        />
        <Route
          path="wallet"
          element={
            <Private>
              <UserOnly>
                <L>
                  <Wallet />
                </L>
              </UserOnly>
            </Private>
          }
        />
        <Route
          path="bills"
          element={
            <Private>
              <UserOnly>
                <L>
                  <Bills />
                </L>
              </UserOnly>
            </Private>
          }
        />
        <Route
          path="growth"
          element={
            <Private>
              <UserOnly>
                <L>
                  <Growth />
                </L>
              </UserOnly>
            </Private>
          }
        />
        <Route
          path="invite"
          element={
            <Private>
              <UserOnly>
                <L>
                  <Invite />
                </L>
              </UserOnly>
            </Private>
          }
        />
        <Route
          path="receipts"
          element={
            <Private>
              <UserOnly>
                <L>
                  <Receipts />
                </L>
              </UserOnly>
            </Private>
          }
        />
        <Route
          path="history"
          element={
            <Private>
              <UserOnly>
                <L>
                  <History />
                </L>
              </UserOnly>
            </Private>
          }
        />
        <Route
          path="proofs"
          element={
            <Private>
              <UserOnly>
                <L>
                  <PosterProofs />
                </L>
              </UserOnly>
            </Private>
          }
        />
        <Route
          path="security"
          element={
            <Private>
              <L>
                <Security />
              </L>
            </Private>
          }
        />
        <Route
          path="account"
          element={
            <Private>
              <L>
                <Account />
              </L>
            </Private>
          }
        />
        <Route
          path="admin/owlet"
          element={
            <Private>
              <AdminOnly>
                <L>
                  <AdminOwlet />
                </L>
              </AdminOnly>
            </Private>
          }
        />
        <Route
          path="admin"
          element={
            <Private>
              <AdminOnly>
                <L>
                  <Admin />
                </L>
              </AdminOnly>
            </Private>
          }
        />
        <Route
          path="admin/support"
          element={
            <Private>
              <AdminOnly>
                <L>
                  <AdminSupport />
                </L>
              </AdminOnly>
            </Private>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
