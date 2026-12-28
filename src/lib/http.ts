import axios, { type AxiosError } from 'axios'
import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'

interface FieldError {
  field: string
  errors: string[]
}

interface ApiErrorBody {
  message?: string
  details?: FieldError[]
}

const GENERIC_MESSAGE = 'Ocurrió un error inesperado. Intentá de nuevo en un rato.'
const NETWORK_MESSAGE = 'No se pudo conectar con el servidor. Revisá tu conexión.'

export class ApiError extends Error {
  readonly status: number
  readonly details: FieldError[]

  constructor(message: string, status: number, details: FieldError[] = []) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }

  static from(error: AxiosError<ApiErrorBody>): ApiError {
    if (!error.response) return new ApiError(NETWORK_MESSAGE, 0)
    const { status, data } = error.response
    const message = status >= 500 || !data?.message ? GENERIC_MESSAGE : data.message
    return new ApiError(message, status, data?.details)
  }
}

export const errorMessage = (error: unknown) =>
  error instanceof ApiError ? error.message : GENERIC_MESSAGE

/** Muestra los errores de la API en sus campos o, si no son de un campo, en el formulario. */
export function applyErrors<T extends FieldValues>(error: unknown, setError: UseFormSetError<T>) {
  if (error instanceof ApiError && error.details.length > 0) {
    for (const { field, errors } of error.details) {
      setError(field as Path<T>, { message: errors[0] })
    }
    return
  }
  setError('root', { message: errorMessage(error) })
}

let onUnauthorized = () => {}

/** La app define qué hacer cuando vence la sesión. */
export const setUnauthorizedHandler = (handler: () => void) => {
  onUnauthorized = handler
}

/** La sesión es una cookie httpOnly: el navegador la manda sola. */
const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  withCredentials: true,
})

client.interceptors.response.use(undefined, (error: AxiosError<ApiErrorBody>) => {
  if (error.response?.status === 401) onUnauthorized()
  return Promise.reject(ApiError.from(error))
})

export const api = {
  get: <T>(url: string) => client.get<T>(url).then((r) => r.data),
  post: <T = void>(url: string, body?: unknown) => client.post<T>(url, body).then((r) => r.data),
  patch: <T>(url: string, body: unknown) => client.patch<T>(url, body).then((r) => r.data),
  delete: (url: string) => client.delete<void>(url).then((r) => r.data),
}
