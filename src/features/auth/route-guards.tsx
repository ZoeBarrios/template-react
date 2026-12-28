import { Navigate, Outlet, useLocation } from 'react-router'
import { Button } from '@/components/ui/button'
import { FullScreenMessage } from '@/components/full-screen-message'
import { errorMessage } from '@/lib/http'
import { useSession } from './api'

function SessionGate({ when }: { when: 'authenticated' | 'anonymous' }) {
  const { data: user, isPending, error, refetch } = useSession()
  const location = useLocation()

  if (isPending) return <FullScreenMessage title="Cargando…" />
  if (error) {
    return (
      <FullScreenMessage title={errorMessage(error)}>
        <Button onClick={() => refetch()}>Reintentar</Button>
      </FullScreenMessage>
    )
  }
  if (when === 'authenticated' && !user) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  }
  if (when === 'anonymous' && user) {
    const from = (location.state as { from?: string } | null)?.from
    return <Navigate to={from ?? '/'} replace />
  }
  return <Outlet />
}

/** Sin sesión manda al login y, después de entrar, vuelve a la página pedida. */
export const RequireAuth = () => <SessionGate when="authenticated" />
export const RequireAnonymous = () => <SessionGate when="anonymous" />
