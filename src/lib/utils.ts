import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Une clases de Tailwind; si dos se pisan, gana la última. */
export const cn = (...classes: ClassValue[]) => twMerge(clsx(classes))
