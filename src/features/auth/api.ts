import { useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { api, ApiError } from '@/lib/http'
import type { LoginValues, RegisterValues } from './schemas'

export interface User {
  id: string
  email: string
  username: string
}

export const sessionKey = ['session']

/** Cambia la cuenta y borra los datos guardados de la anterior. */
export function setSession(queryClient: QueryClient, user: User | null) {
  queryClient.setQueryData(sessionKey, user)
  queryClient.removeQueries({ predicate: ({ queryKey }) => queryKey[0] !== sessionKey[0] })
}

/** La cuenta actual, o `null` si no hay sesión. */
export const useSession = () =>
  useQuery({
    queryKey: sessionKey,
    queryFn: async () => {
      try {
        return (await api.get<{ user: User }>('/auth/check-status')).user
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) return null
        throw error
      }
    },
    staleTime: Infinity,
  })

function useStartSession<T>(url: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (values: T) => api.post<{ user: User }>(url, values),
    onSuccess: ({ user }) => setSession(queryClient, user),
    // El formulario muestra el error.
    meta: { toastError: false },
  })
}

export const useLogin = () => useStartSession<LoginValues>('/auth/login')
export const useRegister = () => useStartSession<RegisterValues>('/auth/register')

export function useLogout() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => api.post('/auth/logout'),
    onSuccess: () => setSession(queryClient, null),
  })
}
