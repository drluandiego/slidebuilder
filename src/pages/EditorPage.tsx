import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { BentoCard } from '@/components/ui/BentoCard'
import { BentoButton } from '@/components/ui/BentoButton'
import { LoadingOverlay } from '@/components/ui/LoadingOverlay'
import { QAChecklist } from '@/components/slides/QAChecklist'
import { getPresentation } from '@/services/presentations.service'
import { getSlidesByPresentation, updateSlide } from '@/services/slides.service'
import { generatePPTX } from '@/utils/pptxGenerator'
import { generatePDF } from '@/utils/pdfExporter'
import type { Presentation, SlideData } from '@/types'
import { Download, FileType, ChevronLeft, ChevronRight, Save } from 'lucide-react'
import { toast } from 'sonner'

export function EditorPage() {
  const { id } = useParams<{ id: string }>()
  const [presentation, setPresentation] = useState<Presentation | null>(null)
  const [slides, setSlides] = useState<SlideData[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [exporting, setExporting] = useState<string | null>(null)

  useEffect(() => {
    if (id) loadData()
  }, [id])

  async function loadData() {
    try {
      const [pres, slideList] = await Promise.all([
        getPresentation(id!),
        getSlidesByPresentation(id!),
      ])
      setPresentation(pres)
      setSlides(slideList)
    } catch (err) {
      toast.error('Erro ao carregar apresentação')
    } finally {
      setLoading(false)
    }
  }

  async function handleSaveSlide() {
    const slide = slides[activeIndex]
    if (!slide?.id) return
    setSaving(true)
    try {
      await updateSlide(slide.id, {
        generated_title: slide.generated_title,
        generated_content: slide.generated_content,
        generated_html: slide.generated_html,
      })
      toast.success('Slide salvo!')
    } catch (err) {
      toast.error('Erro ao salvar')
    } finally {
      setSaving(false)
    }
  }

  async function handleExportPPTX() {
    if (!slides.length) return
    setExporting('pptx')
    try {
      generatePPTX(slides, presentation?.title || 'apresentacao')
      toast.success('PPTX gerado!')
    } catch (err) {
      toast.error('Erro ao gerar PPTX')
    } finally {
      setExporting(null)
    }
  }

  async function handleExportPDF() {
    if (!slides.length) return
    setExporting('pdf')
    try {
      await generatePDF(slides, presentation?.title || 'apresentacao')
      toast.success('PDF gerado!')
    } catch (err) {
      toast.error('Erro ao gerar PDF')
    } finally {
      setExporting(null)
    }
  }

  const activeSlide = slides[activeIndex]

  if (loading) return <LoadingOverlay />

  return (
    <RootLayout
      title={presentation?.title || 'Editor'}
      actions={
        <>
          <BentoButton
            variant="secondary"
            size="sm"
            onClick={handleExportPDF}
            disabled={!!exporting}
          >
            <FileType className="w-4 h-4 mr-1.5" />
            {exporting === 'pdf' ? 'Gerando...' : 'PDF'}
          </BentoButton>
          <BentoButton
            size="sm"
            onClick={handleExportPPTX}
            disabled={!!exporting}
          >
            <Download className="w-4 h-4 mr-1.5" />
            {exporting === 'pptx' ? 'Gerando...' : 'PPTX'}
          </BentoButton>
        </>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_280px] gap-6">
        {/* Slide list */}
        <BentoCard className="h-fit max-h-[calc(100vh-180px)] overflow-y-auto">
          <h4 className="text-sm font-bold text-dark-900 mb-3">Slides</h4>
          <div className="flex flex-col gap-2">
            {slides.map((slide, idx) => (
              <button
                key={slide.id || idx}
                onClick={() => setActiveIndex(idx)}
                className={`
                  text-left p-3 rounded-2xl transition-all duration-200
                  ${idx === activeIndex
                    ? 'bg-accent-light ring-2 ring-accent/30'
                    : 'bg-cream-50 hover:bg-cream-100'
                  }
                `}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-dark-700/50 w-6">{idx + 1}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-dark-900 truncate">
                      {slide.generated_title || slide.original_title || `Slide ${idx + 1}`}
                    </p>
                    <p className="text-xs text-dark-700/50 capitalize">{slide.slide_type}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </BentoCard>

        {/* Editor */}
        <div className="flex flex-col gap-4">
          {/* Navigation */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BentoButton
                variant="secondary"
                size="sm"
                onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                disabled={activeIndex === 0}
              >
                <ChevronLeft className="w-4 h-4" />
              </BentoButton>
              <span className="text-sm font-medium text-dark-700">
                {activeIndex + 1} / {slides.length}
              </span>
              <BentoButton
                variant="secondary"
                size="sm"
                onClick={() => setActiveIndex((i) => Math.min(slides.length - 1, i + 1))}
                disabled={activeIndex === slides.length - 1}
              >
                <ChevronRight className="w-4 h-4" />
              </BentoButton>
            </div>
            <BentoButton size="sm" onClick={handleSaveSlide} disabled={saving}>
              <Save className="w-4 h-4 mr-1.5" />
              {saving ? 'Salvando...' : 'Salvar slide'}
            </BentoButton>
          </div>

          {/* Preview */}
          <BentoCard className="p-4">
            {activeSlide?.generated_html ? (
              <div className="w-full aspect-video rounded-[1rem] overflow-hidden bg-dark-900">
                <iframe
                  srcDoc={activeSlide.generated_html}
                  className="w-full h-full border-0"
                  title={`Slide ${activeIndex + 1}`}
                />
              </div>
            ) : (
              <div className="w-full aspect-video rounded-[1rem] bg-cream-100 flex items-center justify-center">
                <p className="text-dark-700/40 text-sm">HTML do slide será gerado aqui</p>
              </div>
            )}
          </BentoCard>

          {/* Edit fields */}
          <BentoCard>
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs font-semibold text-dark-700 uppercase tracking-wide mb-1 block">
                  Título
                </label>
                <input
                  type="text"
                  value={activeSlide?.generated_title || ''}
                  onChange={(e) =>
                    setSlides((prev) =>
                      prev.map((s, i) =>
                        i === activeIndex ? { ...s, generated_title: e.target.value } : s
                      )
                    )
                  }
                  className="w-full bg-cream-50 hover:bg-cream-100 focus:bg-white rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 text-dark-900 transition-all border-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-dark-700 uppercase tracking-wide mb-1 block">
                  Conteúdo
                </label>
                <textarea
                  value={activeSlide?.generated_content || ''}
                  onChange={(e) =>
                    setSlides((prev) =>
                      prev.map((s, i) =>
                        i === activeIndex ? { ...s, generated_content: e.target.value } : s
                      )
                    )
                  }
                  rows={4}
                  className="w-full bg-cream-50 hover:bg-cream-100 focus:bg-white rounded-[1rem] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 text-dark-900 transition-all border-none resize-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-dark-700 uppercase tracking-wide mb-1 block">
                  HTML (avançado)
                </label>
                <textarea
                  value={activeSlide?.generated_html || ''}
                  onChange={(e) =>
                    setSlides((prev) =>
                      prev.map((s, i) =>
                        i === activeIndex ? { ...s, generated_html: e.target.value } : s
                      )
                    )
                  }
                  rows={6}
                  className="w-full bg-dark-900 text-green-400 font-mono rounded-[1rem] px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all border-none resize-none"
                />
              </div>
            </div>
          </BentoCard>
        </div>

        {/* QA Checklist */}
        <div className="hidden lg:block">
          <QAChecklist slides={slides} />
        </div>
      </div>
    </RootLayout>
  )
}
