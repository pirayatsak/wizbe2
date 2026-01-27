"use client"

import { Home, Info, FlaskConical, HelpCircle, ShoppingBag, Mail, Lightbulb } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function MobileNavigation() {
  const pathname = usePathname()

  const leftNavItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Info, label: "About", href: "/about" },
    { icon: FlaskConical, label: "Science", href: "/science" },
  ]

  const rightNavItems = [
    { icon: Lightbulb, label: "How", href: "/how-it-works" },
    { icon: HelpCircle, label: "FAQ", href: "/faq" },
    { icon: Mail, label: "Contact", href: "/contact" },
  ]

  return (
    <>
      {/* Shop button - elevated center */}
      <Link href="/shop" className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] lg:hidden">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 via-orange-300 to-yellow-300 shadow-2xl shadow-black/50 active:scale-95 transition-transform border-4 border-white">
          <ShoppingBag className="w-7 h-7 text-gray-900" strokeWidth={2.5} />
        </div>
      </Link>

      {/* Bottom navigation bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-black/95 backdrop-blur-lg border-t border-white/10">
        <div className="flex items-center justify-between h-16 max-w-2xl mx-auto pb-safe">
          {/* Left section */}
          <div className="flex flex-1">
            {leftNavItems.map((item, index) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center justify-center gap-1 py-3 flex-1 transition-colors border-l first:border-l-0 border-white/10 ${
                    isActive ? "text-orange-300" : "text-white/70 active:text-white"
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <span className="text-[10px] font-medium">{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Center spacer for shop button */}
          <div className="w-20 shrink-0" />

          {/* Right section */}
          <div className="flex flex-1">
            {rightNavItems.map((item, index) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center justify-center gap-1 py-3 flex-1 transition-colors border-l border-white/10 ${
                    isActive ? "text-orange-300" : "text-white/70 active:text-white"
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <span className="text-[10px] font-medium">{item.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </nav>
    </>
  )
}
