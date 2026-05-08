import { useState } from 'react'
import { useAuthStore } from '@/stores/authStore'
import { LayoutDashboard, Palette, Settings, LogOut, FileStack, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: FileStack, label: 'Apresentações', path: '/presentations' },
  { icon: Palette, label: 'Brand Kits', path: '/brand-kits' },
  { icon: Settings, label: 'Configurações', path: '/settings' },
]

export function MobileDrawer() {
  const [open, setOpen] = useState(false)
  const { signOut } = useAuthStore()
  const location = useLocation()

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="md:hidden w-10 h-10 rounded-2xl bg-white shadow-bento flex items-center justify-center"
      >
        <Menu className="w-5 h-5 text-dark-900" />
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-[4px] z-50"
            onClick={() => setOpen(false)}
          />
          <div
            className="fixed left-0 top-0 bottom-0 w-72 bg-white p-6 z-50 flex flex-col"
            style={{ borderRadius: '0 2.5rem 2.5rem 0' }}
          >
            <div className="flex items-center justify-between mb-8">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                <span className="text-dark-900 font-bold">S</span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-10 h-10 rounded-2xl hover:bg-cream-50 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-dark-700" />
              </button>
            </div>

            <div className="flex flex-col gap-2 flex-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex items-center gap-4 py-3 px-4 rounded-2xl transition-all duration-200',
                      isActive
                        ? 'bg-accent-light text-dark-900 font-semibold'
                        : 'hover:bg-cream-50 text-dark-700'
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm">{item.label}</span>
                  </Link>
                )
              })}
            </div>

            <button
              onClick={() => {
                setOpen(false)
                signOut()
              }}
              className="flex items-center gap-4 py-3 px-4 rounded-2xl hover:bg-red-50 text-dark-700 hover:text-red-500 transition-all duration-200"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-medium">Sair</span>
            </button>
          </div>
        </>
      )}
    </>
  )
}
