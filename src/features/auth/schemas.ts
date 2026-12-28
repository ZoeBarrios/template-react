import { z } from 'zod'

const email = z.email('Ingresá un email válido.')

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Ingresá tu contraseña.'),
})

export const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(2, 'El nombre tiene que tener al menos 2 caracteres.')
    .max(50, 'El nombre puede tener hasta 50 caracteres.'),
  email,
  password: z
    .string()
    .min(8, 'La contraseña tiene que tener al menos 8 caracteres.')
    .max(72, 'La contraseña puede tener hasta 72 caracteres.'),
})

export type LoginValues = z.infer<typeof loginSchema>
export type RegisterValues = z.infer<typeof registerSchema>
