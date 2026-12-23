import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { AdminSidebar } from '@/components/admin/AdminSidebar'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/admin/login')
  }

  // Check if user is admin
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (!profile || profile.role !== 'admin') {
    // If not admin, maybe redirect to home or show unauthorized
    return (
      <div className="flex items-center justify-center min-h-screen bg-cream">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
          <h2 className="text-alert mb-2">Access Denied</h2>
          <p className="text-muted mb-4">You do not have administrator privileges.</p>
          <Link href="/" className="btn btn-primary px-6 py-2">Return Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-[var(--cream)] relative">
      <AdminSidebar />
      
      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-10 max-h-screen overflow-y-auto w-full max-w-full">
        <header className="mb-6 lg:mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 lg:ml-0 ml-12">
          <h1 className="font-serif text-2xl lg:text-3xl m-0 capitalize text-pine">Dashboard</h1>
          <span className="text-sm text-muted">Signed in as <b className="text-pine">{user.email}</b></span>
        </header>
        <div className="w-full overflow-x-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
