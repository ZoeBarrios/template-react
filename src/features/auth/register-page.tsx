import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useLocation } from 'react-router'
import { FormError, TextField } from '@/components/form'
import { Button } from '@/components/ui/button'
import { applyErrors } from '@/lib/http'
import { useRegister } from './api'
import { AuthCard } from './auth-card'
import { registerSchema, type RegisterValues } from './schemas'

export function RegisterPage() {
  const { state } = useLocation()
  const signUp = useRegister()
  const { register, handleSubmit, setError, formState } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: '', email: '', password: '' },
  })
  const { errors } = formState

  return (
    <AuthCard title="Creá tu cuenta">
      <form
        noValidate
        className="space-y-4"
        onSubmit={handleSubmit((values) =>
          signUp.mutate(values, { onError: (error) => applyErrors(error, setError) }),
        )}
      >
        <TextField
          label="Nombre"
          autoComplete="name"
          error={errors.username?.message}
          {...register('username')}
        />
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
          autoComplete="new-password"
          error={errors.password?.message}
          {...register('password')}
        />
        <FormError message={errors.root?.message} />
        <Button type="submit" className="w-full" disabled={signUp.isPending}>
          {signUp.isPending ? 'Creando…' : 'Crear cuenta'}
        </Button>
      </form>
      <p className="text-sm text-muted-foreground">
        ¿Ya tenés cuenta?{' '}
        <Link to="/login" state={state} className="font-medium text-primary hover:underline">
          Iniciá sesión
        </Link>
      </p>
    </AuthCard>
  )
}
