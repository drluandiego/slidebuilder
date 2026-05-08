import { cn } from '@/lib/utils'
import { type ReactNode } from 'react'

interface BentoCardProps {
  children: ReactNode
  className?: string
  large?: boolean
}

export function BentoCard({ children, className, large = false }: BentoCardProps) {
  return (
    <div
      className={cn(
        'bg-white shadow-bento transition-all duration-200 hover:shadow-bento-hover',
        large ? 'rounded-[2.5rem] p-8' : 'rounded-[2rem] p-6',
        className
      )}
    >
      {children}
    </div>
  )
}
