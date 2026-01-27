import { Mail, Instagram, Twitter } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-pink-950 to-gray-900 text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <img src="/images/logo.png" alt="WIZBE" className="h-12 w-auto" />
            </Link>
            <p className="text-lg text-white/70 font-light mb-6">
              Ultra-thin nootropic strips for modern minds. Focus in seconds.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-br hover:from-pink-300 hover:via-orange-200 hover:to-yellow-300 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-br hover:from-pink-300 hover:via-orange-200 hover:to-yellow-300 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-br hover:from-pink-300 hover:via-orange-200 hover:to-yellow-300 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg mb-4">Product</h4>
            <ul className="space-y-2 text-white/70">
              <li>
                <Link href="/shop" className="hover:text-orange-300 transition-colors">
                  Genius Strips
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-orange-300 transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/science" className="hover:text-orange-300 transition-colors">
                  Ingredients
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-orange-300 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-white/70">
              <li>
                <Link href="/about" className="hover:text-orange-300 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/science" className="hover:text-orange-300 transition-colors">
                  Science
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-orange-300 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-orange-300 transition-colors">
                  Press
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>© 2025 WIZBE. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-orange-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-orange-300 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
