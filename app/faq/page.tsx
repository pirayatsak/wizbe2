"use client"

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqCategories = [
  {
    title: "Product",
    questions: [
      {
        question: "What are Genius Strips made of?",
        answer:
          "Genius Strips are made from a proprietary blend of nootropic compounds, natural flavors, and a plant-based dissolvable film. All ingredients are carefully sourced and tested for purity.",
      },
      {
        question: "Are Genius Strips safe?",
        answer:
          "Yes, Genius Strips are manufactured in FDA-registered facilities following GMP guidelines. All ingredients are GRAS (Generally Recognized as Safe) and third-party tested.",
      },
      {
        question: "What flavors are available?",
        answer: "We currently offer a refreshing mint flavor that's designed to be pleasant and leave no aftertaste.",
      },
      {
        question: "How long is shelf life?",
        answer:
          "Genius Strips have a shelf life of 24 months when stored in a cool, dry place away from direct sunlight.",
      },
    ],
  },
  {
    title: "Usage",
    questions: [
      {
        question: "How do I take Genius Strips?",
        answer:
          "Simply place one strip on your tongue and let it dissolve. No water needed. The strip will dissolve within seconds.",
      },
      {
        question: "When should I take it?",
        answer:
          "Take a Genius Strip whenever you need enhanced focus and mental clarity. Popular times include morning routines, before important meetings, or during study sessions.",
      },
      {
        question: "Can I take it with food?",
        answer: "Yes, Genius Strips work effectively whether taken on an empty stomach or with food.",
      },
      {
        question: "How often can I take it?",
        answer: "Most users take 1-2 strips per day. We recommend not exceeding 3 strips in a 24-hour period.",
      },
    ],
  },
  {
    title: "Shipping & Returns",
    questions: [
      {
        question: "Where do you ship?",
        answer:
          "We currently ship to the United States, Canada, and select European countries. We're expanding to more regions soon.",
      },
      {
        question: "How long does shipping take?",
        answer:
          "Standard shipping takes 3-5 business days within the US. International shipping typically takes 7-14 business days.",
      },
      {
        question: "What's your return policy?",
        answer:
          "We offer a 30-day satisfaction guarantee. If you're not completely satisfied, contact us for a full refund.",
      },
      {
        question: "Is my order tracked?",
        answer: "Yes, all orders include tracking. You'll receive a tracking number via email once your order ships.",
      },
    ],
  },
  {
    title: "Safety & Health",
    questions: [
      {
        question: "Are there any side effects?",
        answer:
          "Genius Strips are generally well-tolerated. Some users may experience mild effects similar to caffeine. If you experience any adverse effects, discontinue use and consult a healthcare provider.",
      },
      {
        question: "Is this a drug?",
        answer:
          "No, Genius Strips are a dietary supplement, not a drug. They are not intended to diagnose, treat, cure, or prevent any disease.",
      },
      {
        question: "Can I take it with other supplements?",
        answer:
          "While Genius Strips are safe for most people, we recommend consulting with a healthcare provider if you're taking other supplements or medications.",
      },
      {
        question: "Who should not take Genius Strips?",
        answer:
          "Genius Strips are not recommended for pregnant or nursing women, individuals under 18, or those with caffeine sensitivity. Always consult a healthcare provider if you have any medical conditions.",
      },
    ],
  },
]

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-gray-200 last:border-0 transition-colors hover:bg-pink-50/30 px-2 -mx-2 rounded-lg">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex items-center justify-between text-left hover:text-teal-600 transition-colors group"
      >
        <span className="pr-4 text-gray-800">{question}</span>
        <ChevronDown
          className={`w-5 h-5 flex-shrink-0 transition-all text-gray-600 group-hover:text-teal-600 ${isOpen ? "rotate-180 scale-110" : ""}`}
        />
      </button>
      {isOpen && <div className="pb-5 text-gray-600 leading-relaxed animate-in fade-in duration-200">{answer}</div>}
    </div>
  )
}

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-orange-50 to-yellow-100 text-gray-900">
      <Header />

      <main className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl mb-6 transition-transform hover:scale-105 duration-300 cursor-default">
              Frequently Asked{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300">
                Questions
              </span>
            </h1>
            <p className="text-xl text-gray-600 transition-opacity hover:opacity-80 duration-300">
              Everything you need to know about Genius Strips.
            </p>
          </div>

          {/* FAQ Categories */}
          <div className="space-y-12">
            {faqCategories.map((category, index) => (
              <div key={index}>
                <h2 className="text-2xl mb-6 text-orange-500 transition-transform hover:translate-x-2 duration-300">
                  {category.title}
                </h2>
                <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-pink-200/50 px-6 transition-all hover:border-orange-300/70 hover:shadow-lg duration-300">
                  {category.questions.map((item, qIndex) => (
                    <FAQItem key={qIndex} question={item.question} answer={item.answer} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
