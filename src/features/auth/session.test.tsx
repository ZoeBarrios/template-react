import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { AppLayout } from '@/layouts/app-layout'
import { api } from '@/lib/http'
import { RequireAnonymous, RequireAuth } from './route-guards'

it('al salir vuelve al login y borra los datos de la cuenta', async () => {
  vi.spyOn(api, 'get').mockResolvedValue({ user: { id: '1', email: 'a@a.com', username: 'Ana' } })
  vi.spyOn(api, 'post').mockResolvedValue(undefined)
  const queryClient = new QueryClient()
  queryClient.setQueryData(['tasks'], [{ id: 't1' }])

  render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <Routes>
          <Route element={<RequireAuth />}>
            <Route element={<AppLayout />}>
              <Route path="/" element="Privado" />
            </Route>
          </Route>
          <Route element={<RequireAnonymous />}>
            <Route path="/login" element="Pantalla de login" />
          </Route>
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  )

  expect(await screen.findByText('Hola, Ana')).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }))

  expect(await screen.findByText('Pantalla de login')).toBeInTheDocument()
  expect(queryClient.getQueryData(['tasks'])).toBeUndefined()
})
