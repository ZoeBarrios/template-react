import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router'
import { Toaster } from 'sonner'
import { useThemeStore } from '@/stores/theme'
import { queryClient } from './query-client'
import { router } from './router'

export function App() {
  const theme = useThemeStore((s) => s.theme)
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster theme={theme} richColors />
    </QueryClientProvider>
  )
}
