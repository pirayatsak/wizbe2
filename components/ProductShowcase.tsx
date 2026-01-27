import { Sparkles, Check } from "lucide-react"
import Link from "next/link"

export default function ProductShowcase() {
  return (
    <section
      id="shop"
      className="relative py-24 md:py-40 px-4 bg-gradient-to-br from-pink-100 via-orange-50 to-yellow-100 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-radial from-orange-200/20 via-transparent to-transparent"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col items-center gap-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-300/20 via-orange-200/20 to-yellow-300/20 rounded-full border border-orange-300/30 mb-6">
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span className="text-sm text-gray-800">OUR FLAGSHIP PRODUCT</span>
            </div>
            <h2 className="text-4xl md:text-5xl text-gray-900 leading-tight mb-4">Genius Strips</h2>
            <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">The Ultra-Thin Nootropic Revolution</p>
          </div>

          <div className="w-full grid lg:grid-cols-3 gap-8 items-center mb-12">
            {/* Left features */}
            <div className="space-y-6 lg:text-right order-2 lg:order-1">
              <div className="flex items-center gap-3 lg:flex-row-reverse">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-gray-900" />
                </div>
                <div>
                  <h4 className="text-lg text-gray-900">Ultra-Thin Design</h4>
                  <p className="text-gray-600 text-sm">Dissolves instantly on your tongue</p>
                </div>
              </div>
              <div className="flex items-center gap-3 lg:flex-row-reverse">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-gray-900" />
                </div>
                <div>
                  <h4 className="text-lg text-gray-900">No Water Needed</h4>
                  <p className="text-gray-600 text-sm">Take it anytime, anywhere</p>
                </div>
              </div>
              <div className="flex items-center gap-3 lg:flex-row-reverse">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-gray-900" />
                </div>
                <div>
                  <h4 className="text-lg text-gray-900">Fast Absorption</h4>
                  <p className="text-gray-600 text-sm">Feel the effects in minutes</p>
                </div>
              </div>
            </div>

            {/* Center product image */}
            <div className="relative group order-1 lg:order-2">
              <div className="absolute -inset-4 bg-gradient-to-br from-pink-300/40 via-orange-200/40 to-yellow-300/40 rounded-3xl blur-2xl"></div>
              <div className="relative">
                <img
                  src="/images/genius-strips-box-pink.png"
                  alt="WIZBE Genius Strips Product"
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
              </div>
            </div>

            {/* Right features */}
            <div className="space-y-6 order-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-gray-900" />
                </div>
                <div>
                  <h4 className="text-lg text-gray-900">Pocket Ready</h4>
                  <p className="text-gray-600 text-sm">Fits anywhere you go</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-gray-900" />
                </div>
                <div>
                  <h4 className="text-lg text-gray-900">Science-Backed</h4>
                  <p className="text-gray-600 text-sm">Clinically studied ingredients</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-gray-900" />
                </div>
                <div>
                  <h4 className="text-lg text-gray-900">Premium Quality</h4>
                  <p className="text-gray-600 text-sm">GMP certified production</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center space-y-8 max-w-3xl">
            <div className="space-y-4">
              <p className="text-2xl md:text-3xl text-gray-900">Not a pill. Not a routine.</p>
              <p className="text-lg md:text-xl text-gray-700">
                A strip that dissolves in seconds and delivers focus when you need it most.
              </p>
            </div>

            <Link
              href="/shop"
              className="inline-block cta-button bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 text-gray-900 px-12 py-5 rounded-full text-lg hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-pink-300/50"
            >
              Add to Cart - $19.99
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
