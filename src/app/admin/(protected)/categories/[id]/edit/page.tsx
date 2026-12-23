'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter, useParams } from 'next/navigation'
import { ArrowLeft, Loader2 } from 'lucide-react'
import Link from 'next/link'

export default function EditCategoryPage() {
  const router = useRouter()
  const params = useParams()
  const categoryId = params?.id as string
  const supabase = createClient()
  
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    sort_order: '0'
  })

  useEffect(() => {
    async function fetchCategory() {
      try {
        const { data, error } = await supabase
          .from('categories')
          .select('*')
          .eq('id', categoryId)
          .single()

        if (error) throw error
        if (data) {
          setFormData({
            name: data.name || '',
            slug: data.slug || '',
            description: data.description || '',
            sort_order: data.sort_order?.toString() || '0'
          })
        }
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    
    if (categoryId) {
      fetchCategory()
    }
  }, [categoryId, supabase])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ 
      ...prev, 
      [name]: value,
      ...(name === 'name' ? { slug: value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') } : {})
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      const { error: updateError } = await supabase
        .from('categories')
        .update({
          name: formData.name,
          slug: formData.slug,
          description: formData.description,
          sort_order: parseInt(formData.sort_order),
        })
        .eq('id', categoryId)

      if (updateError) throw new Error(updateError.message)

      router.push('/admin/categories')
      router.refresh()
    } catch (err: any) {
      setError(err.message)
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="flex items-center justify-center p-12 text-pine"><Loader2 className="animate-spin" size={32} /></div>
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-6 flex items-center gap-4">
        <Link href="/admin/categories" className="text-muted hover:text-pine"><ArrowLeft size={20} /></Link>
        <h2 className="font-serif text-2xl m-0">Edit Category</h2>
      </div>

      {error && <div className="bg-[#ffeeee] text-alert p-4 rounded-lg mb-6">{error}</div>}

      <form onSubmit={handleSubmit} className="bg-white p-4 sm:p-8 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.02)] flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label className="font-bold text-sm text-pine">Category Name</label>
          <input required type="text" name="name" value={formData.name} onChange={handleChange} className="p-3 border border-line rounded-lg focus:outline-none focus:border-primary" />
        </div>
        
        <div className="flex flex-col gap-2">
          <label className="font-bold text-sm text-pine">URL Slug</label>
          <input required type="text" name="slug" value={formData.slug} onChange={handleChange} className="p-3 border border-line rounded-lg bg-cream focus:outline-none" />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-bold text-sm text-pine">Description</label>
          <textarea rows={3} name="description" value={formData.description} onChange={handleChange} className="p-3 border border-line rounded-lg focus:outline-none focus:border-primary" />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-bold text-sm text-pine">Sort Order (lower appears first)</label>
          <input required type="number" name="sort_order" value={formData.sort_order} onChange={handleChange} className="p-3 border border-line rounded-lg focus:outline-none focus:border-primary w-1/3" />
        </div>

        <div className="pt-4 border-t border-line flex justify-end">
          <button type="submit" disabled={saving} className="btn btn-primary px-8 py-3 flex items-center gap-2">
            {saving ? <><Loader2 size={18} className="animate-spin" /> Saving...</> : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
