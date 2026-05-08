import { cn } from '@/lib/utils'
import { type InputHTMLAttributes, forwardRef } from 'react'

interface BentoInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const BentoInput = forwardRef<HTMLInputElement, BentoInputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-dark-700 mb-1.5 ml-1">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full bg-cream-50 hover:bg-cream-100 focus:bg-white rounded-full px-5 py-3 text-sm',
            'focus:outline-none focus:ring-2 focus:ring-accent/50 text-dark-900 transition-all',
            'placeholder:text-dark-700/40 border-none',
            error && 'ring-2 ring-red-400',
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-500 mt-1 ml-1">{error}</p>}
      </div>
    )
  }
)
BentoInput.displayName = 'BentoInput'
