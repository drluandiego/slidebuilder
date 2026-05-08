import { cn } from '@/lib/utils'
import { type ReactNode } from 'react'

interface DarkWidgetProps {
  children: ReactNode
  className?: string
}

export function DarkWidget({ children, className }: DarkWidgetProps) {
  return (
    <div
      className={cn(
        'bg-dark-900 text-white relative overflow-hidden flex flex-col rounded-[2rem] shadow-bento p-8',
        className
      )}
    >
      <div
        className="absolute right-0 top-0 w-60 h-60 rounded-full pointer-events-none"
        style={{
          background: 'rgba(255, 209, 102, 0.12)',
          filter: 'blur(60px)',
          transform: 'translate(20%, -20%)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
