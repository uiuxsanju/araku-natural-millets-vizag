import { login } from './actions'
import { Lock } from 'lucide-react'

export default function LoginPage() {
  return (
    <div className="pt-20 min-h-screen flex items-center justify-center bg-[var(--cream)]">
      <div className="bg-white p-10 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] max-w-md w-full text-center">
        <div className="w-14 h-14 bg-[var(--secondary)] rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-5">
          AM
        </div>
        <h2 className="font-serif text-3xl m-0 mb-2">Admin Portal</h2>
        <p className="text-[var(--muted)] mb-8">Sign in to manage products and inventory.</p>
        
        <form className="flex flex-col gap-4 text-left">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold text-[var(--pine)]" htmlFor="email">Email address</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              required 
              placeholder="admin@aruku.in"
              className="p-3 border border-[var(--line)] rounded-lg focus:border-[var(--primary)] focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold text-[var(--pine)]" htmlFor="password">Password</label>
            <input 
              id="password" 
              name="password" 
              type="password" 
              required 
              placeholder="••••••••"
              className="p-3 border border-[var(--line)] rounded-lg focus:border-[var(--primary)] focus:outline-none"
            />
          </div>
          
          <button formAction={login} className="btn btn-primary w-full py-3 mt-4 flex items-center justify-center gap-2">
            <Lock size={18} /> Sign in securely
          </button>
        </form>
      </div>
    </div>
  )
}
