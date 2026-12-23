import { createPublicClient } from '@/lib/supabase/server'
import { Hero } from '@/components/home/Hero'
import { TrustIndicators } from '@/components/home/TrustIndicators'
import { CategoryShowcase } from '@/components/home/CategoryShowcase'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { ProductGridSection } from '@/components/home/ProductGridSection'
import { FarmerStory } from '@/components/home/FarmerStory'
import { HealthBenefits } from '@/components/home/HealthBenefits'
import { FAQAccordion } from '@/components/home/FAQAccordion'

// Cache this page for 1 hour to ensure extremely fast production loads
export const revalidate = 3600;

export default async function HomePage() {
  const supabase = createPublicClient()

  // Fetch some active products to display in the sliders
  const { data: products } = await supabase
    .from('products')
    .select(`
      *,
      product_images (url, is_primary),
      product_variants (size, base_price, offer_price, stock_quantity)
    `)
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(8)

  const newArrivals = products?.slice(0, 4) || []
  const bestSellers = products?.slice(4, 8) || []

  return (
    <div className="flex-1 flex flex-col bg-[var(--cream)]">
      <Hero />
      <TrustIndicators />
      <WhyChooseUs />
      
      {bestSellers.length > 0 && (
        <ProductGridSection 
          title="Best Selling Products" 
          subtitle="Our most loved natural products, chosen by thousands of happy customers."
          products={bestSellers} 
          viewAllLink="/shop?sort=popular"
        />
      )}

      <FarmerStory />
      <HealthBenefits />
      
      {newArrivals.length > 0 && (
        <ProductGridSection 
          title="Fresh Arrivals" 
          subtitle="The latest harvest directly from the farms of Araku Valley."
          products={newArrivals} 
          viewAllLink="/shop?sort=newest"
        />
      )}

      <FAQAccordion />
    </div>
  )
}
