import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Package, Zap, Sparkles, Rocket } from "lucide-react"
import type { Metadata } from "next"

const steps = [
  {
    number: "01",
    title: "Open Your Strip",
    description:
      "Remove a single Genius Strip from our pocket-ready packaging. It's designed to be portable and convenient.",
    features: [
      "Discreet packaging fits in any pocket or bag",
      "Each strip is individually sealed for freshness",
      "Shelf-stable and travel-friendly",
    ],
    icon: Package,
  },
  {
    number: "02",
    title: "Place on Your Tongue",
    description: "Simply place the ultra-thin strip on your tongue. No water needed. No swallowing required.",
    features: [
      "Sits comfortably on the tongue or inner cheek",
      "Begins dissolving immediately upon contact",
      "Pleasant flavor profile designed for your enjoyment",
    ],
    icon: Zap,
  },
  {
    number: "03",
    title: "Experience Instant Dissolution",
    description:
      "Watch as the strip dissolves completely within seconds, delivering nutrients directly through oral membranes.",
    features: [
      "Rapid absorption for faster results",
      "Bioavailable format maximizes effectiveness",
      "No aftertaste or residue",
    ],
    icon: Sparkles,
  },
  {
    number: "04",
    title: "Go Perform",
    description: "Feel the boost. Focus returns. Clarity arrives. You're ready to tackle anything.",
    features: [
      "Noticeable mental clarity within minutes",
      "Sustained focus for hours without crash",
      "Ready for your next challenge",
    ],
    icon: Rocket,
  },
]

const faqs = [
  {
    question: "How long does it take to feel the effects?",
    answer: "Most users report noticing increased clarity and focus within 5-15 minutes of taking a Genius Strip.",
  },
  {
    question: "Can I take it with food or water?",
    answer: "Yes, Genius Strips work on an empty stomach or with food. Water is optional—no water required to use.",
  },
  {
    question: "How long do the effects last?",
    answer: "Effects typically last 4-6 hours, depending on individual metabolism and lifestyle factors.",
  },
  {
    question: "Can I take more than one per day?",
    answer: "Yes, many users take 1-2 strips daily. Consult with a healthcare professional for personalized guidance.",
  },
]

export const metadata: Metadata = {
  title: "How Genius Strips Work - 4 Simple Steps",
  description:
    "Discover how Wizbe Genius Strips deliver instant cognitive performance. Simply place on tongue, experience rapid dissolution, and feel enhanced focus within minutes. No water needed.",
  openGraph: {
    title: "How It Works | Wizbe Genius Strips",
    description: "A simple 4-step process to instant cognitive performance enhancement.",
    images: ["/images/wizbee-3d-box-hero.png"],
  },
}

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-orange-50 to-yellow-100 text-gray-900">
      <Header />

      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Hero Section */}
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-6xl mb-6 transition-transform hover:scale-105 duration-300 cursor-default">
              How Genius Strips{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300">
                Work
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto transition-opacity hover:opacity-80 duration-300">
              A simple 4-step process to instant cognitive performance.
            </p>
          </div>

          {/* Steps */}
          <div className="space-y-16 mb-24">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center group`}
              >
                <div className="flex-1 transition-transform hover:translate-x-2 duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-6xl text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 transition-transform group-hover:scale-110 duration-300">
                      {step.number}
                    </span>
                    <step.icon className="w-8 h-8 text-orange-400 transition-all group-hover:scale-125 group-hover:rotate-12 duration-300" />
                  </div>
                  <h2 className="text-3xl mb-4 text-gray-800">{step.title}</h2>
                  <p className="text-gray-600 text-lg mb-6">{step.description}</p>
                  <ul className="space-y-3">
                    {step.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 transition-transform hover:translate-x-2 duration-200"
                      >
                        <div className="w-2 h-2 rounded-full bg-teal-500 mt-2 flex-shrink-0 transition-transform hover:scale-150 duration-200" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="w-48 h-48 rounded-3xl bg-gradient-to-br from-pink-200 to-yellow-200 border border-pink-200/50 flex items-center justify-center shadow-lg transition-all hover:scale-110 hover:rotate-6 hover:shadow-2xl duration-500 group/icon">
                    <step.icon className="w-24 h-24 text-orange-300 transition-all group-hover/icon:scale-110 duration-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Common Questions */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl text-center mb-12 text-gray-800">Common Questions</h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-pink-200/50 transition-all hover:border-orange-300/70 hover:shadow-lg hover:translate-y-[-4px] duration-300"
                >
                  <h3 className="text-lg mb-3 text-gray-800">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
