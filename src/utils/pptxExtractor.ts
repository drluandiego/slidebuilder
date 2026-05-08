import JSZip from 'jszip'

export interface ExtractedSlide {
  slide_index: number
  slide_type: string
  title: string
  content: string
  notes: string
}

export async function extractPPTX(file: File): Promise<ExtractedSlide[]> {
  const zip = await JSZip.loadAsync(file)
  const slides: ExtractedSlide[] = []

  // Get slide files sorted by index
  const slideFiles = Object.keys(zip.files)
    .filter((name) => name.match(/^ppt\/slides\/slide\d+\.xml$/))
    .sort((a, b) => {
      const numA = parseInt(a.match(/slide(\d+)\.xml/)?.[1] || '0')
      const numB = parseInt(b.match(/slide(\d+)\.xml/)?.[1] || '0')
      return numA - numB
    })

  for (let i = 0; i < slideFiles.length; i++) {
    const slideXml = await zip.files[slideFiles[i]].async('text')
    const parser = new DOMParser()
    const doc = parser.parseFromString(slideXml, 'application/xml')

    // Extract all text nodes
    const textNodes = doc.querySelectorAll('a\\:t, t')
    const allTexts: string[] = []
    textNodes.forEach((node) => {
      const text = node.textContent?.trim()
      if (text) allTexts.push(text)
    })

    // First text is usually the title
    const title = allTexts[0] || ''
    const content = allTexts.slice(1).join('\n')

    // Try to get notes
    const notesPath = slideFiles[i].replace('slides/', 'notesSlides/').replace('.xml', '.xml')
    let notes = ''
    if (zip.files[notesPath]) {
      const notesXml = await zip.files[notesPath].async('text')
      const notesDoc = parser.parseFromString(notesXml, 'application/xml')
      const notesTexts = notesDoc.querySelectorAll('a\\:t, t')
      notes = Array.from(notesTexts)
        .map((n) => n.textContent?.trim())
        .filter(Boolean)
        .join('\n')
    }

    // Detect slide type
    let slideType = 'content'
    if (i === 0) slideType = 'cover'
    else if (content.length < 50 && title.length > 0) slideType = 'section'
    else if (title.toLowerCase().includes('agenda') || title.toLowerCase().includes('outline')) slideType = 'agenda'
    else if (title.toLowerCase().includes('team') || title.toLowerCase().includes('who we are')) slideType = 'team'
    else if (title.toLowerCase().includes('thank') || title.toLowerCase().includes('closing')) slideType = 'closing'

    slides.push({
      slide_index: i,
      slide_type: slideType,
      title,
      content,
      notes,
    })
  }

  return slides
}
