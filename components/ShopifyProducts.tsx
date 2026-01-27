"use client"

import { useEffect, useState } from "react"
import { Check, Star, Loader2 } from "lucide-react"

interface ShopifyProduct {
  id: string
  title: string
  description: string
  variants: Array<{
    id: string
    title: string
    price: {
      amount: string
      currencyCode: string
    }
    compareAtPrice?: {
      amount: string
      currencyCode: string
    }
  }>
  images: Array<{
    url: string
    altText?: string
  }>
}

export default function ShopifyProducts() {
  const [products, setProducts] = useState<ShopifyProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("/api/shopify/products")
        if (!response.ok) throw new Error("Failed to fetch products")
        const data = await response.json()
        setProducts(data.products || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load products")
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Loader2 className="w-12 h-12 animate-spin text-orange-300" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center text-white/60 py-12">
        <p>Unable to load products. Please try again later.</p>
      </div>
    )
  }

  return (
    <>
      {/* Products Grid */}
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {products.map((product, index) => {
          const variant = product.variants[0]
          const price = Number.parseFloat(variant.price.amount)
          const compareAtPrice = variant.compareAtPrice ? Number.parseFloat(variant.compareAtPrice.amount) : null
          const isPopular = index === 1

          return (
            <div
              key={product.id}
              className={`relative rounded-3xl p-8 border ${
                isPopular
                  ? "bg-gradient-to-b from-pink-300/10 via-orange-200/10 to-yellow-300/10 border-orange-300/50"
                  : "bg-white/5 border-white/10"
              }`}
            >
              {isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 px-4 py-1 rounded-full bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 text-gray-900 text-sm">
                    <Star className="w-4 h-4 fill-current" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl mb-1">{product.title}</h3>
                {variant.title !== "Default Title" && <p className="text-white/60">{variant.title}</p>}
              </div>

              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-3">
                  <span className="text-4xl">${price.toFixed(2)}</span>
                  {compareAtPrice && <span className="text-white/40 line-through">${compareAtPrice.toFixed(2)}</span>}
                </div>
                <p className="text-white/60 text-sm mt-2">{product.description}</p>
              </div>

              <button
                onClick={() => {
                  window.open(`https://${process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN}/cart/${variant.id}:1`, "_blank")
                }}
                className={`w-full py-4 rounded-xl transition-opacity hover:opacity-90 ${
                  isPopular
                    ? "bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 text-gray-900"
                    : "bg-white/10 text-white border border-white/20"
                }`}
              >
                Add to Cart
              </button>
            </div>
          )
        })}
      </div>

      {/* Trust Badges */}
      <div className="mt-20 text-center">
        <p className="text-white/60 mb-6">Trusted by 50,000+ customers worldwide</p>
        <div className="flex flex-wrap justify-center gap-8 text-white/40">
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-orange-300" />
            <span>30-Day Guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-orange-300" />
            <span>Free Shipping</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-orange-300" />
            <span>Secure Checkout</span>
          </div>
        </div>
      </div>
    </>
  )
}
