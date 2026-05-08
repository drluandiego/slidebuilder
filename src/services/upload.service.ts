import { supabase } from '@/lib/supabase'

export async function uploadPresentation(file: File) {
  const user = (await supabase.auth.getUser()).data.user
  if (!user) throw new Error('Not authenticated')

  const filePath = `${user.id}/${Date.now()}_${file.name}`
  const { data, error } = await supabase.storage
    .from('presentations')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    })

  if (error) throw error
  return data.path
}

export async function getPublicUrl(bucket: string, path: string) {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return data.publicUrl
}
