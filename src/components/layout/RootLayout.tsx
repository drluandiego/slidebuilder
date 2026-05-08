import { Sidebar } from './Sidebar'
import { FloatingHeader } from './FloatingHeader'
import { type ReactNode } from 'react'

interface RootLayoutProps {
  children: ReactNode
  title: string
  actions?: ReactNode
}

export function RootLayout({ children, title, actions }: RootLayoutProps) {
  return (
    <div className="min-h-screen flex p-4 sm:p-6 gap-6 relative bg-cream-50">
      <Sidebar />
      <div className="flex-1 flex flex-col gap-6 mx-auto w-full max-w-[72rem]">
        <FloatingHeader title={title} actions={actions} />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  )
}
