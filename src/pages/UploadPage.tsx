import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { BentoCard } from '@/components/ui/BentoCard'
import { BentoButton } from '@/components/ui/BentoButton'
import { BentoInput } from '@/components/ui/BentoInput'
import { LoadingOverlay } from '@/components/ui/LoadingOverlay'
import { uploadPresentation } from '@/services/upload.service'
import { createPresentation } from '@/services/presentations.service'
import { createSlides } from '@/services/slides.service'
import { restyleSlides } from '@/services/edgeFunctions.service'
import { extractPPTX } from '@/utils/pptxExtractor'
import { extractPDF } from '@/utils/pdfExtractor'
import { ALL_DESIGN_STYLES } from '@/data/designStyles'
import type { BrandKit, DeckBrief, DesignStyle } from '@/types'
import { Upload, FileType, Palette, FileText, Sparkles, ChevronRight, ChevronLeft, Check } from 'lucide-react'
import { toast } from 'sonner'

const STEPS = ['Arquivo', 'Brand Kit', 'Estilo', 'Briefing', 'Processamento']

export function UploadPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [extractedSlides, setExtractedSlides] = useState<{ slide_index: number; slide_type: string; title: string; content: string; notes: string }[]>([])
  const [brandKit, setBrandKit] = useState<Partial<BrandKit>>({
    name: '',
    colors: { primary: '#2563EB', secondary: '#6366F1', accent: '#F59E0B', background: '#FFFFFF', text: '#1F2937' },
    fonts: { heading: 'Inter', body: 'Inter', mono: 'JetBrains Mono' },
    style: { tone: 'minimal', corners: 'rounded', shadows: true },
  })
  const [selectedStyle, setSelectedStyle] = useState<DesignStyle | null>(null)
  const [deckBrief, setDeckBrief] = useState<DeckBrief>({ title: '', audience: '', goal: '', duration: '' })
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (!selected) return

    const ext = selected.name.split('.').pop()?.toLowerCase()
    if (ext !== 'pptx' && ext !== 'pdf') {
      toast.error('Apenas arquivos .pptx ou .pdf são suportados')
      return
    }

    setFile(selected)
    setLoading(true)

    try {
      const slides = ext === 'pptx'
        ? await extractPPTX(selected)
        : await extractPDF(selected)
      setExtractedSlides(slides)
      setDeckBrief((prev) => ({ ...prev, title: selected.name.replace(/\.[^/.]+$/, '') }))
      toast.success(`${slides.length} slides extraídos com sucesso!`)
    } catch (err) {
      toast.error('Erro ao extrair conteúdo do arquivo')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleProcess = async () => {
    if (!file || !selectedStyle) return
    setLoading(true)

    try {
      const filePath = await uploadPresentation(file)
      const presentation = await createPresentation({
        title: deckBrief.title || file.name,
        original_filename: file.name,
        original_file_path: filePath,
        original_file_size: file.size,
        original_file_type: file.name.endsWith('.pptx') ? 'pptx' : 'pdf',
        design_style_id: selectedStyle.id,
        deck_brief: deckBrief as Record<string, unknown>,
        total_slides: extractedSlides.length,
      })

      await createSlides(
        extractedSlides.map((s) => ({
          presentation_id: presentation.id,
          slide_index: s.slide_index,
          slide_type: s.slide_type,
          original_title: s.title,
          original_content: s.content,
          original_notes: s.notes,
          status: 'pending',
        }))
      )

      const fullBrandKit: BrandKit = {
        id: '',
        user_id: '',
        name: brandKit.name || 'Default',
        colors: brandKit.colors as BrandKit['colors'],
        fonts: brandKit.fonts as BrandKit['fonts'],
        style: brandKit.style as BrandKit['style'],
        is_default: false,
        created_at: '',
        updated_at: '',
      }

      await restyleSlides(
        presentation.id,
        extractedSlides.map((s) => ({
          slide_index: s.slide_index,
          slide_type: s.slide_type,
          original_title: s.title,
          original_content: s.content,
          original_notes: s.notes,
        })),
        fullBrandKit,
        selectedStyle,
        deckBrief
      )

      toast.success('Apresentação reestilizada com sucesso!')
      navigate(`/editor/${presentation.id}`)
    } catch (err) {
      toast.error('Erro ao processar apresentação')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const canProceed = () => {
    switch (step) {
      case 0: return !!file && extractedSlides.length > 0
      case 1: return !!brandKit.name
      case 2: return !!selectedStyle
      case 3: return !!deckBrief.title && !!deckBrief.audience
      default: return true
    }
  }

  return (
    <RootLayout title="Nova Apresentação">
      {loading && <LoadingOverlay message="Processando..." />}

      {/* Steps indicator */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2 shrink-0">
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all
              ${i === step ? 'bg-accent text-dark-900' : i < step ? 'bg-dark-900 text-white' : 'bg-cream-200 text-dark-700'}
            `}>
              {i < step ? <Check className="w-4 h-4" /> : i + 1}
            </div>
            <span className={`text-sm font-medium ${i === step ? 'text-dark-900' : 'text-dark-700/50'}`}>{s}</span>
            {i < STEPS.length - 1 && <ChevronRight className="w-4 h-4 text-cream-200" />}
          </div>
        ))}
      </div>

      {/* Step content */}
      <BentoCard large>
        {step === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-20 h-20 bg-accent-light rounded-[1.5rem] flex items-center justify-center mb-5">
              <Upload className="w-10 h-10 text-dark-900" />
            </div>
            <h3 className="text-xl font-bold text-dark-900 mb-2">Faça upload do seu arquivo</h3>
            <p className="text-dark-700/60 max-w-sm mb-6">
              Arraste um arquivo .pptx ou .pdf, ou clique para selecionar.
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pptx,.pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            <BentoButton onClick={() => fileInputRef.current?.click()}>
              <FileType className="w-4 h-4 mr-2" />
              Selecionar arquivo
            </BentoButton>
            {file && (
              <div className="mt-6 bg-cream-50 rounded-2xl px-5 py-3 flex items-center gap-3">
                <FileType className="w-5 h-5 text-dark-700" />
                <div className="text-left">
                  <p className="text-sm font-medium text-dark-900">{file.name}</p>
                  <p className="text-xs text-dark-700/50">{extractedSlides.length} slides detectados</p>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 1 && (
          <div className="max-w-lg mx-auto py-6">
            <div className="flex items-center gap-3 mb-6">
              <Palette className="w-6 h-6 text-dark-900" />
              <h3 className="text-xl font-bold text-dark-900">Configure seu Brand Kit</h3>
            </div>
            <div className="flex flex-col gap-4">
              <BentoInput
                label="Nome do Brand Kit"
                placeholder="Ex: Meu Template Corporativo"
                value={brandKit.name}
                onChange={(e) => setBrandKit((prev) => ({ ...prev, name: e.target.value }))}
              />
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(brandKit.colors || {}).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-2 bg-cream-50 rounded-full px-4 py-2">
                    <input
                      type="color"
                      value={value as string}
                      onChange={(e) =>
                        setBrandKit((prev) => ({
                          ...prev,
                          colors: { ...prev.colors, [key]: e.target.value } as BrandKit['colors'],
                        }))
                      }
                      className="w-8 h-8 rounded-full border-none cursor-pointer"
                    />
                    <span className="text-sm capitalize text-dark-700">{key}</span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <BentoInput
                  label="Fonte Títulos"
                  value={brandKit.fonts?.heading}
                  onChange={(e) => setBrandKit((prev) => ({ ...prev, fonts: { ...prev.fonts, heading: e.target.value } as BrandKit['fonts'] }))}
                />
                <BentoInput
                  label="Fonte Corpo"
                  value={brandKit.fonts?.body}
                  onChange={(e) => setBrandKit((prev) => ({ ...prev, fonts: { ...prev.fonts, body: e.target.value } as BrandKit['fonts'] }))}
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="py-6">
            <h3 className="text-xl font-bold text-dark-900 mb-6">Escolha um Design Style</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-[480px] overflow-y-auto pr-2">
              {ALL_DESIGN_STYLES.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style)}
                  className={`
                    text-left p-4 rounded-[1.5rem] transition-all duration-200 border-2
                    ${selectedStyle?.id === style.id
                      ? 'border-accent bg-accent-light'
                      : 'border-transparent bg-cream-50 hover:bg-cream-100'
                    }
                  `}
                >
                  <p className="text-xs text-dark-700/50 font-mono mb-1">{style.number}</p>
                  <p className="font-bold text-dark-900 text-sm">{style.title}</p>
                  <p className="text-xs text-dark-700/60 mt-1">{style.mood}</p>
                  <p className="text-xs text-accent font-medium mt-1">{style.bestFor}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="max-w-lg mx-auto py-6">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-6 h-6 text-dark-900" />
              <h3 className="text-xl font-bold text-dark-900">Deck Brief</h3>
            </div>
            <div className="flex flex-col gap-4">
              <BentoInput
                label="Título da apresentação"
                value={deckBrief.title}
                onChange={(e) => setDeckBrief((prev) => ({ ...prev, title: e.target.value }))}
              />
              <BentoInput
                label="Público-alvo"
                placeholder="Ex: Investidores, clientes, equipe interna..."
                value={deckBrief.audience}
                onChange={(e) => setDeckBrief((prev) => ({ ...prev, audience: e.target.value }))}
              />
              <BentoInput
                label="Objetivo"
                placeholder="Ex: Pitch de investimento, lançamento de produto..."
                value={deckBrief.goal}
                onChange={(e) => setDeckBrief((prev) => ({ ...prev, goal: e.target.value }))}
              />
              <BentoInput
                label="Duração estimada"
                placeholder="Ex: 10 minutos"
                value={deckBrief.duration}
                onChange={(e) => setDeckBrief((prev) => ({ ...prev, duration: e.target.value }))}
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-20 h-20 bg-accent-light rounded-[1.5rem] flex items-center justify-center mb-5">
              <Sparkles className="w-10 h-10 text-dark-900" />
            </div>
            <h3 className="text-xl font-bold text-dark-900 mb-2">Pronto para reestilizar!</h3>
            <p className="text-dark-700/60 max-w-sm mb-6">
              {extractedSlides.length} slides serão processados com o estilo <strong>{selectedStyle?.title}</strong>.
            </p>
            <BentoButton onClick={handleProcess}>
              <Sparkles className="w-4 h-4 mr-2" />
              Reestilizar com IA
            </BentoButton>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-cream-200">
          <BentoButton
            variant="secondary"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Voltar
          </BentoButton>
          {step < 4 && (
            <BentoButton onClick={() => setStep((s) => s + 1)} disabled={!canProceed()}>
              Avançar
              <ChevronRight className="w-4 h-4 ml-1" />
            </BentoButton>
          )}
        </div>
      </BentoCard>
    </RootLayout>
  )
}
