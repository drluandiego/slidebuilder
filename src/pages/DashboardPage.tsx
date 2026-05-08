import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { BentoCard } from '@/components/ui/BentoCard'
import { DarkWidget } from '@/components/ui/DarkWidget'
import { BentoButton } from '@/components/ui/BentoButton'
import { getPresentations } from '@/services/presentations.service'
import type { Presentation } from '@/types'
import { Plus, FileStack, Wand2, Download, ChevronRight, Calendar } from 'lucide-react'
import { toast } from 'sonner'

const statusMap: Record<string, { label: string; color: string }> = {
  uploaded: { label: 'Enviado', color: 'bg-blue-50 text-blue-600' },
  extracting: { label: 'Extraindo', color: 'bg-yellow-50 text-yellow-600' },
  processing: { label: 'Processando', color: 'bg-purple-50 text-purple-600' },
  completed: { label: 'Concluído', color: 'bg-green-50 text-green-600' },
  failed: { label: 'Erro', color: 'bg-red-50 text-red-600' },
}

export function DashboardPage() {
  const [presentations, setPresentations] = useState<Presentation[]>([])
  const [stats, setStats] = useState({ total: 0, completed: 0, downloads: 0 })

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const data = await getPresentations()
      setPresentations(data.slice(0, 5))
      setStats({
        total: data.length,
        completed: data.filter((p) => p.status === 'completed').length,
        downloads: 0,
      })
    } catch (err) {
      toast.error('Erro ao carregar dados')
    }
  }

  return (
    <RootLayout
      title="Dashboard"
      actions={
        <Link to="/upload">
          <BentoButton size="sm">
            <Plus className="w-4 h-4 mr-1.5" />
            Nova Apresentação
          </BentoButton>
        </Link>
      }
    >
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {/* Card principal — Upload */}
        <div className="xl:col-span-2">
          <BentoCard large className="h-full min-h-[320px] flex flex-col justify-center items-center text-center">
            <div className="w-16 h-16 bg-accent-light rounded-2xl flex items-center justify-center mb-5">
              <Wand2 className="w-8 h-8 text-dark-900" />
            </div>
            <h2 className="text-2xl font-bold text-dark-900 mb-2">
              Reestilize suas apresentações
            </h2>
            <p className="text-dark-700/60 max-w-md mb-6">
              Faça upload de um PPTX ou PDF, escolha um Brand Kit e Design Style,
              e deixe a IA criar uma nova versão visualmente impactante.
            </p>
            <Link to="/upload">
              <BentoButton>
                <Plus className="w-4 h-4 mr-1.5" />
                Começar agora
              </BentoButton>
            </Link>
          </BentoCard>
        </div>

        {/* Widget escuro — Stats */}
        <DarkWidget className="h-full min-h-[320px]">
          <h3 className="text-base font-bold mb-5 relative z-10">Atividade</h3>
          <div className="flex flex-col gap-4">
            <div className="bg-white/6% rounded-[1rem] p-4">
              <div className="flex items-center gap-3">
                <FileStack className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Apresentações</p>
                  <p className="text-xs text-white/55 mt-0.5">{stats.total} decks no total</p>
                </div>
              </div>
            </div>
            <div className="bg-white/6% rounded-[1rem] p-4">
              <div className="flex items-center gap-3">
                <Wand2 className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Reestilizações</p>
                  <p className="text-xs text-white/55 mt-0.5">{stats.completed} concluídas</p>
                </div>
              </div>
            </div>
            <div className="bg-white/6% rounded-[1rem] p-4">
              <div className="flex items-center gap-3">
                <Download className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Downloads</p>
                  <p className="text-xs text-white/55 mt-0.5">{stats.downloads} exports</p>
                </div>
              </div>
            </div>
          </div>
        </DarkWidget>
      </div>

      {/* Lista de apresentações recentes */}
      <div className="mt-6">
        <BentoCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-dark-900">Apresentações recentes</h3>
            <Link to="/presentations" className="text-sm text-dark-700 hover:text-dark-900 font-medium">
              Ver todas
            </Link>
          </div>

          {presentations.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileStack className="w-10 h-10 text-cream-200 mb-3" />
              <p className="text-dark-700/50 text-sm">
                Nenhuma apresentação ainda.{' '}
                <Link to="/upload" className="text-dark-900 font-medium hover:underline">
                  Crie sua primeira
                </Link>
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {presentations.map((pres) => {
                const status = statusMap[pres.status] || { label: pres.status, color: 'bg-gray-50 text-gray-500' }
                return (
                  <Link
                    key={pres.id}
                    to={pres.status === 'completed' ? `/editor/${pres.id}` : '#'}
                    className="w-full bg-cream-50 hover:bg-cream-100 rounded-2xl p-4 flex items-center justify-between transition-all group text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                        <FileStack className="w-5 h-5 text-dark-700" />
                      </div>
                      <div>
                        <p className="font-semibold text-dark-900 text-sm">{pres.title}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${status.color}`}>
                            {status.label}
                          </span>
                          <span className="text-xs text-dark-700/40 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(pres.created_at).toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                      </div>
                    </div>
                    {pres.status === 'completed' && (
                      <ChevronRight className="w-5 h-5 text-dark-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </Link>
                )
              })}
            </div>
          )}
        </BentoCard>
      </div>
    </RootLayout>
  )
}
