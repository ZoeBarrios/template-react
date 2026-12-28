import { MutationCache, QueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { sessionKey, setSession } from '@/features/auth/api'
import { ApiError, errorMessage, setUnauthorizedHandler } from '@/lib/http'

declare module '@tanstack/react-query' {
  interface Register {
    /** `toastError: false` cuando el componente muestra el error por su cuenta. */
    mutationMeta: { toastError?: boolean }
  }
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      // Solo se reintenta si falló la red o el servidor.
      retry: (count, error) =>
        count < 2 && !(error instanceof ApiError && error.status >= 400 && error.status < 500),
    },
  },
  mutationCache: new MutationCache({
    onError: (error, _variables, _result, mutation) => {
      if (mutation.meta?.toastError !== false) toast.error(errorMessage(error))
    },
  }),
})

// Si la sesión vence a mitad de uso, las rutas privadas mandan al login.
setUnauthorizedHandler(() => {
  if (queryClient.getQueryData(sessionKey)) setSession(queryClient, null)
})
