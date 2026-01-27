import type { Metadata } from "next"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ProductPurchase from "@/components/ProductPurchase"

export const metadata: Metadata = {
  title: "Shop Genius Strips - Premium Nootropic Oral Strips | Wizbe",
  description:
    "Shop Wizbe Genius Strips - ultra-thin nootropic oral strips with 100mg Zynamite®S for enhanced focus and cognitive performance. Available in Mango and Pineapple Coconut flavors. Bundle and save up to 20%.",
  openGraph: {
    title: "Shop Genius Strips | Wizbe",
    description:
      "Premium nootropic oral strips for instant focus and mental clarity. Save up to 20% with bundle packs.",
    images: ["/images/wizbee-product-hero.png"],
  },
}

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <Header />
      <ProductPurchase />
      <Footer />
    </div>
  )
}
