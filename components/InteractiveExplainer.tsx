"use client"

import { useEffect, useRef, useState } from "react"
import { Package, Hand, Sparkles, Zap } from "lucide-react"
import Link from "next/link"

export default function InteractiveExplainer() {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const scrollProgress = entry.intersectionRatio
            const step = Math.min(Math.floor(scrollProgress * 4), 3)
            setActiveStep(step)
          }
        })
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      icon: Package,
      title: "Open",
      description: "Tear open the sleek pouch",
    },
    {
      icon: Hand,
      title: "Place",
      description: "Put strip on your tongue",
    },
    {
      icon: Sparkles,
      title: "Dissolve",
      description: "Melts in seconds",
    },
    {
      icon: Zap,
      title: "Go",
      description: "Feel the focus kick in",
    },
  ]

  return (
    <section
      id="how"
      ref={sectionRef}
      className="relative py-32 px-4 bg-gradient-to-br from-gray-900 via-pink-900 to-orange-900 overflow-hidden min-h-screen flex items-center"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-pink-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-300 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        <h2 className="text-5xl md:text-7xl text-white text-center mb-20">How It Works</h2>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = index <= activeStep

            return (
              <div
                key={index}
                className={`
                  relative p-8 rounded-3xl border-2 transition-all duration-700
                  ${
                    isActive
                      ? "bg-gradient-to-br from-pink-300/10 via-orange-200/10 to-yellow-300/10 border-orange-300/50 scale-100 opacity-100"
                      : "bg-white/5 border-white/10 scale-95 opacity-40"
                  }
                `}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div
                  className={`
                  w-16 h-16 rounded-2xl mb-6 flex items-center justify-center transition-all duration-500
                  ${isActive ? "bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300" : "bg-white/10"}
                `}
                >
                  <Icon className={`w-8 h-8 ${isActive ? "text-gray-900" : "text-white/50"}`} />
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-semibold text-orange-300">STEP {index + 1}</div>
                  <h3 className="text-3xl text-white">{step.title}</h3>
                  <p className="text-lg text-white/70 font-light">{step.description}</p>
                </div>

                {isActive && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 rounded-full animate-ping"></div>
                )}
              </div>
            )
          })}
        </div>

        <div className="text-center mt-20">
          <p className="text-2xl text-white/80 font-light mb-8">Ready in seconds. Works anywhere.</p>
          <Link
            href="/shop"
            className="inline-block cta-button bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 text-gray-900 px-12 py-5 rounded-full text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-pink-300/50"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  )
}
