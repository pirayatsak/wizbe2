"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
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
    savings: null,
    quantity: 1,
    popular: false,
  },
  {
    id: "double",
    name: "Double",
    description: "You save 10%",
    price: 35.98,
    originalPrice: 39.98,
    savings: "10%",
    quantity: 2,
    popular: true,
  },
  {
    id: "trio",
    name: "Trio",
    description: "You save 20%",
    price: 47.98,
    originalPrice: 59.97,
    savings: "20%",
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
  const [checkoutError, setCheckoutError] = useState<{
    error_code: string
    message: string
    request_id: string
    details?: string
  } | null>(null)

  const handleCheckout = async () => {
    const bundle = BUNDLES.find((b) => b.id === selectedBundle)
    if (!bundle) return

    setIsLoading(true)
    setCheckoutError(null)

    try {
      console.log("[v0] Checkout initiated", { bundleId: selectedBundle, quantity: bundle.quantity })

      const response = await fetch("/api/shopify/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: bundle.quantity }),
      })

      const data = await response.json()

      console.log("[v0] API response received", { status: response.status, success: data.success })

      if (!response.ok || !data.success) {
        console.error("[v0] Checkout failed", {
          errorCode: data.error_code,
          message: data.message,
          requestId: data.request_id,
        })

        setCheckoutError({
          error_code: data.error_code || "CHECKOUT_FAILED",
          message: data.message || "Failed to create checkout",
          request_id: data.request_id || "unknown",
          details: data.details,
        })

        setIsLoading(false)
        return
      }

      if (data.checkoutUrl) {
        console.log("[v0] Redirecting to checkout", { urlPreview: data.checkoutUrl.substring(0, 50) })
        window.location.href = data.checkoutUrl
      } else {
        throw new Error("No checkout URL received from API")
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error"
      console.error("[v0] Checkout exception", {
        message: errorMessage,
        stack: error instanceof Error ? error.stack : undefined,
      })

      setCheckoutError({
        error_code: "CHECKOUT_FAILED",
        message: errorMessage || "An unexpected error occurred. Please try again.",
        request_id: "client_error",
      })

      setIsLoading(false)
    }
  }

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % PRODUCT_IMAGES.length)
  }

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + PRODUCT_IMAGES.length) % PRODUCT_IMAGES.length)
  }

  return (
    <main className="pt-32 pb-32 lg:pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-50 group border border-slate-200">
              <Image
                src={PRODUCT_IMAGES[selectedImage] || "/placeholder.svg"}
                alt="Wizbe Genius Strips"
                fill
                className="object-contain p-8 transition-transform duration-300 group-hover:scale-105"
                priority
              />

              {/* Image Navigation */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 rounded-full p-2 transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6 text-black" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 rounded-full p-2 transition-colors"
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
              <h1 className="text-4xl md:text-5xl mb-4 text-gray-900">
                WIZBE GENIUS STRIPS
              </h1>
              <div className="text-4xl text-orange-500 font-bold mb-6">
                $19.99
              </div>

              {/* Flavor Tags */}
              <div className="flex flex-wrap gap-3 mb-6">
                {FEATURES.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-full border border-orange-200">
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

            {/* Energy Message */}
            <div className="text-center py-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg border border-orange-200">
              <h2 className="text-xl text-gray-900 font-semibold">
                Keep Your Energy High All Day
              </h2>
            </div>

            {/* Bundle Selection */}
            <div>
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-300 to-transparent" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Bundle & Save
                </h3>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-300 to-transparent" />
              </div>

              <div className="space-y-3">
                {BUNDLES.map((bundle) => (
                  <button
                    key={bundle.id}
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
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                            selectedBundle === bundle.id ? "border-orange-400" : "border-gray-400",
                          )}
                        >
                          {selectedBundle === bundle.id && (
                            <div className="w-3 h-3 rounded-full bg-orange-400" />
                          )}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{bundle.name}</div>
                          <div className="text-sm text-gray-600">{bundle.description}</div>
                        </div>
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
            </div>

            {/* Buy Button */}
            <Button
              size="lg"
              onClick={handleCheckout}
              disabled={isLoading}
              className="w-full text-lg py-6 bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 text-white hover:from-orange-500 hover:via-amber-500 hover:to-yellow-500 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-orange-300/50 disabled:opacity-50 font-semibold"
            >
              {isLoading ? "Processing..." : "Buy Now"}
            </Button>

            {/* Supplement Facts */}
            <details className="bg-slate-50 rounded-lg border border-gray-300">
              <summary className="p-4 cursor-pointer hover:bg-slate-100 transition-colors flex items-center justify-between font-semibold text-gray-900">
                <span>SUPPLEMENT FACTS</span>
                <span className="text-orange-500 text-2xl">+</span>
              </summary>
              <div className="p-4 border-t border-gray-300 space-y-3 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span className="text-gray-600">Serving Size</span>
                  <span className="font-semibold">1 Strip</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Servings Per Container</span>
                  <span className="font-semibold">10</span>
                </div>
                <div className="border-t border-gray-300 pt-3">
                  <div className="flex justify-between mb-2 font-semibold text-gray-900">
                    <span>Amount Per Serving</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Zynamite® S (Mango Leaf Extract)</span>
                    <span className="font-semibold">100mg</span>
                  </div>
                </div>
                <div className="text-xs text-gray-600 pt-3 border-t border-gray-300">
                  <p className="mb-2">
                    <span>*</span> Daily Value not established
                  </p>
                  <p className="relative">
                    <span className="absolute top-0 right-0 bg-green-100 border border-green-300 rounded px-2 py-1 text-green-700 text-xs font-semibold">
                      Zynamite®S
                    </span>
                    <a href="/science" className="text-orange-500 hover:underline font-semibold">
                      *See Science section for more
                    </a>
                  </p>
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
      <CheckoutErrorModal error={checkoutError} onClose={() => setCheckoutError(null)} />
    </main>
  )
}
