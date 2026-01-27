"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import CheckoutErrorModal from "@/components/CheckoutErrorModal"
import { Check, ChevronLeft, ChevronRight, Leaf, Award, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

const PRODUCT_IMAGES = ["/images/wizbee-product-hero.png", "/images/wizbee-four-boxes.png"]

const BUNDLES = [
  {
    id: "single",
    name: "Single",
    description: "Standard Price",
    price: 19.99,
    originalPrice: null,
    quantity: 1,
    popular: false,
  },
  {
    id: "double",
    name: "Double",
    description: "You save 10%",
    price: 35.98,
    originalPrice: 39.98,
    quantity: 2,
    popular: true,
  },
  {
    id: "trio",
    name: "Trio",
    description: "You save 20%",
    price: 47.98,
    originalPrice: 59.97,
    quantity: 3,
    popular: false,
  },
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

  const selectedQty = useMemo(() => {
    return BUNDLES.find((b) => b.id === selectedBundle)?.quantity ?? 1
  }, [selectedBundle])

  const goCheckout = () => {
    if (isLoading) return // ✅ yanlışlıkla çift tıklamayı engelle
    setIsLoading(true)
    const url = `https://8p1neu-np.myshopify.com/cart/${VARIANT_NUMERIC_ID}:${selectedQty}`
    window.location.href = url
  }

  const nextImage = () => setSelectedImage((prev) => (prev + 1) % PRODUCT_IMAGES.length)
  const prevImage = () =>
    setSelectedImage((prev) => (prev - 1 + PRODUCT_IMAGES.length) % PRODUCT_IMAGES.length)

  return (
    <main className="pt-32 pb-32 lg:pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-50 group border border-slate-200">
              <Image
                src={PRODUCT_IMAGES[selectedImage] || "/placeholder.svg"}
                alt="Wizbe Genius Strips"
                fill
                className="object-contain p-8 transition-transform duration-300 group-hover:scale-105"
                priority
              />

              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 rounded-full p-2"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6 text-black" />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 rounded-full p-2"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6 text-black" />
              </button>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4">
              {PRODUCT_IMAGES.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    "relative aspect-square rounded-lg overflow-hidden bg-slate-100 border-2 transition-all hover:scale-105",
                    selectedImage === index ? "border-orange-400" : "border-transparent",
                  )}
                  aria-label={`Select image ${index + 1}`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`Product view ${index + 1}`}
                    fill
                    className="object-contain p-2"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl mb-4 text-gray-900">WIZBE GENIUS STRIPS</h1>
              <div className="text-4xl text-orange-500 font-bold mb-6">$19.99</div>

              {/* Flavor Tags */}
              <div className="flex flex-wrap gap-3 mb-6">
                {FEATURES.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-full border border-orange-200"
                  >
                    <span>{feature.icon}</span>
                    <span className="text-sm text-gray-700">{feature.label}</span>
                  </div>
                ))}
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-4 mb-6">
                {BADGES.map((badge, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                    <badge.icon className="w-5 h-5 text-green-600" />
                    <span>{badge.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 🔥 Bilgilendirme */}
            <div className="text-center text-sm text-gray-600 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              Select a bundle, then click <b>Buy Now</b> to continue to secure checkout.
            </div>

            {/* Bundle Selection (sadece seçer) */}
            <div className="space-y-3">
              {BUNDLES.map((bundle) => (
                <button
                  key={bundle.id}
                  type="button"
                  onClick={() => setSelectedBundle(bundle.id)}
                  className={cn(
                    "w-full p-4 rounded-lg border-2 transition-all text-left relative",
                    selectedBundle === bundle.id
                      ? "border-orange-400 bg-orange-50"
                      : "border-gray-200 bg-white hover:border-gray-300",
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

                    <div className="text-right">
                      <div className="text-xl font-bold text-gray-900">${bundle.price}</div>
                      {bundle.originalPrice && (
                        <div className="text-sm text-gray-500 line-through">${bundle.originalPrice}</div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* ✅ Buy Now Butonu (checkout buradan) */}
            <button
              type="button"
              onClick={goCheckout}
              disabled={isLoading}
              className={cn(
                "w-full text-lg py-5 rounded-lg font-semibold transition-all duration-300 shadow-lg",
                "bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 text-black",
                "hover:from-orange-500 hover:via-amber-500 hover:to-yellow-500 hover:scale-[1.01]",
                "disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100",
              )}
            >
              {isLoading ? "Redirecting to secure checkout..." : `Buy Now (${selectedQty} item${selectedQty > 1 ? "s" : ""})`}
            </button>

            {isLoading && (
              <div className="text-center text-sm text-gray-500 -mt-2">
                Please wait, opening checkout…
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal kalsın ama hata vermesin */}
      <CheckoutErrorModal error={null} onClose={() => {}} />
    </main>
  )
}
