import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { api, ApiError } from '@/lib/http'
import { sessionKey } from './api'
import { LoginPage } from './login-page'

function setup() {
  const queryClient = new QueryClient()
  render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    </QueryClientProvider>,
  )
  return { queryClient, user: userEvent.setup() }
}

describe('LoginPage', () => {
  afterEach(() => vi.restoreAllMocks())

  it('valida antes de llamar a la API', async () => {
    const post = vi.spyOn(api, 'post')
    const { user } = setup()

    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(await screen.findByText('Ingresá un email válido.')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInvalid()
    expect(post).not.toHaveBeenCalled()
  })

  it('muestra el error de la API y guarda la sesión cuando entra', async () => {
    const account = { id: '1', email: 'ana@example.com', username: 'Ana' }
    vi.spyOn(api, 'post')
      .mockRejectedValueOnce(new ApiError('Email o contraseña incorrectos.', 401))
      .mockResolvedValueOnce({ user: account })
    const { user, queryClient } = setup()

    await user.type(screen.getByLabelText('Email'), account.email)
    await user.type(screen.getByLabelText('Contraseña'), 'clave-segura')
    await user.click(screen.getByRole('button', { name: 'Entrar' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Email o contraseña incorrectos.')

    await user.click(screen.getByRole('button', { name: 'Entrar' }))
    await vi.waitFor(() => expect(queryClient.getQueryData(sessionKey)).toEqual(account))
  })
})
