'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Trash2, Loader2 } from 'lucide-react'

export function DeleteCategoryButton({ id }: { id: string }) {
  const [isDeleting, setIsDeleting] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this category? Products associated with this category might lose their category reference.')) return
    
    setIsDeleting(true)
    try {
      const { error } = await supabase.from('categories').delete().eq('id', id)
      if (error) throw error
      
      router.refresh()
    } catch (err: any) {
      alert(`Failed to delete category: ${err.message}`)
      setIsDeleting(false)
    }
  }

  return (
    <button 
      onClick={handleDelete}
      disabled={isDeleting}
      className="p-2 text-muted hover:text-alert bg-white sm:bg-transparent rounded-lg shadow-sm sm:shadow-none border border-[var(--line)] sm:border-0 disabled:opacity-50"
    >
      {isDeleting ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
    </button>
  )
}
