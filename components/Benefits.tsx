"use client"

import { Brain, Zap, Clock, Award } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Benefits() {
  const benefits = [
    {
      icon: Brain,
      title: "Enhanced Focus",
      description: "Lock in and eliminate distractions",
    },
    {
      icon: Zap,
      title: "Instant Action",
      description: "No waiting, no hassle",
    },
    {
      icon: Clock,
      title: "On-the-Go",
      description: "Perfect for busy lifestyles",
    },
    {
      icon: Award,
      title: "Science-Backed",
      description: "Formulated by experts",
    },
  ]

  return (
    <section
      id="benefits"
      className="py-20 px-4 bg-gradient-to-br from-pink-100 via-orange-50 to-yellow-100 pb-32 lg:pb-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 items-center mb-16 max-w-6xl mx-auto">
          <div className="relative w-full aspect-[3/4] max-w-md mx-auto lg:mx-0">
            <Image
              src="/images/genius-strips-single-box.jpg"
              alt="Wizbe Genius Strips - Cognitive Performance Oral Strips"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain"
              priority
            />
          </div>

          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h3 className="text-3xl md:text-4xl text-gray-900 mb-4">Genius Strips Focus</h3>
            <p className="text-lg text-gray-700 font-light mb-4">
              Experience enhanced mental clarity and sustained focus with our scientifically formulated oral strips.
            </p>
            <ul className="text-gray-600 font-light space-y-2 mb-6">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                Fast-acting sublingual delivery
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                Natural nootropic ingredients
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                No caffeine crash
              </li>
            </ul>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 text-gray-900 text-lg hover:opacity-90 transition-opacity hover:scale-105 hover:shadow-xl hover:-translate-y-1"
            >
              Buy Now
            </Link>
          </div>
        </div>

        <h2 className="text-4xl md:text-6xl text-gray-900 text-center mb-16">Why Genius Strips?</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="p-8 rounded-3xl bg-white/50 backdrop-blur-sm border border-pink-200/50 transition-all duration-300 hover:scale-105 hover:shadow-lg group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                  <Icon className="w-7 h-7 text-gray-900" />
                </div>
                <h3 className="text-2xl text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-lg text-gray-700 font-light">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
