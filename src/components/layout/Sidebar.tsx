import { useAuthStore } from '@/stores/authStore'
import { LayoutDashboard, Palette, Settings, LogOut, FileStack } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: FileStack, label: 'Apresentações', path: '/presentations' },
  { icon: Palette, label: 'Brand Kits', path: '/brand-kits' },
  { icon: Settings, label: 'Configurações', path: '/settings' },
]

export function Sidebar() {
  const { signOut } = useAuthStore()
  const location = useLocation()

  return (
    <nav
      className="hidden md:flex flex-col items-center gap-2 bg-white py-6 px-3 w-[72px] shrink-0"
      style={{ borderRadius: '2.5rem', boxShadow: 'var(--shadow-bento)' }}
    >
      <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4">
        <span className="text-dark-900 font-bold text-lg">S</span>
      </div>

      <div className="flex flex-col gap-2 flex-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200',
                isActive
                  ? 'bg-accent-light text-dark-900'
                  : 'hover:bg-cream-50 text-dark-700'
              )}
              title={item.label}
            >
              <item.icon className="w-5 h-5" />
            </Link>
          )
        })}
      </div>

      <button
        onClick={signOut}
        className="w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-red-50 text-dark-700 hover:text-red-500 transition-all duration-200"
        title="Sair"
      >
        <LogOut className="w-5 h-5" />
      </button>
    </nav>
  )
}
