"use client"

import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { usePathname } from "next/navigation"

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-black/40 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-center lg:justify-between">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <img src="/images/wizbee-logo.png" alt="Wizbe" className="h-16 w-auto md:h-16 lg:h-20" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              className="text-white/80 hover:text-white transition-colors text-sm hover:scale-105 transition-transform flex items-center gap-2"
            >
              {pathname === "/" && (
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-pink-300 to-yellow-300" />
              )}
              Home
            </Link>
            <div className="w-px h-4 bg-white/20" />
            <Link
              href="/about"
              className="text-white/80 hover:text-white transition-colors text-sm hover:scale-105 transition-transform flex items-center gap-2"
            >
              {pathname === "/about" && (
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-pink-300 to-yellow-300" />
              )}
              About
            </Link>
            <div className="w-px h-4 bg-white/20" />
            <Link
              href="/science"
              className="text-white/80 hover:text-white transition-colors text-sm hover:scale-105 transition-transform flex items-center gap-2"
            >
              {pathname === "/science" && (
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-pink-300 to-yellow-300" />
              )}
              Science
            </Link>
            <div className="w-px h-4 bg-white/20" />
            <Link
              href="/how-it-works"
              className="text-white/80 hover:text-white transition-colors text-sm hover:scale-105 transition-transform flex items-center gap-2"
            >
              {pathname === "/how-it-works" && (
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-pink-300 to-yellow-300" />
              )}
              How It Works
            </Link>
            <div className="w-px h-4 bg-white/20" />
            <Link
              href="/faq"
              className="text-white/80 hover:text-white transition-colors text-sm hover:scale-105 transition-transform flex items-center gap-2"
            >
              {pathname === "/faq" && (
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-pink-300 to-yellow-300" />
              )}
              FAQ
            </Link>
            <div className="w-px h-4 bg-white/20" />
            <Link
              href="/contact"
              className="text-white/80 hover:text-white transition-colors text-sm hover:scale-105 transition-transform flex items-center gap-2"
            >
              {pathname === "/contact" && (
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-pink-300 to-yellow-300" />
              )}
              Contact
            </Link>
          </nav>

          <div className="hidden lg:flex items-center">
            <Link
              href="/shop"
              className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-200 via-orange-200 to-yellow-200 text-black font-medium text-sm hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              Shop
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
