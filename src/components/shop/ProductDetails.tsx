'use client'

import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { ShoppingBag, Send, Check, Leaf, Star, Info, Minus, Plus } from 'lucide-react'

export function ProductDetails({ product }: { product: any }) {
  const { addToCart } = useCart()
  
  const variants = product.product_variants || []
  const hasVariants = variants.length > 0
  const legacySizes = product.weights_sizes ? product.weights_sizes.split(',').map((s: string) => s.trim()) : []
  const displaySizes = hasVariants ? variants.map((v: any) => v.size) : legacySizes

  const defaultSize = displaySizes.length > 0 ? displaySizes[0] : ''
  const [selectedSize, setSelectedSize] = useState<string>(defaultSize)
  const [quantity, setQuantity] = useState(1)
  
  // Sort images so primary is first, then by sort_order
  const sortedImages = [...(product.product_images || [])].sort((a, b) => {
    if (a.is_primary) return -1
    if (b.is_primary) return 1
    return a.sort_order - b.sort_order
  })
  
  const [activeImage, setActiveImage] = useState(sortedImages[0]?.url || '')
  
  // Dynamic Pricing & Stock based on Variant
  const selectedVariant = hasVariants ? variants.find((v: any) => v.size === selectedSize) : null
  const currentPrice = selectedVariant ? (selectedVariant.offer_price || selectedVariant.base_price) : (product.offer_price || product.base_price || 0)
  const currentStock = selectedVariant ? selectedVariant.stock_quantity : (product.stock_quantity || 0)

  // Determine original price if offer exists
  const originalPrice = selectedVariant ? (selectedVariant.offer_price && selectedVariant.base_price ? selectedVariant.base_price : null) : (product.offer_price && product.base_price ? product.base_price : null)

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: currentPrice,
      quantity,
      image: sortedImages[0]?.url,
      size: selectedSize
    })
  }

  const handleBuyNow = () => {
    const sizeText = selectedSize ? ` (${selectedSize})` : ''
    const message = `Hello Aruku Natural Millets! I would like to buy:%0A%0A${quantity}x ${product.name}${sizeText} - ₹${currentPrice * quantity}%0A%0APlease let me know how to proceed with payment and delivery.`
    window.open(`https://wa.me/918897223455?text=${message}`, '_blank')
  }

  return (
    <div className="flex flex-col lg:flex-row gap-12 max-w-7xl mx-auto px-4 sm:px-6 py-12">
      
      {/* Left: Image Gallery */}
      <div className="w-full lg:w-1/2 flex flex-col gap-4">
        <div className="aspect-square bg-[var(--cream)] rounded-3xl overflow-hidden border border-[var(--line)] flex items-center justify-center">
          {activeImage ? (
            <img src={activeImage} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-[var(--muted)] font-serif italic text-2xl">No Image</span>
          )}
        </div>
        
        {sortedImages.length > 1 && (
          <div className="flex gap-4 overflow-x-auto pb-2 hide-scrollbar">
            {sortedImages.map((img: any) => (
              <button 
                key={img.id} 
                onClick={() => setActiveImage(img.url)}
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                  activeImage === img.url ? 'border-pine shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img.url} alt="thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Product Info */}
      <div className="w-full lg:w-1/2 flex flex-col">
        
        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {product.is_featured && (
            <span className="bg-[var(--secondary)] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <Star size={12} fill="currentColor" /> Bestseller
            </span>
          )}
          {product.is_organic && (
            <span className="bg-[#4c7900] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <Leaf size={12} fill="currentColor" /> Organic
            </span>
          )}
        </div>

        <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-pine leading-tight mb-2">
          {product.name}
        </h1>
        
        <div className="flex items-center gap-4 mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-[var(--line)]">
          {originalPrice ? (
            <div className="flex items-baseline gap-2 sm:gap-3">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-pine">₹{currentPrice}</span>
              <span className="text-base sm:text-lg text-[var(--muted)] line-through">₹{originalPrice}</span>
            </div>
          ) : (
            <span className="font-serif text-2xl sm:text-3xl font-bold text-pine">
              {currentPrice ? `₹${currentPrice}` : 'Price on request'}
            </span>
          )}
          {currentStock <= 0 && (
            <span className="bg-[#ffeeee] text-alert px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm font-bold">Out of Stock</span>
          )}
        </div>

        <p className="text-base sm:text-lg text-[var(--muted)] mb-6 sm:mb-8 leading-relaxed max-w-2xl">
          {product.description}
        </p>

        {/* Variations */}
        {displaySizes.length > 0 && (
          <div className="mb-6 sm:mb-8">
            <label className="block font-bold text-sm text-pine mb-2 sm:mb-3">Select Size / Weight</label>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {displaySizes.map((size: string) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 sm:px-6 sm:py-2.5 text-sm font-bold rounded-full transition-colors border-2 ${
                        selectedSize === size
                          ? 'bg-[var(--pine)] text-white border-[var(--pine)] shadow-md'
                          : 'bg-white text-[var(--pine)] border-[var(--pine)] hover:bg-[var(--pine)] hover:text-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:gap-4 mb-8 sm:mb-10 mt-2 sm:mt-4 max-w-md">
          {/* Quantity Selector */}
          <div className="flex items-center">
            <label className="font-bold text-sm text-pine mr-4">Quantity</label>
            <div className="flex items-center justify-between border-2 border-[var(--line)] rounded-full bg-white px-1 sm:px-2 w-28 sm:w-32 h-10 sm:h-12 shrink-0">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 flex items-center justify-center text-[var(--muted)] hover:text-pine hover:bg-[var(--cream)] rounded-full transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="font-bold text-base text-pine w-6 sm:w-8 text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 flex items-center justify-center text-[var(--muted)] hover:text-pine hover:bg-[var(--cream)] rounded-full transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="flex gap-2 sm:gap-3 h-12">
            {/* Add to Bag */}
            <button 
              onClick={handleAddToCart}
              disabled={currentStock <= 0}
              className={`flex-1 rounded-sm font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 sm:gap-2 transition-all shadow-sm border-2 ${
                currentStock > 0 
                  ? 'bg-pine text-white border-pine hover:bg-[#1a251d] hover:border-[#1a251d] hover:shadow-md' 
                  : 'bg-[var(--line)] text-[var(--muted)] border-[var(--line)] cursor-not-allowed opacity-50'
              }`}
            >
              Add to Bag
            </button>
            
            {/* Buy Now */}
            <button 
              onClick={handleBuyNow}
              disabled={currentStock <= 0}
              className={`flex-1 rounded-sm font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 sm:gap-2 transition-all shadow-sm border-2 ${
                currentStock > 0 
                  ? 'bg-[#25D366] text-white border-[#25D366] hover:bg-[#20b958] hover:border-[#20b958] hover:shadow-md hover:-translate-y-0.5' 
                  : 'bg-[var(--line)] text-white border-[var(--line)] cursor-not-allowed opacity-50'
              }`}
            >
              Buy Now
            </button>
          </div>
        </div>

        {/* Key Features */}
        <div className="grid grid-cols-2 gap-4 mb-10 p-6 bg-[var(--cream)] rounded-2xl border border-[var(--line)]">
          {product.no_preservatives && (
            <div className="flex items-center gap-2 text-pine font-bold text-sm">
              <Check size={18} className="text-secondary" /> No Preservatives
            </div>
          )}
          {product.is_cold_pressed && (
            <div className="flex items-center gap-2 text-pine font-bold text-sm">
              <Check size={18} className="text-secondary" /> Cold Pressed
            </div>
          )}
          {product.is_authentic && (
            <div className="flex items-center gap-2 text-pine font-bold text-sm">
              <Check size={18} className="text-secondary" /> Authentic
            </div>
          )}
          <div className="flex items-center gap-2 text-pine font-bold text-sm">
            <Check size={18} className="text-secondary" /> Farm Fresh
          </div>
        </div>

        {/* Health Benefits */}
        {product.benefits && product.benefits.length > 0 && (
          <div>
            <h3 className="font-serif text-2xl font-bold text-pine mb-4 flex items-center gap-2">
              <Info size={24} className="text-secondary" /> Health Benefits
            </h3>
            <ul className="space-y-3">
              {product.benefits.map((benefit: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3 text-[var(--muted)]">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                  <span className="leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        
      </div>
    </div>
  )
}
