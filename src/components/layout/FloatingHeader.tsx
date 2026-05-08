import { MobileDrawer } from './MobileDrawer'
import { type ReactNode } from 'react'

interface FloatingHeaderProps {
  title: string
  actions?: ReactNode
}

export function FloatingHeader({ title, actions }: FloatingHeaderProps) {
  return (
    <header className="bg-white rounded-full shadow-bento px-6 py-3 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        <MobileDrawer />
        <h1 className="text-lg font-bold text-dark-900">{title}</h1>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  )
}
