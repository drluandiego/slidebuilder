import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { BentoCard } from '@/components/ui/BentoCard'
import { BentoButton } from '@/components/ui/BentoButton'
import { BentoInput } from '@/components/ui/BentoInput'
import { LoadingOverlay } from '@/components/ui/LoadingOverlay'
import { getBrandKits, createBrandKit, deleteBrandKit } from '@/services/brandKits.service'
import { COLOR_PALETTES } from '@/data/colorPalettes'
import type { BrandKit } from '@/types'
import { Plus, Trash2, Palette, Check, Sparkles } from 'lucide-react'
import { toast } from 'sonner'

export function BrandKitsPage() {
  const [kits, setKits] = useState<BrandKit[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [showPalettes, setShowPalettes] = useState(false)
  const [newKit, setNewKit] = useState<Partial<BrandKit>>({
    name: '',
    description: '',
    colors: { primary: '#2563EB', secondary: '#6366F1', accent: '#F59E0B', background: '#FFFFFF', text: '#1F2937' },
    fonts: { heading: 'Inter', body: 'Inter', mono: 'JetBrains Mono' },
    style: { tone: 'minimal', corners: 'rounded', shadows: true },
  })

  useEffect(() => {
    loadKits()
  }, [])

  async function loadKits() {
    try {
      const data = await getBrandKits()
      setKits(data)
    } catch (err) {
      toast.error('Erro ao carregar brand kits')
    } finally {
      setLoading(false)
    }
  }

  async function handleCreate() {
    if (!newKit.name) return
    try {
      await createBrandKit(newKit as Omit<BrandKit, 'id' | 'user_id' | 'created_at' | 'updated_at'>)
      toast.success('Brand Kit criado!')
      setShowForm(false)
      setShowPalettes(false)
      loadKits()
    } catch (err) {
      toast.error('Erro ao criar brand kit')
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteBrandKit(id)
      toast.success('Brand Kit removido')
      loadKits()
    } catch (err) {
      toast.error('Erro ao remover')
    }
  }

  function applyPalette(palette: typeof COLOR_PALETTES[0]) {
    setNewKit((prev) => ({
      ...prev,
      colors: {
        primary: palette.primary,
        secondary: palette.secondary,
        accent: palette.accent,
        background: palette.background,
        text: palette.text,
      },
    }))
    setShowPalettes(false)
    toast.success(`Paleta "${palette.name}" aplicada!`)
  }

  if (loading) return <LoadingOverlay />

  return (
    <RootLayout
      title="Brand Kits"
      actions={
        <BentoButton size="sm" onClick={() => setShowForm(true)}>
          <Plus className="w-4 h-4 mr-1.5" />
          Novo Kit
        </BentoButton>
      }
    >
      {showForm && (
        <BentoCard className="mb-6">
          <h3 className="text-lg font-bold text-dark-900 mb-4">Novo Brand Kit</h3>

          {/* Color Palette Presets */}
          <div className="mb-4">
            <button
              onClick={() => setShowPalettes(!showPalettes)}
              className="flex items-center gap-2 text-sm font-medium text-dark-700 hover:text-dark-900 transition-colors mb-2"
            >
              <Sparkles className="w-4 h-4" />
              {showPalettes ? 'Fechar presets' : 'Aplicar paleta de cores profissional'}
            </button>
            {showPalettes && (
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2 p-3 bg-cream-50 rounded-[1.5rem]">
                {COLOR_PALETTES.map((palette) => (
                  <button
                    key={palette.name}
                    onClick={() => applyPalette(palette)}
                    className="text-left p-3 rounded-xl bg-white hover:shadow-bento transition-all"
                  >
                    <div className="flex gap-1 mb-2">
                      <div className="w-5 h-5 rounded-full" style={{ background: palette.primary }} />
                      <div className="w-5 h-5 rounded-full" style={{ background: palette.secondary }} />
                      <div className="w-5 h-5 rounded-full" style={{ background: palette.accent }} />
                    </div>
                    <p className="text-xs font-semibold text-dark-900">{palette.name}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <BentoInput
              label="Nome"
              value={newKit.name}
              onChange={(e) => setNewKit((prev) => ({ ...prev, name: e.target.value }))}
            />
            <BentoInput
              label="Descrição"
              value={newKit.description || ''}
              onChange={(e) => setNewKit((prev) => ({ ...prev, description: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mb-4">
            {Object.entries(newKit.colors || {}).map(([key, value]) => (
              <div key={key} className="flex items-center gap-2 bg-cream-50 rounded-full px-3 py-2">
                <input
                  type="color"
                  value={value as string}
                  onChange={(e) =>
                    setNewKit((prev) => ({
                      ...prev,
                      colors: { ...prev.colors, [key]: e.target.value } as BrandKit['colors'],
                    }))
                  }
                  className="w-6 h-6 rounded-full border-none cursor-pointer"
                />
                <span className="text-xs capitalize text-dark-700">{key}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <BentoButton onClick={handleCreate}>
              <Check className="w-4 h-4 mr-1.5" />
              Salvar
            </BentoButton>
            <BentoButton variant="secondary" onClick={() => { setShowForm(false); setShowPalettes(false) }}>
              Cancelar
            </BentoButton>
          </div>
        </BentoCard>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {kits.map((kit) => (
          <BentoCard key={kit.id}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-accent-light rounded-xl flex items-center justify-center">
                <Palette className="w-5 h-5 text-dark-900" />
              </div>
              <button
                onClick={() => handleDelete(kit.id)}
                className="w-8 h-8 rounded-xl hover:bg-red-50 flex items-center justify-center text-dark-700 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <h4 className="font-bold text-dark-900 mb-1">{kit.name}</h4>
            {kit.description && (
              <p className="text-sm text-dark-700/60 mb-3">{kit.description}</p>
            )}
            <div className="flex gap-2 flex-wrap">
              {Object.entries(kit.colors).map(([key, value]) => (
                <div
                  key={key}
                  className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: value as string }}
                  title={key}
                />
              ))}
            </div>
          </BentoCard>
        ))}
      </div>

      {kits.length === 0 && !showForm && (
        <div className="text-center py-16">
          <Palette className="w-12 h-12 text-cream-200 mx-auto mb-3" />
          <p className="text-dark-700/50 mb-4">Nenhum Brand Kit ainda.</p>
          <BentoButton size="sm" onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4 mr-1.5" />
            Criar primeiro Brand Kit
          </BentoButton>
        </div>
      )}
    </RootLayout>
  )
}
