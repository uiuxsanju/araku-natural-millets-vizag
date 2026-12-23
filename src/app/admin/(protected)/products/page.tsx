import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { deleteProduct } from './actions'

export default async function AdminProductsPage() {
  const supabase = await createClient()
  
  const { data: products } = await supabase
    .from('products')
    .select(`
      *,
      categories (name),
      product_images (url)
    `)
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-serif text-2xl m-0">Products</h2>
        <Link href="/admin/products/new" className="btn btn-primary px-4 py-2 flex items-center gap-2">
          <Plus size={18} /> Add Product
        </Link>
      </div>
      
      <div className="bg-transparent sm:bg-white sm:rounded-xl sm:shadow-[0_4px_12px_rgba(0,0,0,0.02)] sm:overflow-hidden">
        <div className="w-full">
          <table className="w-full text-left border-collapse block sm:table">
            <thead className="hidden sm:table-header-group">
              <tr className="bg-[var(--cream)] text-[var(--muted)] text-sm uppercase tracking-wider">
                <th className="p-4 font-bold">Product</th>
                <th className="p-4 font-bold">Category</th>
                <th className="p-4 font-bold">Price</th>
                <th className="p-4 font-bold">Stock</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="block sm:table-row-group">
            {products && products.length > 0 ? products.map(p => {
              // Safely extract the primary image
              const images = Array.isArray(p.product_images) ? p.product_images : [];
              const primaryImage = images[0]?.url || null;
              
              // Safely extract category name
              const categoryName = Array.isArray(p.categories) ? p.categories[0]?.name : p.categories?.name;

              // Safe numeric fallback
              const stock = p.stock_quantity ?? 0;

              return (
              <tr key={p.id} className="flex flex-col sm:table-row mb-4 sm:mb-0 bg-white sm:bg-transparent border border-[var(--line)] sm:border-0 sm:border-b sm:border-[var(--line)] rounded-xl sm:rounded-none overflow-hidden shadow-sm sm:shadow-none hover:bg-[var(--cream)]/50">
                <td className="p-4 flex flex-row items-center gap-3 border-b border-[var(--line)] sm:border-0">
                  <div className="w-12 h-12 sm:w-12 sm:h-12 rounded-lg bg-[var(--line)] overflow-hidden flex-shrink-0">
                    {primaryImage ? (
                      <img src={primaryImage} alt={p.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-muted">No IMG</div>
                    )}
                  </div>
                  <span className="font-bold text-pine text-base">{p.name}</span>
                </td>
                
                <td className="p-3 sm:p-4 flex justify-between items-center sm:table-cell">
                  <span className="sm:hidden font-bold text-muted text-xs uppercase tracking-wider">Category</span>
                  <span className="text-sm sm:text-base">{categoryName || 'Uncategorized'}</span>
                </td>
                
                <td className="p-3 sm:p-4 flex justify-between items-center sm:table-cell bg-[var(--cream)]/30 sm:bg-transparent">
                  <span className="sm:hidden font-bold text-muted text-xs uppercase tracking-wider">Price</span>
                  <span className="text-sm sm:text-base font-bold sm:font-normal">{p.base_price ? `₹${p.base_price}` : 'N/A'}</span>
                </td>
                
                <td className="p-3 sm:p-4 flex justify-between items-center sm:table-cell">
                  <span className="sm:hidden font-bold text-muted text-xs uppercase tracking-wider">Stock</span>
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    stock <= 0 ? 'bg-[#ffeeee] text-alert' :
                    stock < 10 ? 'bg-[#fff3cd] text-[#856404]' : 'bg-[#e6f4ea] text-green-700'
                  }`}>
                    {stock}
                  </span>
                </td>
                
                <td className="p-4 flex justify-end gap-2 sm:table-cell sm:text-right border-t border-[var(--line)] sm:border-0 bg-[var(--cream)]/30 sm:bg-transparent">
                  <div className="flex gap-2 justify-end">
                    <Link href={`/admin/products/${p.id}/edit`} className="p-2 text-muted hover:text-pine bg-white sm:bg-transparent rounded-lg shadow-sm sm:shadow-none border border-[var(--line)] sm:border-0">
                      <Edit size={18} />
                    </Link>
                    <form action={deleteProduct}>
                      <input type="hidden" name="id" value={p.id} />
                      <button type="submit" className="p-2 text-muted hover:text-alert cursor-pointer bg-white sm:bg-transparent rounded-lg shadow-sm sm:shadow-none border border-[var(--line)] sm:border-0"><Trash2 size={18} /></button>
                    </form>
                  </div>
                </td>
              </tr>
            )}) : (
              <tr>
                <td colSpan={5} className="p-8 text-center text-muted">No products found. Add your first one!</td>
              </tr>
            )}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  )
}
