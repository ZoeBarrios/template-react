import { createBrowserRouter, Link } from 'react-router'
import { FullScreenMessage } from '@/components/full-screen-message'
import { RequireAnonymous, RequireAuth } from '@/features/auth/route-guards'
import { AppLayout } from '@/layouts/app-layout'

const homeLink = (
  <Link to="/" className="font-medium text-primary hover:underline">
    Volver al inicio
  </Link>
)

export const router = createBrowserRouter([
  {
    HydrateFallback: () => <FullScreenMessage title="Cargando…" />,
    errorElement: <FullScreenMessage title="Algo salió mal.">{homeLink}</FullScreenMessage>,
    children: [
      {
        element: <RequireAnonymous />,
        children: [
          {
            path: '/login',
            lazy: async () => ({
              Component: (await import('@/features/auth/login-page')).LoginPage,
            }),
          },
          {
            path: '/registro',
            lazy: async () => ({
              Component: (await import('@/features/auth/register-page')).RegisterPage,
            }),
          },
        ],
      },
      {
        element: <RequireAuth />,
        children: [
          {
            element: <AppLayout />,
            children: [
              {
                path: '/',
                lazy: async () => ({
                  Component: (await import('@/features/tasks/tasks-page')).TasksPage,
                }),
              },
            ],
          },
        ],
      },
      {
        path: '*',
        element: <FullScreenMessage title="Esta página no existe.">{homeLink}</FullScreenMessage>,
      },
    ],
  },
])
