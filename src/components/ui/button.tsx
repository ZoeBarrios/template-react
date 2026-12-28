import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  ghost: 'text-muted-foreground hover:bg-muted hover:text-foreground',
}

const sizes = {
  md: 'h-10 px-4 text-sm',
  icon: 'size-10',
}

interface ButtonProps extends ComponentProps<'button'> {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:opacity-60 [&_svg]:size-4.5',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  )
}
