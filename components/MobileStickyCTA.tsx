import { ShoppingCart } from "lucide-react"
import Link from "next/link"

export default function MobileStickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 px-4 py-3 shadow-2xl">
        <Link
          href="/shop"
          className="w-full bg-gray-900 text-white py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all duration-300"
        >
          <ShoppingCart className="w-5 h-5" />
          Try Genius Strips
        </Link>
      </div>
    </div>
  )
}
