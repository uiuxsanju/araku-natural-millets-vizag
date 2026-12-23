'use server'

import { createClient } from '@/lib/supabase/server'

export async function uploadImage(formData: FormData) {
  const file = formData.get('file') as File
  if (!file) throw new Error('No file provided')

  const supabase = await createClient()

  const fileExt = file.name.split('.').pop()
  const uniqueName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
  
  // Upload to Supabase Storage instead of local filesystem
  const { data, error } = await supabase.storage
    .from('products')
    .upload(uniqueName, file, {
      cacheControl: '3600',
      upsert: false
    })

  if (error) {
    throw new Error(error.message)
  }

  // Get the public URL for the uploaded image
  const { data: publicUrlData } = supabase.storage
    .from('products')
    .getPublicUrl(data.path)

  return publicUrlData.publicUrl
}
