'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter, useParams } from 'next/navigation'
import { X, Trash2, Plus } from 'lucide-react'
import { uploadImage } from '../../new/actions'

export default function EditProductPage() {
  const router = useRouter()
  const params = useParams()
  const productId = params?.id as string
  const supabase = createClient()
  
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [initialLoad, setInitialLoad] = useState(true)
  const [error, setError] = useState('')
  const [imageFiles, setImageFiles] = useState<File[]>([])
  const [existingImages, setExistingImages] = useState<any[]>([])
  
  const [formData, setFormData] = useState({
    name: '',
    category_id: '',
    sku: '',
    description: '',
    benefits: '',
    is_active: 'true',
    is_organic: false,
    no_preservatives: false,
    is_cold_pressed: false,
    is_authentic: false,
    is_featured: false
  })

  const [variants, setVariants] = useState<{ id?: string, weight_value: string, weight_unit: string, base_price: string, offer_price: string, stock: string }[]>([
    { weight_value: '', weight_unit: 'grams', base_price: '', offer_price: '', stock: '' }
  ])
  const [deletedVariantIds, setDeletedVariantIds] = useState<string[]>([])

  useEffect(() => {
    async function fetchData() {
      // Load Categories
      const { data: cats } = await supabase.from('categories').select('*')
      if (cats) setCategories(cats)

      if (productId) {
        // Load Product
        const { data: product, error: productError } = await supabase
          .from('products')
          .select(`*, product_images(*), product_variants(*)`)
          .eq('id', productId)
          .single()

        if (product) {
          setFormData({
            name: product.name || '',
            category_id: product.category_id || '',
            sku: product.sku || '',
            description: product.description || '',
            benefits: Array.isArray(product.benefits) ? product.benefits.join('\n') : '',
            is_active: product.is_active ? 'true' : 'false',
            is_organic: product.is_organic || false,
            no_preservatives: product.no_preservatives || false,
            is_cold_pressed: product.is_cold_pressed || false,
            is_authentic: product.is_authentic || false,
            is_featured: product.is_featured || false
          })

          if (product.product_images) {
            setExistingImages(product.product_images.sort((a: any, b: any) => a.sort_order - b.sort_order))
          }

          if (product.product_variants && product.product_variants.length > 0) {
            const loadedVariants = product.product_variants.map((v: any) => {
              const parts = (v.size || '').trim().split(' ')
              const val = parts.length > 0 ? parts[0] : ''
              const unit = parts.length > 1 ? parts.slice(1).join(' ') : 'grams'
              return {
                id: v.id,
                weight_value: val,
                weight_unit: unit,
                base_price: v.base_price?.toString() || '',
                offer_price: v.offer_price?.toString() || '',
                stock: v.stock_quantity?.toString() || '0'
              }
            })
            setVariants(loadedVariants)
          }
        } else if (productError) {
          setError(productError.message)
        }
      }
      setInitialLoad(false)
    }
    fetchData()
  }, [productId])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as any
    const checked = (e.target as any).checked
    
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleVariantChange = (index: number, field: string, value: string) => {
    const newVariants = [...variants]
    newVariants[index] = { ...newVariants[index], [field]: value }
    setVariants(newVariants)
  }

  const addVariant = () => {
    setVariants([...variants, { weight_value: '', weight_unit: 'grams', base_price: '', offer_price: '', stock: '' }])
  }

  const removeVariant = (index: number) => {
    const v = variants[index]
    if (v.id) {
      setDeletedVariantIds([...deletedVariantIds, v.id])
    }
    if (variants.length > 1) {
      setVariants(variants.filter((_, i) => i !== index))
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      if (existingImages.length + imageFiles.length + newFiles.length > 4) {
        setError('You can only have up to 4 images per product in total.')
        return
      }
      setError('')
      setImageFiles(prev => [...prev, ...newFiles].slice(0, 4 - existingImages.length))
    }
  }

  const removeNewImage = (index: number) => {
    setImageFiles(prev => prev.filter((_, i) => i !== index))
  }

  const removeExistingImage = async (imageId: string) => {
    try {
      await supabase.from('product_images').delete().eq('id', imageId)
      setExistingImages(prev => prev.filter(img => img.id !== imageId))
    } catch (err: any) {
      setError('Failed to delete image: ' + err.message)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const benefitsArray = formData.benefits
        .split('\n')
        .map(b => b.trim())
        .filter(b => b.length > 0)

      const weights_sizes = variants.map(v => `${v.weight_value} ${v.weight_unit}`).join(', ')
      const totalStock = variants.reduce((sum, v) => sum + (parseInt(v.stock) || 0), 0)
      const globalBasePrice = variants.length > 0 && variants[0].base_price ? parseFloat(variants[0].base_price) : null
      const globalOfferPrice = variants.length > 0 && variants[0].offer_price ? parseFloat(variants[0].offer_price) : null

      // 1. Update product
      const { error: productError } = await supabase
        .from('products')
        .update({
          name: formData.name,
          description: formData.description,
          benefits: benefitsArray.length > 0 ? benefitsArray : null,
          base_price: globalBasePrice,
          offer_price: globalOfferPrice,
          stock_quantity: totalStock,
          category_id: formData.category_id || null,
          sku: formData.sku || null,
          weights_sizes: weights_sizes,
          is_active: formData.is_active === 'true',
          is_organic: formData.is_organic,
          no_preservatives: formData.no_preservatives,
          is_cold_pressed: formData.is_cold_pressed,
          is_authentic: formData.is_authentic,
          is_featured: formData.is_featured
        })
        .eq('id', productId)

      if (productError) throw new Error(productError.message)

      // 2. Process Variants
      
      // Delete removed variants
      if (deletedVariantIds.length > 0) {
        await supabase.from('product_variants').delete().in('id', deletedVariantIds)
      }

      // Upsert current variants
      const validVariants = variants.filter(v => v.weight_value && v.base_price)
      for (const v of validVariants) {
        const payload = {
          product_id: productId,
          size: `${v.weight_value} ${v.weight_unit}`,
          base_price: parseFloat(v.base_price),
          offer_price: v.offer_price ? parseFloat(v.offer_price) : null,
          stock_quantity: parseInt(v.stock) || 0
        }

        if (v.id) {
          await supabase.from('product_variants').update(payload).eq('id', v.id)
        } else {
          await supabase.from('product_variants').insert([payload])
        }
      }

      // 3. Upload NEW images locally
      let currentMaxOrder = existingImages.length > 0 ? Math.max(...existingImages.map(img => img.sort_order)) : -1;
      
      for (let i = 0; i < imageFiles.length; i++) {
        const file = imageFiles[i]
        const uploadFormData = new FormData()
        uploadFormData.append('file', file)
        
        // Upload to Supabase Storage via Server Action
        const publicUrl = await uploadImage(uploadFormData)
        
        await supabase.from('product_images').insert([{
          product_id: productId,
          url: publicUrl,
          is_primary: existingImages.length === 0 && i === 0, // make primary if it's the very first image overall
          sort_order: currentMaxOrder + 1 + i
        }])
      }

      router.push('/admin/products')
      router.refresh()
    } catch (err: any) {
      setError(err.message)
      setLoading(false)
    }
  }

  if (initialLoad) return <div className="p-8">Loading product data...</div>

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-serif font-bold text-pine">Edit Product</h1>
      </div>

      {error && <div className="bg-[#ffeeee] text-alert p-4 rounded-lg mb-6">{error}</div>}

      <form onSubmit={handleSubmit} className="bg-white p-4 sm:p-8 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.02)] flex flex-col gap-6">
        
        {/* Name */}
        <div className="flex flex-col gap-2">
          <label className="font-bold text-[var(--pine)]">Product name *</label>
          <input required type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Wild Forest Honey" className="p-3 border border-[var(--line)] rounded-xl focus:outline-none focus:border-[var(--primary)] bg-white shadow-sm" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {/* Category */}
          <div className="flex flex-col gap-2">
            <label className="font-bold text-[var(--pine)]">Category *</label>
            <select required name="category_id" value={formData.category_id} onChange={handleChange} className="p-3 border-2 border-[#7c975a] rounded-xl focus:outline-none bg-white shadow-sm font-sans">
              <option value="">Select Category</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          
          {/* SKU */}
          <div className="flex flex-col gap-2">
            <label className="font-bold text-[var(--pine)]">SKU</label>
            <input type="text" name="sku" value={formData.sku} onChange={handleChange} placeholder="ARK-OIL-001" className="p-3 border border-[var(--line)] rounded-xl focus:outline-none focus:border-[var(--primary)] bg-white shadow-sm" />
          </div>
        </div>

        {/* Variants */}
        <div className="flex flex-col gap-4 mt-2 p-6 bg-[var(--cream)] rounded-2xl border border-[var(--line)]">
          <div className="flex justify-between items-center">
            <label className="font-bold text-[var(--pine)]">Product Variants (Weights & Pricing)</label>
            <button type="button" onClick={addVariant} className="text-sm font-bold text-pine flex items-center gap-1 hover:text-[#4c7900]">
              <Plus size={16} /> Add Variant
            </button>
          </div>
          
          <div className="flex flex-col gap-3">
            {variants.map((variant, index) => (
              <div key={index} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end bg-white p-4 rounded-xl shadow-sm border border-[var(--line)]">
                
                <div className="sm:col-span-4 lg:col-span-3">
                  <label className="block text-xs font-bold text-muted mb-1">Weight / Size *</label>
                  <div className="flex gap-2">
                    <input required type="number" step="any" value={variant.weight_value} onChange={e => handleVariantChange(index, 'weight_value', e.target.value)} placeholder="500" className="p-2 border border-[var(--line)] rounded-lg w-full bg-[var(--cream)] focus:bg-white min-w-[60px]" />
                    <select value={variant.weight_unit} onChange={e => handleVariantChange(index, 'weight_unit', e.target.value)} className="p-2 border border-[var(--line)] rounded-lg w-20 sm:w-24 bg-[var(--cream)] focus:bg-white shrink-0">
                      <option value="grams">grams</option>
                      <option value="kg">kg</option>
                      <option value="ml">ml</option>
                      <option value="liters">liters</option>
                    </select>
                  </div>
                </div>

                <div className="sm:col-span-3 lg:col-span-3">
                  <label className="block text-xs font-bold text-muted mb-1">Actual Price *</label>
                  <input required type="number" step="0.01" value={variant.base_price} onChange={e => handleVariantChange(index, 'base_price', e.target.value)} placeholder="150" className="p-2 border border-[var(--line)] rounded-lg w-full bg-[var(--cream)] focus:bg-white min-w-[80px]" />
                </div>

                <div className="sm:col-span-3 lg:col-span-3">
                  <label className="block text-xs font-bold text-muted mb-1">Offer Price</label>
                  <input type="number" step="0.01" value={variant.offer_price} onChange={e => handleVariantChange(index, 'offer_price', e.target.value)} placeholder="130" className="p-2 border border-[var(--line)] rounded-lg w-full bg-[var(--cream)] focus:bg-white text-pine font-bold min-w-[80px]" />
                </div>

                <div className="sm:col-span-2 lg:col-span-2">
                  <label className="block text-xs font-bold text-muted mb-1">Stock *</label>
                  <input required type="number" value={variant.stock} onChange={e => handleVariantChange(index, 'stock', e.target.value)} placeholder="20" className="p-2 border border-[var(--line)] rounded-lg w-full bg-[var(--cream)] focus:bg-white min-w-[60px]" />
                </div>

                <div className="sm:col-span-1 lg:col-span-1 flex justify-end sm:justify-center">
                  <button 
                    type="button" 
                    onClick={() => removeVariant(index)}
                    disabled={variants.length === 1}
                    className={`p-2 rounded-lg mb-[2px] ${variants.length === 1 ? 'text-gray-300' : 'text-alert hover:bg-[#ffeeee]'}`}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2 mt-4">
          <label className="font-bold text-[var(--pine)]">Description *</label>
          <textarea required rows={3} name="description" value={formData.description} onChange={handleChange} placeholder="Short description" className="p-3 border border-[var(--line)] rounded-xl focus:outline-none focus:border-[var(--primary)] bg-white shadow-sm resize-y" />
        </div>

        {/* Health Benefits */}
        <div className="flex flex-col gap-2">
          <label className="font-bold text-[var(--pine)]">Health benefits (one per line)</label>
          <textarea rows={3} name="benefits" value={formData.benefits} onChange={handleChange} placeholder="Rich in fibre" className="p-3 border border-[var(--line)] rounded-xl focus:outline-none focus:border-[var(--primary)] bg-white shadow-sm resize-y" />
        </div>

        {/* Status and Checkboxes row 1 */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-8 mt-4">
          <div className="flex flex-col gap-2">
            <label className="font-bold text-[var(--pine)] text-sm">Status</label>
            <select name="is_active" value={formData.is_active} onChange={handleChange} className="p-2 border border-[var(--line)] rounded focus:outline-none bg-white">
              <option value="true">Active</option>
              <option value="false">Draft</option>
            </select>
          </div>
          
          <div className="flex items-center gap-6 mt-6">
            <label className="flex items-center gap-2 font-bold text-[var(--pine)] cursor-pointer">
              <input type="checkbox" name="is_featured" checked={formData.is_featured} onChange={handleChange} className="w-5 h-5 rounded border-[var(--line)] text-[#5E9400] focus:ring-[#5E9400]" />
              Bestseller
            </label>
            <label className="flex items-center gap-2 font-bold text-[var(--pine)] cursor-pointer">
              <input type="checkbox" name="is_organic" checked={formData.is_organic} onChange={handleChange} className="w-5 h-5 rounded border-[var(--line)] text-[#5E9400] focus:ring-[#5E9400] accent-[#5E9400]" />
              Organic
            </label>
          </div>
        </div>

        {/* Checkboxes row 2 */}
        <div className="flex items-center gap-6 mt-2">
          <label className="flex items-center gap-2 font-bold text-[var(--pine)] cursor-pointer">
            <input type="checkbox" name="no_preservatives" checked={formData.no_preservatives} onChange={handleChange} className="w-5 h-5 rounded border-[var(--line)] text-[#5E9400] focus:ring-[#5E9400] accent-[#5E9400]" />
            No Preservatives
          </label>
          <label className="flex items-center gap-2 font-bold text-[var(--pine)] cursor-pointer">
            <input type="checkbox" name="is_cold_pressed" checked={formData.is_cold_pressed} onChange={handleChange} className="w-5 h-5 rounded border-[var(--line)] text-[#5E9400] focus:ring-[#5E9400] accent-[#5E9400]" />
            Cold Pressed
          </label>
          <label className="flex items-center gap-2 font-bold text-[var(--pine)] cursor-pointer">
            <input type="checkbox" name="is_authentic" checked={formData.is_authentic} onChange={handleChange} className="w-5 h-5 rounded border-[var(--line)] text-[#5E9400] focus:ring-[#5E9400] accent-[#5E9400]" />
            Authentic
          </label>
        </div>

        {/* Image Upload */}
        <div className="flex flex-col gap-2 mt-6">
          <label className="font-bold text-[var(--pine)]">Product Images (Up to 4)</label>
          <div className="flex flex-wrap gap-4">
            
            {/* Existing Images */}
            {existingImages.map((img) => (
              <div key={img.id} className="relative w-24 h-24 rounded-lg overflow-hidden border border-line shadow-sm opacity-90 hover:opacity-100">
                <img src={img.url} alt="existing" className="w-full h-full object-cover" />
                <button type="button" onClick={() => removeExistingImage(img.id)} className="absolute top-1 right-1 bg-white rounded-full p-1 shadow-md hover:bg-cream">
                  <Trash2 size={14} className="text-alert" />
                </button>
              </div>
            ))}

            {/* New Image Previews */}
            {imageFiles.map((file, i) => (
              <div key={i} className="relative w-24 h-24 rounded-lg overflow-hidden border border-line shadow-sm border-dashed">
                <img src={URL.createObjectURL(file)} alt="preview" className="w-full h-full object-cover" />
                <button type="button" onClick={() => removeNewImage(i)} className="absolute top-1 right-1 bg-white rounded-full p-1 shadow-md hover:bg-cream">
                  <X size={14} className="text-alert" />
                </button>
              </div>
            ))}
            
            {/* Upload Button */}
            {(existingImages.length + imageFiles.length) < 4 && (
              <label className="w-24 h-24 rounded-lg border-2 border-dashed border-line flex items-center justify-center cursor-pointer hover:bg-white bg-cream/50 transition-colors">
                <input type="file" accept="image/*" multiple onChange={handleImageChange} className="hidden" />
                <span className="text-3xl text-muted font-light">+</span>
              </label>
            )}
          </div>
          <span className="text-sm text-[var(--muted)]">You can mix existing images and newly uploaded images.</span>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-[var(--line)]">
          <button type="button" onClick={() => router.push('/admin/products')} className="px-8 py-3 bg-white font-bold text-[var(--pine)] border border-[var(--line)] rounded-full hover:bg-[var(--cream)] shadow-sm">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="px-8 py-3 bg-[#5E9400] text-white font-bold rounded-full hover:bg-[#4c7900] shadow-sm">
            {loading ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
