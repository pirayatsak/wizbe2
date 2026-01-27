import { ChevronDown } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden pt-20">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src="https://cdn.pixabay.com/video/2022/06/22/121759-724719655_tiny.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/60"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,transparent_30%,rgba(0,0,0,0.7)_70%,rgba(0,0,0,0.95)_100%)]"></div>

      <div className="relative z-10 h-full flex items-center justify-center px-4 lg:px-12 pb-32">
        <div className="max-w-5xl w-full flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-6">
          {/* Text Section */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h1 className="flex flex-col gap-0 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight hero-title">
              <span className="bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 bg-clip-text text-transparent leading-[0.95]">
                FOCUS IN
              </span>
              <span className="bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 bg-clip-text text-transparent leading-[0.95]">
                SECONDS
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mt-4 lg:mt-6 max-w-xl">
              Cognitive Precision delivered through ultra-thin nootropic strips for modern minds.
            </p>
          </div>

          <div className="flex-1 flex items-center justify-center lg:justify-end">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-80 lg:h-80">
              <img
                src="/images/wizbee-3d-box-hero.png"
                alt="Wizbe Genius Strips"
                className="relative w-full h-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-24 left-0 right-0 z-10 flex justify-center px-4">
        <Link
          href="/shop"
          className="cta-button bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 text-gray-900 px-8 py-4 sm:px-12 sm:py-5 rounded-full text-base sm:text-lg md:text-xl font-semibold hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-pink-300/50"
        >
          Try Genius Strips
        </Link>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/60" />
      </div>
    </section>
  )
}
