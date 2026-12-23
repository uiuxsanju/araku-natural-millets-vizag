import { createClient } from '@/lib/supabase/server'
import { Package, FolderOpen, AlertCircle } from 'lucide-react'

export default async function AdminDashboard() {
  const supabase = await createClient()
  
  const [
    { count: productCount },
    { count: categoryCount },
    { count: lowStockCount },
    { count: outOfStockCount }
  ] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('categories').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }).lt('stock_quantity', 10).gt('stock_quantity', 0),
    supabase.from('products').select('*', { count: 'exact', head: true }).lte('stock_quantity', 0)
  ])

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-3 mb-2 text-pine">
            <Package size={20} />
            <h3 className="font-bold">Total Products</h3>
          </div>
          <div className="text-3xl font-serif">{productCount || 0}</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-3 mb-2 text-pine">
            <FolderOpen size={20} />
            <h3 className="font-bold">Categories</h3>
          </div>
          <div className="text-3xl font-serif">{categoryCount || 0}</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-3 mb-2 text-[#b4623a]">
            <AlertCircle size={20} />
            <h3 className="font-bold">Low Stock</h3>
          </div>
          <div className="text-3xl font-serif text-[#b4623a]">{lowStockCount || 0}</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-3 mb-2 text-alert">
            <AlertCircle size={20} />
            <h3 className="font-bold">Out of Stock</h3>
          </div>
          <div className="text-3xl font-serif text-alert">{outOfStockCount || 0}</div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
        <h2 className="font-serif text-2xl mb-4">Quick Actions</h2>
        <div className="flex gap-4">
          <a href="/admin/products/new" className="btn btn-primary px-6 py-2">Add New Product</a>
          <a href="/admin/categories/new" className="btn btn-outline px-6 py-2">Add Category</a>
        </div>
      </div>
    </div>
  )
}
