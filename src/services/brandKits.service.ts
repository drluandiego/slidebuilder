import { supabase } from '@/lib/supabase'
import type { BrandKit } from '@/types'

export async function createBrandKit(data: Omit<BrandKit, 'id' | 'user_id' | 'created_at' | 'updated_at'>) {
  const { data: kit, error } = await supabase
    .from('brand_kits')
    .insert({ ...data, user_id: (await supabase.auth.getUser()).data.user!.id })
    .select()
    .single()

  if (error) throw error
  return kit as BrandKit
}

export async function getBrandKits() {
  const { data, error } = await supabase
    .from('brand_kits')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return (data || []) as BrandKit[]
}

export async function updateBrandKit(id: string, updates: Partial<BrandKit>) {
  const { data, error } = await supabase
    .from('brand_kits')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as BrandKit
}

export async function deleteBrandKit(id: string) {
  const { error } = await supabase.from('brand_kits').delete().eq('id', id)
  if (error) throw error
}
