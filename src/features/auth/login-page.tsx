import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useLocation } from 'react-router'
import { FormError, TextField } from '@/components/form'
import { Button } from '@/components/ui/button'
import { applyErrors } from '@/lib/http'
import { useLogin } from './api'
import { AuthCard } from './auth-card'
import { loginSchema, type LoginValues } from './schemas'

export function LoginPage() {
  const { state } = useLocation()
  const login = useLogin()
  const { register, handleSubmit, setError, formState } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })
  const { errors } = formState

  return (
    <AuthCard title="Iniciá sesión">
      <form
        noValidate
        className="space-y-4"
        onSubmit={handleSubmit((values) =>
          login.mutate(values, { onError: (error) => applyErrors(error, setError) }),
        )}
      >
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <TextField
          label="Contraseña"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />
        <FormError message={errors.root?.message} />
        <Button type="submit" className="w-full" disabled={login.isPending}>
          {login.isPending ? 'Entrando…' : 'Entrar'}
        </Button>
      </form>
      <p className="text-sm text-muted-foreground">
        ¿No tenés cuenta?{' '}
        <Link to="/registro" state={state} className="font-medium text-primary hover:underline">
          Registrate
        </Link>
      </p>
    </AuthCard>
  )
}
