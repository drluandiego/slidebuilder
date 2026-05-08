export interface ExtractedSlide {
  slide_index: number
  slide_type: string
  title: string
  content: string
  notes: string
}

export async function extractPDF(file: File): Promise<ExtractedSlide[]> {
  const pdfjsLib = await import('pdfjs-dist')
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
  ).toString()

  const arrayBuffer = await file.arrayBuffer()
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
  const slides: ExtractedSlide[] = []

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    const textContent = await page.getTextContent()
    const textItems = textContent.items.map((item: any) => item.str)

    const allText = textItems.join(' ').trim()
    const lines = allText.split(/\n|\.\s+/).filter((l: string) => l.trim().length > 0)

    const title = lines[0] || `Slide ${i}`
    const content = lines.slice(1).join('\n') || allText

    let slideType = 'content'
    if (i === 1) slideType = 'cover'
    else if (content.length < 100) slideType = 'section'

    slides.push({
      slide_index: i - 1,
      slide_type: slideType,
      title,
      content,
      notes: '',
    })
  }

  return slides
}
