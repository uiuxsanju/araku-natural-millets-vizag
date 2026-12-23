import { createClient } from '@/lib/supabase/server'
import { ProductCard } from '@/components/shop/ProductCard'

// Define the type of products returned from our Supabase join
type ProductWithRelations = any

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const supabase = await createClient()
  
  // Resolve searchParams promise in Next.js 15
  const resolvedParams = await searchParams
  const categorySlug = typeof resolvedParams?.cat === 'string' ? resolvedParams.cat : null
  const searchQuery = typeof resolvedParams?.q === 'string' ? resolvedParams.q : null
  
  // 1. Prepare Category query
  const categoriesQuery = supabase.from('categories').select('*').order('sort_order', { ascending: true })
    
  // 2. Prepare Product query
  let productsQuery = supabase
    .from('products')
    .select(`
      *,
      categories!inner(id, name, slug),
      product_images(url, is_primary),
      product_variants(*)
    `)
    .eq('is_active', true)
    
  if (categorySlug) {
    productsQuery = productsQuery.eq('categories.slug', categorySlug)
  }
  
  // Execute both queries in parallel to speed up load time
  const [
    { data: categories },
    { data: rawProducts }
  ] = await Promise.all([
    categoriesQuery,
    productsQuery.order('created_at', { ascending: false })
  ])

  let products = rawProducts || []

  // Perform JS-based search filtering for name, category, and price
  if (searchQuery) {
    const q = searchQuery.toLowerCase()
    const isNum = !isNaN(parseFloat(q))
    const numQ = parseFloat(q)

    products = products.filter((p: any) => {
      const matchName = p.name?.toLowerCase().includes(q)
      const matchCat = p.categories?.name?.toLowerCase().includes(q)
      
      // If search query is a number, match products with price <= number
      const matchPrice = isNum && p.base_price && p.base_price <= numQ

      return matchName || matchCat || matchPrice
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 md:py-12 w-full flex flex-col md:flex-row gap-4 md:gap-8">
      
      {/* Sidebar Filters */}
      <aside className="w-full md:w-56 lg:w-64 flex-shrink-0">
        <h2 className="font-serif text-xl md:text-2xl font-bold text-pine mb-4 md:mb-6 border-b border-[var(--line)] pb-2 md:pb-4">Categories</h2>
        <ul className="flex flex-row md:flex-col gap-3 font-bold text-[var(--muted)] overflow-x-auto pb-4 md:pb-0 hide-scrollbar whitespace-nowrap md:whitespace-normal">
          <li>
            <a 
              href="/shop" 
              className={`transition-colors px-4 py-2 md:p-0 rounded-full md:rounded-none border md:border-none inline-block ${!categorySlug ? 'bg-[var(--pine)] text-white md:bg-transparent md:text-[var(--primary)] border-[var(--pine)] md:border-transparent' : 'bg-white text-[var(--muted)] border-[var(--line)] hover:text-[var(--pine)]'}`}
            >
              All Products
            </a>
          </li>
          {categories?.map(c => (
            <li key={c.id}>
              <a 
                href={`/shop?cat=${c.slug}`} 
                className={`transition-colors px-4 py-2 md:p-0 rounded-full md:rounded-none border md:border-none inline-block ${categorySlug === c.slug ? 'bg-[var(--pine)] text-white md:bg-transparent md:text-[var(--primary)] border-[var(--pine)] md:border-transparent' : 'bg-white text-[var(--muted)] border-[var(--line)] hover:text-[var(--pine)]'}`}
              >
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </aside>
      
      {/* Product Grid */}
      <div className="flex-1">
        <div className="mb-6 md:mb-8 flex items-center justify-between border-b border-[var(--line)] pb-4">
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-pine capitalize">
            {searchQuery ? `Search Results for "${searchQuery}"` : (categorySlug ? categories?.find(c => c.slug === categorySlug)?.name || 'Products' : 'All Products')}
          </h1>
          <span className="text-[var(--muted)] font-bold text-sm md:text-base">{products?.length || 0} items</span>
        </div>
        
        {products && products.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
            {products.map((product: ProductWithRelations) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-[var(--cream)] rounded-2xl border border-[var(--line)]">
            <h3 className="font-serif text-2xl text-pine mb-2">No products found</h3>
            <p className="text-[var(--muted)] text-center max-w-md">
              We couldn't find any products in this category at the moment. Please check back later.
            </p>
          </div>
        )}
      </div>
      
    </div>
  )
}
