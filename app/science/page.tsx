import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Lightbulb, Shield, Users, BookOpen, TestTube, Microscope, Check, Brain, Zap, Clock } from "lucide-react"
import type { Metadata } from "next"
import ClinicalData from "@/components/ClinicalData"
import Link from "next/link"

const pillars = [
  {
    title: "Innovation",
    subtitle: "Science-Led Approach",
    description:
      "WIZBE Genius Strips are formulated based on cutting-edge nootropic research. Our ultra-thin dissolvable format maximizes bioavailability and absorption speed compared to traditional pill formulations. Each strip contains clinically-studied ingredients designed to support focus, mental clarity, and cognitive performance.",
    icon: Lightbulb,
  },
  {
    title: "Reliability",
    subtitle: "Quality Standards",
    description:
      "Every batch is manufactured in FDA-registered facilities following strict GMP guidelines. We maintain rigorous quality control at every step, from ingredient sourcing to final packaging.",
    icon: Shield,
  },
  {
    title: "Community",
    subtitle: "Impact & Vision",
    description:
      "We're building a community of high-performers who demand more from their cognitive support. Our vision is to make premium brain nutrition accessible to everyone.",
    icon: Users,
  },
]

const researchSteps = [
  {
    number: "1",
    title: "Peer-Reviewed Studies",
    description: "All key ingredients backed by published research in cognitive neuroscience journals",
    icon: BookOpen,
  },
  {
    number: "2",
    title: "Independent Testing",
    description: "Third-party lab verification ensures purity, potency, and safety standards",
    icon: TestTube,
  },
  {
    number: "3",
    title: "Continuous Innovation",
    description: "We partner with leading universities to explore frontiers in brain performance",
    icon: Microscope,
  },
]

const founders = [
  {
    image: "/images/piraye-hanim.png",
    initials: "PA",
    name: "Piray Atsak, PhD, MSc",
    role: "Co-founder & Chief Science Officer",
    expertise: "Neuroscience",
    bio: "Leading neuroscientist with 15+ years of research in cognitive performance and neural optimization.",
  },
  {
    image: "/images/yigit-bey.png",
    initials: "YE",
    name: "Yigit Eygi, MA",
    role: "Co-founder & Chief Design Officer",
    expertise: "Design & Media",
    bio: "Design visionary transforming complex science into intuitive, beautiful consumer experiences.",
  },
]

const productFeatures = {
  left: [
    "Clinically Studied Ingredients",
    "FDA-Registered Facilities",
    "GMP Certified Production",
    "Third-Party Lab Tested",
  ],
  right: ["100% Drug-Free Formula", "No Artificial Colors", "Vegan Friendly", "Non-GMO Ingredients"],
}

const faqs = [
  {
    question: "What is Zynamite® S?",
    answer:
      "Zynamite® S is a water-soluble formulation of mango leaf extract that enhances the bioavailability of magniferin.",
  },
  {
    question: "How does Zynamite® S improve cognitive performance?",
    answer:
      "Zynamite® S acts synergistically with caffeine to enhance neurotransmitter modulation, providing improved attention, alertness, and mental processing speed.",
  },
  {
    question: "Is Zynamite® S safe?",
    answer: "Yes, Zynamite® S is third-party lab tested for purity, potency, and safety standards.",
  },
  {
    question: "What are the benefits of using Wizbe Genius Strips?",
    answer:
      "Wizbe Genius Strips offer enhanced cognitive performance, focus, and mental clarity without jitters or dependency.",
  },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
}

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Wizbe Genius Strips",
  description: "Ultra-thin oral strips with Zynamite® S mangiferin for enhanced cognitive performance and focus.",
  brand: { "@type": "Brand", name: "Wizbe" },
  images: ["/images/genius-strips-box-pink.png"],
  offers: {
    "@type": "Offer",
    price: "19.99",
    priceCurrency: "USD",
  },
}

export const metadata: Metadata = {
  title: "The Science Behind Wizbe Genius Strips",
  description:
    "Learn about the rigorous research and clinically-studied ingredients behind Wizbe Genius Strips. FDA-registered facilities, GMP certified, and third-party lab tested for purity and potency.",
  openGraph: {
    title: "Science & Research | Wizbe Genius Strips",
    description: "Discover the science-backed formulation and research behind our nootropic strips.",
    images: ["/images/wizbee-single-box-hero.png"],
  },
}

