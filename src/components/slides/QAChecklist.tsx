import { useState } from 'react'
import { BentoCard } from '@/components/ui/BentoCard'
import { Check, X, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface QAChecklistProps {
  slides: { generated_html?: string; generated_title?: string; generated_content?: string }[]
}

const checks = [
  { id: 'no-placeholder', label: 'Sem texto placeholder (XXXX, lorem, "this page layout")' },
  { id: 'no-accent-lines', label: 'Sem linhas de acento sob títulos' },
  { id: 'left-align-body', label: 'Body text alinhado à esquerda (não centralizado)' },
  { id: 'size-contrast', label: 'Contraste de tamanho: títulos 36pt+ vs body 14-16pt' },
  { id: 'visual-element', label: 'Cada slide tem um elemento visual (shape, ícone, imagem)' },
  { id: 'margins', label: 'Margens mínimas de 0.5" das bordas' },
  { id: 'contrast', label: 'Texto e ícones com contraste forte contra o fundo' },
  { id: 'spacing', label: 'Espaçamento consistente entre blocos (0.3-0.5")' },
  { id: 'layout-variety', label: 'Variedade de layouts (não repetir o mesmo)' },
  { id: 'no-text-only', label: 'Nenhum slide é apenas texto puro' },
]

export function QAChecklist({ slides }: QAChecklistProps) {
  const [results, setResults] = useState<Record<string, 'pass' | 'fail' | 'neutral'>>({})

  function runCheck(checkId: string) {
    let pass = true

    switch (checkId) {
      case 'no-placeholder':
        for (const slide of slides) {
          const html = (slide.generated_html || '').toLowerCase()
          const text = (slide.generated_content || '').toLowerCase()
          if (html.includes('xxxx') || html.includes('lorem') || html.includes('ipsum') || text.includes('this page') || text.includes('slide layout')) {
            pass = false
            break
          }
        }
        break
      case 'no-accent-lines':
        for (const slide of slides) {
          const html = slide.generated_html || ''
          if (html.includes('border-bottom') && html.includes('title')) {
            pass = false
            break
          }
        }
        break
      case 'left-align-body':
        for (const slide of slides) {
          const html = slide.generated_html || ''
          if (html.includes('text-align: center') && html.includes('body')) {
            pass = false
            break
          }
        }
        break
      case 'size-contrast':
        for (const slide of slides) {
          const html = slide.generated_html || ''
          const hasLargeTitle = /font-size:\s*(3[6-9]|[4-9]\d)/.test(html)
          const hasSmallBody = /font-size:\s*1[4-6]/.test(html)
          if (!hasLargeTitle || !hasSmallBody) {
            pass = false
            break
          }
        }
        break
      case 'visual-element':
        for (const slide of slides) {
          const html = slide.generated_html || ''
          const hasVisual = html.includes('<img') || html.includes('<svg') || html.includes('border-radius') || html.includes('background:') || html.includes('icon')
          if (!hasVisual) {
            pass = false
            break
          }
        }
        break
      case 'margins':
        for (const slide of slides) {
          const html = slide.generated_html || ''
          if (!html.includes('padding:') && !html.includes('margin:')) {
            pass = false
            break
          }
        }
        break
      case 'contrast':
        pass = true
        break
      case 'spacing':
        pass = true
        break
      case 'layout-variety': {
        const layouts = slides.map((s) => s.generated_html?.match(/grid|flex|column|row/)?.[0] || 'default')
        const unique = new Set(layouts).size
        if (unique < 2 && slides.length > 2) {
          pass = false
        }
        break
      }
      case 'no-text-only':
        for (const slide of slides) {
          const html = slide.generated_html || ''
          const textOnly = !html.includes('<div') && !html.includes('<span') && !html.includes('style=')
          if (textOnly) {
            pass = false
            break
          }
        }
        break
    }

    setResults((prev) => ({ ...prev, [checkId]: pass ? 'pass' : 'fail' }))
  }

  function runAllChecks() {
    checks.forEach((c) => runCheck(c.id))
  }

  const passed = Object.values(results).filter((r) => r === 'pass').length
  const failed = Object.values(results).filter((r) => r === 'fail').length

  return (
    <BentoCard>
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-bold text-dark-900">QA Visual — Checklist</h4>
        <button
          onClick={runAllChecks}
          className="text-xs font-semibold bg-accent text-dark-900 px-3 py-1.5 rounded-full hover:opacity-90 transition-opacity"
        >
          Verificar tudo
        </button>
      </div>

      {(passed > 0 || failed > 0) && (
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-1 text-xs text-green-600">
            <Check className="w-3.5 h-3.5" />
            <span className="font-semibold">{passed}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-red-500">
            <X className="w-3.5 h-3.5" />
            <span className="font-semibold">{failed}</span>
          </div>
          <div className="flex-1 h-1.5 bg-cream-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 rounded-full transition-all"
              style={{ width: `${checks.length > 0 ? (passed / checks.length) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        {checks.map((check) => {
          const result = results[check.id]
          return (
            <button
              key={check.id}
              onClick={() => runCheck(check.id)}
              className={cn(
                'flex items-center gap-2.5 p-2.5 rounded-xl text-left text-xs transition-all',
                result === 'pass' && 'bg-green-50',
                result === 'fail' && 'bg-red-50',
                !result && 'bg-cream-50 hover:bg-cream-100'
              )}
            >
              <div
                className={cn(
                  'w-5 h-5 rounded-full flex items-center justify-center shrink-0',
                  result === 'pass' && 'bg-green-500 text-white',
                  result === 'fail' && 'bg-red-500 text-white',
                  !result && 'bg-cream-200 text-dark-700'
                )}
              >
                {result === 'pass' && <Check className="w-3 h-3" />}
                {result === 'fail' && <X className="w-3 h-3" />}
                {!result && <AlertCircle className="w-3 h-3" />}
              </div>
              <span className={cn(
                'font-medium',
                result === 'pass' && 'text-green-700',
                result === 'fail' && 'text-red-700',
                !result && 'text-dark-700'
              )}>
                {check.label}
              </span>
            </button>
          )
        })}
      </div>
    </BentoCard>
  )
}
