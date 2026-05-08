import { useEffect, Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@/lib/queryClient'
import { useAuthStore } from '@/stores/authStore'
import { Toaster } from 'sonner'
import { LoginPage } from '@/pages/LoginPage'
import { LoadingOverlay } from '@/components/ui/LoadingOverlay'

const DashboardPage = lazy(() => import('@/pages/DashboardPage').then((m) => ({ default: m.DashboardPage })))
const UploadPage = lazy(() => import('@/pages/UploadPage').then((m) => ({ default: m.UploadPage })))
const PresentationsPage = lazy(() => import('@/pages/PresentationsPage').then((m) => ({ default: m.PresentationsPage })))
const BrandKitsPage = lazy(() => import('@/pages/BrandKitsPage').then((m) => ({ default: m.BrandKitsPage })))
const EditorPage = lazy(() => import('@/pages/EditorPage').then((m) => ({ default: m.EditorPage })))
const SettingsPage = lazy(() => import('@/pages/SettingsPage').then((m) => ({ default: m.SettingsPage })))

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuthStore()
  if (isLoading) return <LoadingOverlay message="Carregando..." />
  return user ? <>{children}</> : <Navigate to="/login" replace />
}

function AppRoutes() {
  const { user, isLoading, init } = useAuthStore()

  useEffect(() => {
    init()
  }, [init])

  if (isLoading) {
    return <LoadingOverlay message="Inicializando..." />
  }

  return (
    <Suspense fallback={<LoadingOverlay message="Carregando..." />}>
      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <LoginPage />}
        />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/upload"
          element={
            <PrivateRoute>
              <UploadPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/presentations"
          element={
            <PrivateRoute>
              <PresentationsPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/brand-kits"
          element={
            <PrivateRoute>
              <BrandKitsPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/editor/:id"
          element={
            <PrivateRoute>
              <EditorPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <PrivateRoute>
              <SettingsPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </Suspense>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#fff',
            border: 'none',
            borderRadius: '1.5rem',
            boxShadow: 'var(--shadow-bento-hover)',
            fontFamily: "'Outfit', sans-serif",
          },
        }}
      />
    </QueryClientProvider>
  )
}

export default App
