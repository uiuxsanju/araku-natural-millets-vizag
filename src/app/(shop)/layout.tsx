import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col min-h-screen relative">
      <Header />
      <main className="flex-1 flex flex-col pt-20">
        {children}
      </main>
      <Footer />
      <CartDrawer />
    </div>
  )
}
