import { Beaker, Leaf, Zap, Shield } from "lucide-react"

export default function ProductInfo() {
  const features = [
    {
      icon: Beaker,
      title: "Lab Formulated",
      description:
        "Scientifically developed blend of proven nootropic ingredients for sustained focus and mental clarity.",
    },
    {
      icon: Leaf,
      title: "Natural & Clean",
      description: "No artificial additives, preservatives, or unnecessary fillers. Just pure, effective ingredients.",
    },
    {
      icon: Zap,
      title: "Fast Acting",
      description: "Ultra-thin strips dissolve in seconds. Feel the effects in 10-15 minutes.",
    },
    {
      icon: Shield,
      title: "Tested & Verified",
      description: "Third-party tested for purity and potency. Safety and quality guaranteed.",
    },
  ]

  return (
    <section id="product" className="py-24 px-4 bg-gradient-to-br from-pink-100 via-orange-50 to-yellow-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl text-gray-900 mb-6">Genius Strips Explained</h2>
          <p className="text-xl text-gray-700 font-light max-w-2xl mx-auto">
            Purpose-built for modern minds. Designed for people who demand performance without compromise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-white border-2 border-pink-200 hover:border-orange-300 transition-all duration-300 hover:shadow-xl hover:shadow-pink-100"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-700 font-light leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>

        <div className="bg-white rounded-3xl p-12 border-2 border-pink-200">
          <h3 className="text-3xl text-gray-900 mb-8">What's Inside?</h3>
          <div className="max-w-2xl mx-auto">
            <div className="border-l-4 border-pink-300 pl-8 py-6">
              <p className="text-sm font-semibold text-orange-500 mb-3">KEY INGREDIENT</p>
              <p className="text-3xl font-bold text-gray-900 mb-4">ZynamiteS</p>
              <p className="text-lg text-gray-700 font-light leading-relaxed">
                A clinically studied, plant-based ingredient derived from mango leaves that supports cognitive
                performance, mental energy, and sustained focus. ZynamiteS works naturally with your body to enhance
                alertness and concentration without the crash associated with caffeine.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-8">
            <p className="text-5xl text-transparent bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 bg-clip-text mb-2">
              1-2s
            </p>
            <p className="text-gray-700 font-light">Dissolution time</p>
          </div>
          <div className="text-center p-8">
            <p className="text-5xl text-transparent bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 bg-clip-text mb-2">
              10-15m
            </p>
            <p className="text-gray-700 font-light">Time to peak effect</p>
          </div>
          <div className="text-center p-8">
            <p className="text-5xl text-transparent bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 bg-clip-text mb-2">
              4-6h
            </p>
            <p className="text-gray-700 font-light">Duration of focus</p>
          </div>
        </div>
      </div>
    </section>
  )
}
