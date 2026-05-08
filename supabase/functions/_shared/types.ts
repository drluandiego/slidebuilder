export interface SlideData {
  slide_index: number
  slide_type: string
  original_title?: string
  original_content?: string
  original_notes?: string
  generated_title?: string
  generated_content?: string
  generated_html?: string
  layout_type?: string
}

export interface BrandKit {
  name: string
  colors: {
    primary: string
    secondary: string
    accent: string
    background: string
    text: string
  }
  fonts: {
    heading: string
    body: string
    mono?: string
  }
  style: {
    tone: string
    corners: string
    shadows: boolean
  }
}

export interface DeckBrief {
  title: string
  audience: string
  goal: string
  duration: string
}

export interface DesignStyle {
  title: string
  mood: string
  background: string[]
  colors: { role: string; hex: string }[]
  fonts: string[]
  layout: string[]
  signature: string[]
  avoid: string[]
}
