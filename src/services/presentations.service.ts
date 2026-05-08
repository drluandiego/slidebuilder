import { supabase } from '@/lib/supabase'
import type { Presentation } from '@/types'

export async function createPresentation(data: {
  title: string
  original_filename: string
  original_file_path?: string
  original_file_size?: number
  original_file_type?: 'pptx' | 'pdf'
  brand_kit_id?: string
  design_style_id?: string
  deck_brief?: Record<string, unknown>
  total_slides?: number
}) {
  const { data: pres, error } = await supabase
    .from('presentations')
    .insert({ ...data, user_id: (await supabase.auth.getUser()).data.user!.id })
    .select()
    .single()

  if (error) throw error
  return pres as Presentation
}

export async function getPresentations() {
  const { data, error } = await supabase
    .from('presentations')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return (data || []) as Presentation[]
}

export async function getPresentation(id: string) {
  const { data, error } = await supabase
    .from('presentations')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data as Presentation
}

export async function updatePresentation(id: string, updates: Partial<Presentation>) {
  const { data, error } = await supabase
    .from('presentations')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as Presentation
}

export async function deletePresentation(id: string) {
  const { error } = await supabase.from('presentations').delete().eq('id', id)
  if (error) throw error
}
