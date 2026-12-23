'use client'

import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { ShoppingBag, Star, Leaf } from 'lucide-react'
import { useState } from 'react'

export function ProductCard({ product }: { product: any }) {
  const { addToCart } = useCart()
  
  const variants = product.product_variants || []
  const hasVariants = variants.length > 0
  const legacySizes = product.weights_sizes ? product.weights_sizes.split(',').map((s: string) => s.trim()) : []
  const displaySizes = hasVariants ? variants.map((v: any) => v.size) : legacySizes

  const defaultSize = displaySizes.length > 0 ? displaySizes[0] : ''
  const [selectedSize, setSelectedSize] = useState<string>(defaultSize)

  const selectedVariant = hasVariants ? variants.find((v: any) => v.size === selectedSize) : null
  const currentPrice = selectedVariant ? (selectedVariant.offer_price || selectedVariant.base_price) : (product.offer_price || product.base_price || 0)
  const currentStock = selectedVariant ? selectedVariant.stock_quantity : (product.stock_quantity || 0)
  
  const originalPrice = selectedVariant ? (selectedVariant.offer_price && selectedVariant.base_price ? selectedVariant.base_price : null) : (product.offer_price && product.base_price ? product.base_price : null)

  // Lowest variant price logic
  const lowestPrice = hasVariants ? Math.min(...variants.map((v: any) => v.offer_price || v.base_price)) : null
  const isFromPrice = hasVariants && variants.length > 1 && selectedSize === defaultSize // If they haven't manually changed size, we can show "From X"

  const primaryImage = product.product_images?.find((img: any) => img.is_primary)?.url || product.product_images?.[0]?.url

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    addToCart({
      id: product.id,
      name: product.name,
      price: currentPrice,
      quantity: 1,
      image: primaryImage,
      size: selectedSize
    })
  }

  return (
    <div className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[var(--line)] hover:shadow-xl transition-all duration-300 h-full">
      <Link href={`/shop/${product.slug}`} className="relative h-28 sm:h-56 overflow-hidden bg-[var(--cream)] flex items-center justify-center">
        {/* Badges */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 flex flex-col gap-1 sm:gap-2">
          {product.is_featured && (
            <span className="bg-[var(--secondary)] text-white text-[9px] sm:text-xs font-bold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full flex items-center gap-1 shadow-sm">
              <Star size={10} fill="currentColor" /> <span className="hidden sm:inline">Bestseller</span>
            </span>
          )}
          {product.is_organic && (
            <span className="bg-[#4c7900] text-white text-[9px] sm:text-xs font-bold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full flex items-center gap-1 shadow-sm">
              <Leaf size={10} fill="currentColor" /> <span className="hidden sm:inline">Organic</span>
            </span>
          )}
        </div>
        
        {/* Image */}
        {primaryImage ? (
          <img 
            src={primaryImage} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <span className="text-[var(--muted)] font-serif italic text-sm sm:text-lg">No Image</span>
        )}
      </Link>
      
      <div className="p-2.5 sm:p-5 flex flex-col flex-1">
        <Link href={`/shop/${product.slug}`} className="mb-0.5 sm:mb-1">
          <h3 className="font-serif text-sm sm:text-lg font-bold text-pine leading-tight hover:text-[var(--primary)] transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        
        {/* Hide description on mobile to save space */}
        <p className="hidden sm:block text-[var(--muted)] text-sm mb-3 line-clamp-2 min-h-[40px]">
          {product.description}
        </p>
        
        <div className="mt-auto pt-1 sm:pt-0">
          {displaySizes.length > 0 && (
            <div className="flex flex-wrap gap-1 sm:gap-2 mb-1.5 sm:mb-4">
              {displaySizes.map((size: string) => (
                <button
                  key={size}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedSize(size);
                  }}
                  className={`px-3 py-1 text-[10px] sm:text-xs font-bold rounded-full transition-colors border ${
                    selectedSize === size
                      ? 'bg-[var(--pine)] text-white border-[var(--pine)]'
                      : 'bg-white text-[var(--pine)] border-[var(--pine)] hover:bg-[var(--pine)] hover:text-white'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          )}
          
          <div className="flex items-center justify-between mt-1.5 pt-1.5 sm:mt-2 sm:pt-3 border-t border-[var(--line)]">
            <div className="flex flex-col">
              {originalPrice ? (
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                  <span className="font-serif text-sm sm:text-xl font-bold text-[var(--pine)] leading-none">₹{currentPrice}</span>
                  <span className="text-[9px] sm:text-sm text-[var(--muted)] line-through leading-none">₹{originalPrice}</span>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-1">
                  {isFromPrice && <span className="text-[10px] sm:text-xs text-[var(--muted)]">From</span>}
                  <span className="font-serif text-sm sm:text-xl font-bold text-[var(--pine)] leading-none">
                    {currentPrice ? `₹${isFromPrice && lowestPrice ? lowestPrice : currentPrice}` : 'Price on request'}
                  </span>
                </div>
              )}
            </div>
            
            <button 
              onClick={handleAdd}
              disabled={currentStock <= 0}
              className={`p-1.5 sm:p-3 rounded-full flex items-center justify-center transition-all ${
                currentStock > 0 
                  ? 'bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] shadow-md hover:shadow-lg transform hover:-translate-y-1 cursor-pointer' 
                  : 'bg-[var(--line)] text-[var(--muted)] cursor-not-allowed'
              }`}
              title={currentStock > 0 ? "Add to Bag" : "Out of Stock"}
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
