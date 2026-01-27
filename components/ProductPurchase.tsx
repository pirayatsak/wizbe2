"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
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

  const handleCheckout = async () => {
    const bundle = BUNDLES.find((b) => b.id === selectedBundle)
    if (!bundle) return

    setIsLoading(true)

    try {
      const response = await fetch("/api/shopify/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: bundle.quantity }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Checkout failed")
      }

      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl
      } else {
        throw new Error("No checkout URL received")
      }
    } catch (error) {
      console.error("[v0] Checkout error:", error)
      setIsLoading(false)
      alert("Unable to process checkout. Please try again.")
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
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 group">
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
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4">
              {PRODUCT_IMAGES.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    "relative aspect-square rounded-lg overflow-hidden bg-gray-900 border-2 transition-all hover:scale-105",
                    selectedImage === index ? "border-yellow-400" : "border-transparent",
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
              <h1 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 bg-clip-text text-transparent">
                WIZBE GENIUS STRIPS
              </h1>
              <div className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 mb-6">
                $19.99
              </div>

              {/* Flavor Tags */}
              <div className="flex flex-wrap gap-3 mb-6">
                {FEATURES.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-full">
                    <span>{feature.icon}</span>
                    <span className="text-sm text-gray-300">{feature.label}</span>
                  </div>
                ))}
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-4 mb-6">
                {BADGES.map((badge, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-300">
                    <badge.icon className="w-5 h-5 text-green-400" />
                    <span>{badge.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Energy Message */}
            <div className="text-center py-6 bg-gradient-to-r from-gray-900 to-gray-800 rounded-lg border border-gray-700">
              <h2 className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300">
                Keep Your Energy High All Day
              </h2>
            </div>

            {/* Bundle Selection */}
            <div>
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-200 to-transparent" />
                <h3 className="text-lg text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300">
                  Bundle & Save
                </h3>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-200 to-transparent" />
              </div>

              <div className="space-y-3">
                {BUNDLES.map((bundle) => (
                  <button
                    key={bundle.id}
                    onClick={() => setSelectedBundle(bundle.id)}
                    className={cn(
                      "w-full p-4 rounded-lg border-2 transition-all text-left relative",
                      selectedBundle === bundle.id
                        ? "border-orange-300 bg-orange-300/10"
                        : "border-gray-700 bg-gray-800/50 hover:border-gray-600",
                    )}
                  >
                    {bundle.popular && (
                      <div className="absolute -top-3 right-4 bg-gradient-to-r from-pink-400 via-orange-300 to-yellow-400 text-black text-xs px-3 py-1 rounded-full">
                        Most Popular
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                            selectedBundle === bundle.id ? "border-orange-300" : "border-gray-600",
                          )}
                        >
                          {selectedBundle === bundle.id && (
                            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300" />
                          )}
                        </div>
                        <div>
                          <div>{bundle.name}</div>
                          <div className="text-sm text-gray-400">{bundle.description}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl">${bundle.price}</div>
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
              className="w-full text-lg py-6 bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 text-gray-900 hover:from-pink-400 hover:via-orange-300 hover:to-yellow-400 transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-pink-300/50 disabled:opacity-50"
            >
              {isLoading ? "Processing..." : "Buy Now"}
            </Button>

            {/* Supplement Facts */}
            <details className="bg-gray-800/50 rounded-lg border border-gray-700">
              <summary className="p-4 cursor-pointer hover:bg-gray-800/80 transition-colors flex items-center justify-between">
                <span>SUPPLEMENT FACTS</span>
                <span className="text-orange-300 text-2xl">+</span>
              </summary>
              <div className="p-4 border-t border-gray-700 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Serving Size</span>
                  <span>1 Strip</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Servings Per Container</span>
                  <span>10</span>
                </div>
                <div className="border-t border-gray-700 pt-3">
                  <div className="flex justify-between mb-2">
                    <span>Amount Per Serving</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Zynamite® S (Mango Leaf Extract)</span>
                    <span>100mg</span>
                  </div>
                </div>
                <div className="text-xs text-gray-500 pt-3 border-t border-gray-700">
                  <p className="mb-2">
                    <span>*</span> Daily Value not established
                  </p>
                  <p className="relative">
                    <span className="absolute top-0 right-0 bg-green-500/10 border border-green-500/30 rounded px-2 py-1 text-green-400 text-xs">
                      Zynamite®S
                    </span>
                    <a href="/science" className="text-orange-300 hover:underline">
                      *See Science section for more
                    </a>
                  </p>
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </main>
  )
}
