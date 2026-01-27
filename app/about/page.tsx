import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { FlaskConical, Award, Palette, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"

const values = [
  {
    title: "Science First",
    description: "Every claim backed by research. Every ingredient validated. No shortcuts.",
    icon: FlaskConical,
  },
  {
    title: "Quality Obsessed",
    description: "Third-party tested. Premium ingredients. Manufacturing standards that exceed industry norms.",
    icon: Award,
  },
  {
    title: "Design Excellence",
    description: "Beautiful packaging. Intuitive experience. Science should look and feel good.",
    icon: Palette,
  },
  {
    title: "Accessibility",
    description: "Premium cognitive support shouldn't be reserved for the few. We're democratizing performance.",
    icon: Users,
  },
]

const stats = [
  { value: "50K+", label: "Strips Delivered" },
  { value: "4.9★", label: "Customer Rating" },
  { value: "15+", label: "Research Partners" },
]

export const metadata: Metadata = {
  title: "About Wizbe - Reimagining Cognitive Performance",
  description:
    "Founded by a neuroscientist and designer, Wizbe is democratizing cognitive enhancement through innovative nootropic oral strips. Learn about our mission, values, and commitment to quality.",
  openGraph: {
    title: "About Wizbe | Our Mission & Story",
    description: "Reimagining cognitive performance for the modern mind through science and design.",
    images: ["/images/wizbee-3d-box-hero.png"],
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-orange-50 to-yellow-100 text-gray-900">
      <Header />

      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Hero Section */}
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-6xl mb-6 transition-transform hover:scale-105 duration-300">
              About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300">
                WIZBE
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto transition-opacity hover:opacity-80 duration-300">
              Reimagining cognitive performance for the modern mind.
            </p>
          </div>

          {/* Mission */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
            <div className="transition-transform hover:translate-y-[-4px] duration-300">
              <h2 className="text-3xl mb-6 text-gray-800">Our Mission</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                We believe that cognitive enhancement should be accessible, simple, and effective. In a world of
                information overload and competing priorities, your brain deserves the best support.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                WIZBE Genius Strips represent a complete rethinking of nootropic delivery. No pills. No water. No
                complexity. Just instant focus when you need it most.
              </p>
            </div>
            <div className="aspect-video rounded-3xl bg-gradient-to-br from-pink-200 to-yellow-200 border border-pink-200/50 flex items-center justify-center transition-all hover:scale-105 hover:shadow-2xl duration-300 overflow-hidden group">
              <div className="relative w-32 h-32 transition-transform group-hover:rotate-6 duration-500">
                <Image src="/images/w-logo-neon.png" alt="Wizbe Logo" fill className="object-contain drop-shadow-xl" />
              </div>
            </div>
          </div>

          {/* Story */}
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-pink-200/50 mb-24 transition-all hover:border-orange-300/70 hover:shadow-lg duration-300">
            <h2 className="text-3xl mb-6 text-gray-800">Our Story</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              WIZBE was founded by a neuroscientist and a designer with a shared frustration: traditional nootropics
              required water, took time to absorb, and felt outdated.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Years of research, countless iterations, and collaboration with leading cognitive scientists led to Genius
              Strips—a breakthrough format that's faster, smarter, and designed for modern life.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Today, thousands of ambitious individuals across the globe use WIZBE to unlock their cognitive potential.
              We're just getting started.
            </p>
          </div>

          {/* Values */}
          <div className="mb-24">
            <h2 className="text-3xl text-center mb-12 text-gray-800">Our Values</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-pink-200/50 hover:border-orange-300/50 transition-all hover:translate-y-[-8px] hover:shadow-xl duration-300 group"
                >
                  <value.icon className="w-10 h-10 text-orange-400 mb-4 transition-transform group-hover:scale-110 group-hover:rotate-6 duration-300" />
                  <h3 className="text-xl mb-3 text-gray-800">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Impact Stats */}
          <div className="text-center">
            <h2 className="text-3xl mb-12 text-gray-800">Our Impact</h2>
            <div className="grid sm:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-pink-100/50 to-yellow-100/50 rounded-2xl p-8 border border-pink-200/50 transition-all hover:scale-105 hover:shadow-xl duration-300"
                >
                  <div className="text-5xl text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 mb-2 transition-transform hover:scale-110 duration-300">
                    {stat.value}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-20">
            <Link
              href="/shop"
              className="inline-block cta-button bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 text-gray-900 px-12 py-5 rounded-full text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-pink-300/50"
            >
              Experience Wizbe
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