export default function SciencePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-orange-50 to-yellow-100 text-gray-900">
      <Header />

      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Hero Section */}
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-6xl mb-6 transition-all duration-300 hover:scale-105 cursor-default">
              The Science Behind{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 inline-block transition-transform duration-300 hover:scale-110">
                WIZBE
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Rigorous research, premium ingredients, and a commitment to cognitive excellence.
            </p>
          </div>

          {/* Zynamite Bioavailability Section */}
          <div className="mb-24">
            <div className="bg-gradient-to-br from-yellow-100 via-orange-50 to-pink-100 rounded-3xl p-12 border border-orange-200">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left: Mango illustration and bioavailability info */}
                <div>
                  <h2 className="text-4xl mb-6 text-gray-900">
                    Introducing the Most Bioavailable Magniferin in the World
                  </h2>
                  <div className="space-y-6 text-gray-700">
                    <p className="text-lg leading-relaxed">
                      Mango leaf extract's active compound, <strong>magniferin</strong>, has demonstrated remarkable
                      cognitive benefits in clinical and preclinical studies. However, its potential was long hampered
                      by poor water solubility, resulting in low bioavailability. This limitation posed a significant
                      challenge for its effective use in supplements.
                    </p>
                    <p className="text-lg leading-relaxed">
                      In March 2024, Nektium Pharma achieved a breakthrough by introducing <strong>Zynamite® S</strong>,
                      a water-soluble formulation of mango leaf extract that revolutionizes magniferin delivery.
                    </p>
                    <p className="text-lg leading-relaxed">
                      Inspired by this groundbreaking development, we embarked on creating a next-generation nootropic
                      supplement. By leveraging the enhanced bioavailability of <strong>Zynamite® S</strong>, our goal
                      is to harness the full cognitive potential of magniferin, offering a more effective, portable,
                      safe and scientifically-backed nootropic solution.
                    </p>
                  </div>
                </div>

                {/* Right: Bioavailability graph visualization */}
                <div className="relative">
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-orange-300">
                    <div className="space-y-6">
                      {/* Regular extract bar */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-700">Regular Mango Leaf Extract</span>
                          <span className="text-lg font-semibold text-gray-700">35%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-10">
                          <div
                            className="bg-gray-400 h-10 rounded-full transition-all duration-500"
                            style={{ width: "35%" }}
                          />
                        </div>
                      </div>

                      {/* Zynamite bar */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-900">Zynamite® S</span>
                          <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-400">
                            85%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-10">
                          <div
                            className="bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-400 h-10 rounded-full shadow-lg transition-all duration-500"
                            style={{ width: "85%" }}
                          />
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-center text-gray-500 mt-6">Data adapted from Ref. 10</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Zynamite Mechanism Section */}
          <div className="mb-24">
            <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-12 border border-pink-200/50">
              <h2 className="text-4xl text-center mb-4 text-gray-900">How Zynamite Works</h2>
              <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
                Zynamite is a patented, scientifically validated extract from mango leaves (Mangifera indica) that
                naturally enhances cognitive performance through multiple mechanisms of action.
              </p>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center mx-auto mb-4">
                    <Brain className="w-8 h-8 text-gray-900" />
                  </div>
                  <h3 className="text-xl mb-3 text-gray-900">Neurotransmitter Modulation</h3>
                  <p className="text-gray-600">
                    Acts synergistically with caffeine to enhance dopamine and norepinephrine activity in the central
                    nervous system, improving attention, alertness, and mental processing speed.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-gray-900" />
                  </div>
                  <h3 className="text-xl mb-3 text-gray-900">Neuroprotection</h3>
                  <p className="text-gray-600">
                    Provides therapeutic potential for managing cognitive decline in neuropsychiatric and
                    neurodegenerative disorders through antioxidant and anti-inflammatory properties.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-gray-900" />
                  </div>
                  <h3 className="text-xl mb-3 text-gray-900">Rapid Onset & Duration</h3>
                  <p className="text-gray-600">
                    Clinical studies show noticeable cognitive improvements within 30-60 minutes of consumption, with
                    sustained effects lasting at least 4-6 hours.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-pink-100/50 to-orange-100/50 rounded-2xl p-8">
                <h4 className="text-2xl mb-6 text-gray-900">Clinical Evidence & Research</h4>
                <div className="space-y-4">
                  <div className="bg-white/50 rounded-lg p-4">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      <strong>Acute Cognitive Effects:</strong> A double-blind, placebo-controlled crossover study
                      demonstrated that a polyphenol-rich leaf extract of Mangifera indica L. (Zynamite) significantly
                      improved cognitive function in healthy adults (Wightman et al., 2020).
                    </p>
                  </div>
                  <div className="bg-white/50 rounded-lg p-4">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      <strong>Enhanced Mental Performance:</strong> Research shows Zynamite (Siagalore™) effectively
                      enhances cognitive function through randomized, double-blind, placebo-controlled trials (Jayakodi
                      et al., 2024).
                    </p>
                  </div>
                  <div className="bg-white/50 rounded-lg p-4">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      <strong>Synergistic Action:</strong> Studies confirm that Mangifera indica leaf extract acts
                      synergistically with caffeine to modulate electrophysiological parameters of the rat central
                      nervous system (Dimpfel et al., 2018).
                    </p>
                  </div>
                  <div className="bg-white/50 rounded-lg p-4">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      <strong>Neuroprotective Properties:</strong> Mangiferin demonstrates therapeutic potential in
                      managing cognitive decline associated with neuropsychiatric and neurodegenerative disorders (Walia
                      et al., 2021).
                    </p>
                  </div>
                  <div className="bg-white/50 rounded-lg p-4">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      <strong>Lifestyle Disease Protection:</strong> Research indicates mangiferin acts as a natural
                      miracle bioactive compound effective against lifestyle-related health concerns (Imran et al.,
                      2017).
                    </p>
                  </div>
                  <div className="bg-white/50 rounded-lg p-4">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      <strong>Superior Bioavailability:</strong> Nanoparticle-loaded, fast-dissolving films containing
                      Zynamite demonstrate significantly augmented paroxetine bioavailability (Elsebaey et al., 2021).
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-orange-200">
                  <h5 className="text-lg mb-4 text-gray-900">Key Benefits Validated by Research:</h5>
                  <ul className="grid md:grid-cols-2 gap-3">
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">Improved reaction time and accuracy in cognitive tasks</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">Enhanced mental stamina during prolonged focus sessions</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">Natural polyphenol-rich formula with antioxidant benefits</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">Caffeine-free focus without jitters or dependency</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Product Features */}
          <div className="mb-24">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Left features */}
              <div className="space-y-4 lg:text-right order-2 lg:order-1">
                {productFeatures.left.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 lg:flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-gray-900" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Center image */}
              <div className="relative order-1 lg:order-2">
                <div className="absolute -inset-4 bg-gradient-to-br from-pink-300/20 via-orange-200/20 to-yellow-300/20 rounded-3xl blur-2xl"></div>
                <img
                  src="/images/genius-strips-box-pink.png"
                  alt="Wizbe Genius Strips - Science"
                  className="relative w-full h-auto rounded-3xl shadow-xl"
                />
              </div>

              {/* Right features */}
              <div className="space-y-4 order-3">
                {productFeatures.right.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-gray-900" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pillars */}
          <div className="grid lg:grid-cols-3 gap-8 mb-24">
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 border border-pink-200/50 hover:border-orange-300/50 transition-colors"
              >
                <pillar.icon className="w-12 h-12 text-orange-500 mb-6" />
                <div className="text-sm text-orange-500 mb-2">{pillar.title}</div>
                <h3 className="text-2xl mb-4 text-gray-900">{pillar.subtitle}</h3>
                <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>

          {/* Research Partnerships */}
          <div className="mb-24">
            <h2 className="text-3xl text-center mb-12 text-gray-900">Research Partnerships</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {researchSteps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 border border-pink-200/50 h-full">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 flex items-center justify-center text-gray-900 text-xl">
                        {step.number}
                      </div>
                      <step.icon className="w-8 h-8 text-orange-500" />
                    </div>
                    <h3 className="text-xl mb-3 text-gray-900">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Founders */}
          <div>
            <h2 className="text-3xl text-center mb-12 text-gray-900">Meet the Founders</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {founders.map((founder, index) => (
                <div key={index} className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 border border-pink-200/50">
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={founder.image || "/placeholder.svg"}
                      alt={founder.name}
                      className="w-24 h-24 rounded-full object-cover border-4 border-gradient-to-br from-pink-300 via-orange-200 to-yellow-300"
                    />
                    <div>
                      <h3 className="text-xl text-gray-900">{founder.name}</h3>
                      <p className="text-gray-500 text-sm">{founder.role}</p>
                    </div>
                  </div>
                  <div className="inline-block px-3 py-1 rounded-full bg-orange-200/30 text-orange-600 text-sm mb-4">
                    {founder.expertise}
                  </div>
                  <p className="text-gray-600">{founder.bio}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Clinical Data Section */}
          <ClinicalData />

          {/* Scientific References Section */}
          <div className="mb-24">
            <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-12 border border-pink-200/50">
              <h2 className="text-3xl text-center mb-8 text-gray-900">Scientific References</h2>
              <div className="space-y-3 text-sm text-gray-600 max-w-4xl mx-auto">
                <p>
                  <strong>1.</strong> Kevin Mcpadden, <em>You Now Have a Shorter Attention Span than a Goldfish</em>,
                  Time magazine, May 14, 2015
                </p>
                <p>
                  <strong>2.</strong> Alis Behavioral Health, 2024
                </p>
                <p>
                  <strong>3.</strong>{" "}
                  <a
                    href="https://time.com/3858309/attention-spans-goldfish/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-600 hover:text-orange-700 underline"
                  >
                    https://time.com/3858309/average-human-attention-span-statisti cs-and-facts
                  </a>
                </p>
                <p>
                  <strong>4.</strong> Wightman EL, Jackson PA, Forster J, et al. Acute Effects of a Polyphenol-Rich Leaf
                  Extract of Mangifera indica L. (Zynamite) on Cognitive Function in Healthy Adults: A Double-Blind,
                  Placebo-Controlled Crossover Study. Nutrients. 2020;12(8):2194.
                </p>
                <p>
                  <strong>5.</strong> Jayakodi S, Krishnakumar A, Dalal M, Shetty BS. Assessment of Efficacy and Safety
                  of Mangifera indica Extract (Stadice®) for Cognitive Function: A Randomized, Double-Blind,
                  Placebo-Controlled Study. Cureus. 2024 Jul 30;16(7):e65751.
                </p>
                <p>
                  <strong>6.</strong> Dimpfel W, Wiebe J, Dimpfel JW, Montales T, Gericke N. Effects of the central
                  nervous system activity of extract Mangifera indica L. J Ethnopharmacol. 2020;250:112996.
                </p>
                <p>
                  <strong>7.</strong> Dimpfel W, Gericke N, Wiebe J, Schombert L, Murillo Gómez T. Mangifera indica Leaf
                  Extract and Caffeine Act in a Synergistic Manner on Electrophysiological Parameters of Rat Central
                  Nervous System. Food and Nutrition Sciences 2018, 09: 1563-1583.
                </p>
                <p>
                  <strong>8.</strong> Walia V, Chaudhary SK, Kohrar Sethiya N. Therapeutic potential of mangiferin in
                  the treatment of various neuropsychiatric and neurodegenerative disorders. Neurochem Int. 2021
                  Feb;143:104949.
                </p>
                <p>
                  <strong>9.</strong> Imran M, Arshad MU, Butt MS, Kwon JH, Arshad MU, Sultan MT. Mangiferin: a natural
                  miracle bioactive compound against lifestyle related disorders. Lipids Health Dis. 2017 May
                  19;16(1):84.
                </p>
                <p>
                  <strong>10.</strong> Castellote-Caballero Y, Beltrán-Arranz A, Aibar-Almazán A, Carcelén-Fraile MDC,
                  Rivas-Campo Y, López-Ríos L, Vega-Morales T, González-Martín AM. Acute Supplementation of Soluble
                  Mango Leaf Extract (Zynamite®️ S) Improves Mental Performance and Mood: A Randomized, Double-Blind,
                  Placebo-Controlled Crossover Study. Pharmaceuticals (Basel). 2025 Apr 14;18(4):571. doi:
                  10.3390/ph18040571. PMID: 40284006; PMCID: PMC12030201.
                </p>
                <p>
                  <strong>11.</strong> Elsafeey, Ahmed Hassen, and Rania Moataz ElShaer. "Formulation and Development of
                  Nanoparticle-Loaded with Nanosuspension to Augment Paroxetine Bioavailability: In Vitro
                  Characterization, Ex Vivo Permeation, and Pharmacokinetic Evaluation in Healthy Human Volunteers."
                  Pharmaceutics vol. 13,11 1869. 5 Nov. 2021
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="flex justify-center py-16 bg-gradient-to-br from-pink-100 via-orange-50 to-yellow-100">
        <Link
          href="/shop"
          className="inline-block cta-button bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 text-gray-900 px-12 py-5 rounded-full text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-pink-300/50"
        >
          Try Genius Strips Now
        </Link>
      </div>

      <Footer />
    </div>
  )
}
