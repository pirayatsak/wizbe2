"use client"

import { useState } from "react"
import Image from "next/image"
import CheckoutErrorModal from "@/components/CheckoutErrorModal"
import { Check, ChevronLeft, ChevronRight, Leaf, Award, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

const PRODUCT_IMAGES = ["/images/wizbee-product-hero.png", "/images/wizbee-four-boxes.png"]

const BUNDLES = [
  { id: "single", name: "Single", description: "Standard Price", price: 19.99, originalPrice: null, quantity: 1, popular: false },
  { id: "double", name: "Double", description: "You save 10%", price: 35.98, originalPrice: 39.98, quantity: 2, popular: true },
  { id: "trio", name: "Trio", description: "You save 20%", price: 47.98, originalPrice: 59.97, quantity: 3, popular: false },
]

const FEATURES = [
  { icon: "🍑", label: "Mango flavored" },
  { icon: "🍍", label: "Pineapple Coconut flavored" },
]

const BADGES = [
  { icon: Check, label: "No colorants" },
  { icon: Leaf, label: "Vegan" },
  { icon: Zap, label: "0 Calorie" },
  { icon: Award, label: "Daily support" },
]

export default function ProductPurchase() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedBundle, setSelectedBundle] = useState("double")
  const [isLoading, setIsLoading] = useState(false)

  // ✅ Shopify Variant ID (NUMERIC olan)
  const VARIANT_NUMERIC_ID = "45479803650201"

  const goCheckout = (qty: number) => {
    const url = `https://8p1neu-np.myshopify.com/cart/${VARIANT_NUMERIC_ID}:${qty}`
    window.location.href = url
  }

  const nextImage = () => setSelectedImage((prev) => (prev + 1) % PRODUCT_IMAGES.length)
  const prevImage = () => setSelectedImage((prev) => (prev - 1 + PRODUCT_IMAGES.length) % PRODUCT_IMAGES.length)

  return (
    <main className="pt-32 pb-32 lg:pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-50 group border border-slate-200">
              <Image src={PRODUCT_IMAGES[selectedImage]} alt="Wizbe Genius Strips" fill className="object-contain p-8 transition-transform duration-300 group-hover:scale-105" priority />
              <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 rounded-full p-2"><ChevronLeft className="w-6 h-6 text-black" /></button>
              <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 rounded-full p-2"><ChevronRight className="w-6 h-6 text-black" /></button>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl mb-4 text-gray-900">WIZBE GENIUS STRIPS</h1>
            <div className="text-4xl text-orange-500 font-bold mb-6">$19.99</div>

            <div className="flex flex-wrap gap-3 mb-6">
              {FEATURES.map((f, i) => (
                <div key={i} className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-full border border-orange-200">
                  <span>{f.icon}</span>
                  <span className="text-sm text-gray-700">{f.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mb-6">
              {BADGES.map((b, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                  <b.icon className="w-5 h-5 text-green-600" />
                  <span>{b.label}</span>
                </div>
              ))}
            </div>

            {/* 🔥 Kullanıcıya checkout bilgisi */}
            <div className="text-center text-sm text-gray-600 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              Selecting a bundle will take you directly to the secure checkout page.
            </div>

            {/* Bundle Selection */}
            <div className="space-y-3">
              {BUNDLES.map((bundle) => (
                <button
                  key={bundle.id}
                  onClick={() => {
                    setSelectedBundle(bundle.id)
                    setIsLoading(true)
                    goCheckout(bundle.quantity)
                  }}
                  className={cn(
                    "w-full p-4 rounded-lg border-2 transition-all text-left relative",
                    selectedBundle === bundle.id ? "border-orange-400 bg-orange-50" : "border-gray-200 bg-white hover:border-gray-300",
                  )}
                >
                  {bundle.popular && (
                    <div className="absolute -top-3 right-4 bg-gradient-to-r from-orange-400 to-amber-400 text-white text-xs px-3 py-1 rounded-full font-semibold">
                      Most Popular
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-900">{bundle.name}</div>
                      <div className="text-sm text-gray-600">{bundle.description}</div>
                    </div>
                    <div className="text-xl font-bold text-gray-900">${bundle.price}</div>
                  </div>
                </button>
              ))}
            </div>

            {isLoading && <div className="text-center text-sm text-gray-500 mt-4">Redirecting to secure checkout...</div>}
          </div>
        </div>
      </div>

      <CheckoutErrorModal error={null} onClose={() => {}} />
    </main>
  )
}
