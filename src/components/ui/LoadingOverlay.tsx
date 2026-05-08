import { Loader2 } from 'lucide-react'

interface LoadingOverlayProps {
  message?: string
}

export function LoadingOverlay({ message = 'Carregando...' }: LoadingOverlayProps) {
  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center z-50"
      style={{ background: 'rgba(253, 251, 247, 0.92)', backdropFilter: 'blur(8px)' }}
    >
      <Loader2 className="w-8 h-8 text-dark-900 animate-spin mb-3" />
      <p className="text-sm text-dark-700 font-medium">{message}</p>
    </div>
  )
}
