import { supabase } from '@/lib/supabase'
import type { SlideData } from '@/types'

export async function createSlides(slides: {
  presentation_id: string
  slide_index: number
  slide_type?: string
  original_title?: string
  original_content?: string
  original_notes?: string
  status?: string
}[]) {
  const { data, error } = await supabase.from('slides').insert(slides).select()
  if (error) throw error
  return data as SlideData[]
}

export async function getSlidesByPresentation(presentationId: string) {
  const { data, error } = await supabase
    .from('slides')
    .select('*')
    .eq('presentation_id', presentationId)
    .order('slide_index', { ascending: true })

  if (error) throw error
  return (data || []) as SlideData[]
}

export async function updateSlide(id: string, updates: Partial<SlideData>) {
  const { data, error } = await supabase
    .from('slides')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as SlideData
}
