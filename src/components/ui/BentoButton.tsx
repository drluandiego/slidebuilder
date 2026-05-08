import { cn } from '@/lib/utils'
import { type ButtonHTMLAttributes } from 'react'

interface BentoButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'dark' | 'danger'
  size?: 'sm' | 'md'
}

export function BentoButton({
  children,
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: BentoButtonProps) {
  const variants = {
    primary: 'bg-accent text-dark-900 hover:opacity-90 shadow-sm',
    secondary: 'bg-cream-50 text-dark-700 hover:bg-cream-100',
    dark: 'bg-dark-900 text-white hover:bg-dark-800 shadow-md',
    danger: 'bg-red-50 text-red-600 hover:bg-red-100',
  }

  const sizes = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-6',
  }

  return (
    <button
      className={cn(
        'font-semibold rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
