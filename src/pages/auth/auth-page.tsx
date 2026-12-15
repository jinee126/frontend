import { Navigate } from 'react-router'
import { useHasValidToken } from '@/hooks/use-has-valid-token'
import SignIn from '@/pages/auth/sign-in.tsx'

export default function AuthPage() {
  const authenticated = useHasValidToken()
  if (authenticated) return <Navigate to="/" replace />

  return (
    <div className="login-wrap">
      <div className="container">
        <h1 className="logo-img">API PORTAL</h1>
        <main className="content">
          <SignIn />
        </main>
      </div>
    </div>
  )
}
