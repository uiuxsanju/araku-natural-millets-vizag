'use client'

import { useCart } from '@/context/CartContext'
import { X, Minus, Plus, ShoppingBag, Send, ArrowLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal } = useCart()
  const [step, setStep] = useState<'cart' | 'checkout'>('cart')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  })

  if (!isCartOpen) return null

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault()
    let message = 'Hello Aruku Natural Millets! I would like to place an order:%0A%0A'
    
    // Add customer details
    message += `*Customer Details:*%0A`
    message += `Name: ${formData.name}%0A`
    message += `Phone: ${formData.phone}%0A`
    message += `Address: ${formData.address}, ${formData.city} - ${formData.pincode}%0A%0A`

    message += `*Order Details:*%0A`
    
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (${item.size || 'Standard'}) - ${item.quantity}x @ ₹${item.price}%0A`
    })
    
    message += `%0A*Total: ₹${cartTotal}*`
    
    // WhatsApp API redirect with the requested number
    window.open(`https://wa.me/918897223455?text=${message}`, '_blank')
  }

  const handleClose = () => {
    setIsCartOpen(false)
    setTimeout(() => setStep('cart'), 300) // Reset to cart after close animation
  }

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity" 
        onClick={handleClose}
      />
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col transform transition-transform animate-[slide-in-right_0.3s_ease-out]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[var(--line)] bg-[var(--cream)]">
          <div className="flex items-center gap-3">
            {step === 'checkout' ? (
              <button 
                onClick={() => setStep('cart')}
                className="p-1 hover:bg-white rounded-full transition-colors mr-1"
              >
                <ArrowLeft size={20} className="text-pine" />
              </button>
            ) : (
              <ShoppingBag className="text-pine" />
            )}
            <h2 className="font-serif text-2xl m-0 text-pine">
              {step === 'checkout' ? 'Checkout Details' : 'Your Bag'}
            </h2>
          </div>
          <button 
            onClick={handleClose}
            className="p-2 hover:bg-white rounded-full transition-colors"
          >
            <X size={24} className="text-pine" />
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'cart' ? (
            cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                <ShoppingBag size={64} className="mb-4 text-pine" />
                <p className="font-bold text-lg text-pine">Your bag is empty.</p>
                <button 
                  onClick={handleClose}
                  className="text-primary mt-2 font-bold underline"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-4">
                    <div className="w-24 h-24 bg-[var(--cream)] rounded-xl border border-[var(--line)] overflow-hidden flex-shrink-0 relative">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[var(--muted)] text-xs">No Image</div>
                      )}
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="font-bold text-pine leading-tight">{item.name}</h3>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-[var(--muted)] hover:text-[var(--alert)] transition-colors p-1"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        {item.size && <p className="text-sm text-[var(--muted)] mt-1">{item.size}</p>}
                      </div>
                      
                      <div className="flex justify-between items-end mt-2">
                        <div className="flex items-center border border-[var(--line)] rounded-full bg-[var(--cream)]">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center hover:text-primary transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-6 text-center font-bold text-sm text-pine">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center hover:text-primary transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <span className="font-bold text-pine">₹{item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            <form id="checkout-form" onSubmit={handleCheckout} className="flex flex-col gap-4">
              <p className="text-sm text-[var(--muted)] mb-2">
                Please provide your delivery details to complete the order on WhatsApp.
              </p>
              
              <div>
                <label className="block text-sm font-bold text-pine mb-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full border border-[var(--line)] rounded-lg p-3 bg-[var(--cream)]/50 focus:outline-none focus:border-primary transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-pine mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full border border-[var(--line)] rounded-lg p-3 bg-[var(--cream)]/50 focus:outline-none focus:border-primary transition-colors"
                  placeholder="+91 9876543210"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-pine mb-1">Street Address</label>
                <textarea 
                  required
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  className="w-full border border-[var(--line)] rounded-lg p-3 bg-[var(--cream)]/50 focus:outline-none focus:border-primary transition-colors resize-none h-24"
                  placeholder="House No, Street, Landmark"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-pine mb-1">City</label>
                  <input 
                    type="text" 
                    required
                    value={formData.city}
                    onChange={e => setFormData({...formData, city: e.target.value})}
                    className="w-full border border-[var(--line)] rounded-lg p-3 bg-[var(--cream)]/50 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Visakhapatnam"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-pine mb-1">Pincode</label>
                  <input 
                    type="text" 
                    required
                    value={formData.pincode}
                    onChange={e => setFormData({...formData, pincode: e.target.value})}
                    className="w-full border border-[var(--line)] rounded-lg p-3 bg-[var(--cream)]/50 focus:outline-none focus:border-primary transition-colors"
                    placeholder="530001"
                  />
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer Checkout */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[var(--line)] bg-[var(--cream)]">
            <div className="flex justify-between items-center mb-6">
              <span className="font-serif text-xl text-pine">Total</span>
              <span className="font-serif text-2xl font-bold text-pine">₹{cartTotal}</span>
            </div>
            
            {step === 'cart' ? (
              <button 
                onClick={() => setStep('checkout')}
                className="w-full btn btn-primary py-4 text-lg flex items-center justify-center gap-2 shadow-lg"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button 
                type="submit"
                form="checkout-form"
                className="w-full btn btn-primary py-4 text-lg flex items-center justify-center gap-2 shadow-lg"
              >
                Confirm on WhatsApp <Send size={20} />
              </button>
            )}
            
            <p className="text-center text-xs text-[var(--muted)] mt-4">
              {step === 'cart' 
                ? 'We process all orders directly through WhatsApp to ensure personal care and immediate response.'
                : 'Your details will be formatted into a WhatsApp message for easy ordering.'}
            </p>
          </div>
        )}
        
      </div>
    </>
  )
}
