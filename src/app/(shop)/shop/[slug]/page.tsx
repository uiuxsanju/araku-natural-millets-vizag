import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ProductDetails } from '@/components/shop/ProductDetails'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const resolvedParams = await params
  const { slug } = resolvedParams
  
  const supabase = await createClient()

  // Fetch the product along with category and images
  const { data: product, error } = await supabase
    .from('products')
    .select(`
      *,
      categories (id, name, slug),
      product_images (id, url, is_primary, sort_order),
      product_variants (*)
    `)
    .eq('slug', slug)
    .single()

  if (error || !product) {
    notFound()
  }

  return (
    <div className="w-full bg-white">
      {/* Breadcrumbs */}
      <div className="bg-[var(--cream)] border-b border-[var(--line)] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-2 text-sm text-[var(--muted)] font-bold">
          <Link href="/" className="hover:text-pine transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link href="/shop" className="hover:text-pine transition-colors">Shop</Link>
          <ChevronRight size={14} />
          {product.categories && (
            <>
              <Link href={`/shop?cat=${product.categories.slug}`} className="hover:text-pine transition-colors">
                {product.categories.name}
              </Link>
              <ChevronRight size={14} />
            </>
          )}
          <span className="text-pine truncate">{product.name}</span>
        </div>
      </div>

      <ProductDetails product={product} />
    </div>
  )
}
