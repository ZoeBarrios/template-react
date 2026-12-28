import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      className={cn(
        'h-10 w-full rounded-lg border bg-card px-3 text-base placeholder:text-muted-foreground aria-invalid:border-destructive sm:text-sm',
        className,
      )}
      {...props}
    />
  )
}
