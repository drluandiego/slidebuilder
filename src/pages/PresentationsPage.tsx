import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { BentoCard } from '@/components/ui/BentoCard'
import { BentoButton } from '@/components/ui/BentoButton'
import { LoadingOverlay } from '@/components/ui/LoadingOverlay'
import { getPresentations, deletePresentation } from '@/services/presentations.service'
import type { Presentation } from '@/types'
import { Plus, FileStack, Trash2, Wand2, Calendar, ChevronRight } from 'lucide-react'
import { toast } from 'sonner'

const statusMap: Record<string, { label: string; color: string }> = {
  uploaded: { label: 'Enviado', color: 'bg-blue-50 text-blue-600' },
  extracting: { label: 'Extraindo', color: 'bg-yellow-50 text-yellow-600' },
  processing: { label: 'Processando', color: 'bg-purple-50 text-purple-600' },
  completed: { label: 'Concluído', color: 'bg-green-50 text-green-600' },
  failed: { label: 'Erro', color: 'bg-red-50 text-red-600' },
}

export function PresentationsPage() {
  const [presentations, setPresentations] = useState<Presentation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const data = await getPresentations()
      setPresentations(data)
    } catch (err) {
      toast.error('Erro ao carregar apresentações')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id: string) {
    try {
      await deletePresentation(id)
      toast.success('Apresentação removida')
      loadData()
    } catch (err) {
      toast.error('Erro ao remover')
    }
  }

  if (loading) return <LoadingOverlay />

  return (
    <RootLayout
      title="Minhas Apresentações"
      actions={
        <Link to="/upload">
          <BentoButton size="sm">
            <Plus className="w-4 h-4 mr-1.5" />
            Nova
          </BentoButton>
        </Link>
      }
    >
      {presentations.length === 0 ? (
        <BentoCard className="flex flex-col items-center justify-center py-16 text-center">
          <FileStack className="w-12 h-12 text-cream-200 mb-3" />
          <p className="text-dark-700/50 mb-4">Nenhuma apresentação ainda.</p>
          <Link to="/upload">
            <BentoButton size="sm">
              <Plus className="w-4 h-4 mr-1.5" />
              Criar primeira apresentação
            </BentoButton>
          </Link>
        </BentoCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {presentations.map((pres) => {
            const status = statusMap[pres.status] || { label: pres.status, color: 'bg-gray-50 text-gray-500' }
            return (
              <BentoCard key={pres.id}>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 bg-accent-light rounded-xl flex items-center justify-center">
                    <FileStack className="w-5 h-5 text-dark-900" />
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${status.color}`}>
                    {status.label}
                  </span>
                </div>

                <h4 className="font-bold text-dark-900 mb-1 line-clamp-1">{pres.title}</h4>
                <p className="text-xs text-dark-700/50 mb-3">{pres.original_filename}</p>

                <div className="flex items-center gap-4 text-xs text-dark-700/50 mb-4">
                  <div className="flex items-center gap-1">
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>{pres.total_slides || 0} slides</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{new Date(pres.created_at).toLocaleDateString('pt-BR')}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {pres.status === 'completed' && (
                    <Link to={`/editor/${pres.id}`} className="flex-1">
                      <BentoButton size="sm" className="w-full">
                        Abrir
                        <ChevronRight className="w-3.5 h-3.5 ml-1" />
                      </BentoButton>
                    </Link>
                  )}
                  <button
                    onClick={() => handleDelete(pres.id)}
                    className="w-9 h-9 rounded-xl hover:bg-red-50 flex items-center justify-center text-dark-700 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </BentoCard>
            )
          })}
        </div>
      )}
    </RootLayout>
  )
}
