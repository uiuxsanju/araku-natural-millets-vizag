import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Plus, Edit } from 'lucide-react'
import { DeleteCategoryButton } from '@/components/admin/DeleteCategoryButton'

export default async function AdminCategoriesPage() {
  const supabase = await createClient()
  
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true })

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-serif text-2xl m-0">Categories</h2>
        <Link href="/admin/categories/new" className="btn btn-primary px-4 py-2 flex items-center gap-2">
          <Plus size={18} /> Add Category
        </Link>
      </div>
      
      <div className="bg-transparent sm:bg-white sm:rounded-xl sm:shadow-[0_4px_12px_rgba(0,0,0,0.02)] sm:overflow-hidden">
        <div className="w-full">
          <table className="w-full text-left border-collapse block sm:table">
            <thead className="hidden sm:table-header-group">
              <tr className="bg-[var(--cream)] text-[var(--muted)] text-sm uppercase tracking-wider">
                <th className="p-4 font-bold">Category Name</th>
                <th className="p-4 font-bold">Slug</th>
                <th className="p-4 font-bold">Sort Order</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="block sm:table-row-group">
            {categories && categories.length > 0 ? categories.map(c => (
              <tr key={c.id} className="flex flex-col sm:table-row mb-4 sm:mb-0 bg-white sm:bg-transparent border border-[var(--line)] sm:border-0 sm:border-b sm:border-[var(--line)] rounded-xl sm:rounded-none overflow-hidden shadow-sm sm:shadow-none hover:bg-[var(--cream)]/50">
                <td className="p-4 font-bold text-pine text-lg sm:text-base border-b border-[var(--line)] sm:border-0">{c.name}</td>
                
                <td className="p-3 sm:p-4 flex justify-between items-center sm:table-cell bg-[var(--cream)]/30 sm:bg-transparent">
                  <span className="sm:hidden font-bold text-muted text-xs uppercase tracking-wider">Slug</span>
                  <span className="text-muted text-sm sm:text-base">{c.slug}</span>
                </td>
                
                <td className="p-3 sm:p-4 flex justify-between items-center sm:table-cell">
                  <span className="sm:hidden font-bold text-muted text-xs uppercase tracking-wider">Sort Order</span>
                  <span>{c.sort_order}</span>
                </td>
                
                <td className="p-4 flex justify-end gap-2 sm:table-cell sm:text-right border-t border-[var(--line)] sm:border-0 bg-[var(--cream)]/30 sm:bg-transparent">
                  <div className="flex gap-2 justify-end">
                    <Link href={`/admin/categories/${c.id}/edit`} className="p-2 text-muted hover:text-pine bg-white sm:bg-transparent rounded-lg shadow-sm sm:shadow-none border border-[var(--line)] sm:border-0"><Edit size={18} /></Link>
                    <DeleteCategoryButton id={c.id} />
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={4} className="p-8 text-center text-muted">No categories found. Add your first one!</td>
              </tr>
            )}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  )
}
