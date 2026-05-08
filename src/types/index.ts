export interface SlideData {
  slide_index: number
  slide_type: 'cover' | 'content' | 'chart' | 'quote' | 'section' | 'team' | 'timeline' | 'closing' | 'agenda' | 'statistics' | 'split-layout' | 'diagram'
  original_title?: string
  original_content?: string
  original_notes?: string
  generated_title?: string
  generated_content?: string
  generated_html?: string
  layout_type?: 'title-only' | 'title-content' | 'two-column' | 'image-right' | 'full-image' | 'quote'
}

export interface BrandKit {
  id: string
  user_id: string
  name: string
  description?: string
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
  logo?: {
    placement: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
    size: 'small' | 'medium' | 'large'
  }
  style: {
    tone: 'minimal' | 'bold' | 'executive' | 'friendly' | 'technical'
    corners: 'sharp' | 'rounded' | 'pill'
    shadows: boolean
  }
  design_style_id?: string
  is_default: boolean
  created_at: string
  updated_at: string
}

export interface DeckBrief {
  title: string
  audience: string
  goal: string
  duration: string
}

export interface DesignStyle {
  number: string
  title: string
  mood: string
  bestFor: string
  id: string
  background: string[]
  colors: { role: string; label: string; hex: string }[]
  fonts: string[]
  layout: string[]
  signature: string[]
  avoid: string[]
}

export interface Presentation {
  id: string
  user_id: string
  title: string
  description?: string
  original_filename: string
  original_file_path?: string
  original_file_size?: number
  original_file_type?: 'pptx' | 'pdf'
  status: 'uploaded' | 'extracting' | 'processing' | 'completed' | 'failed'
  brand_kit_id?: string
  design_style_id?: string
  deck_brief?: DeckBrief
  total_slides?: number
  html_slides?: SlideData[]
  generated_file_path?: string
  error_message?: string
  created_at: string
  updated_at: string
}
