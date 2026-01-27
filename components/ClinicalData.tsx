"use client"

import { Check } from "lucide-react"
import Image from "next/image"

const singleDoseData = [
  { metric: "Focused Attention", placebo: 42, MNG: 47 },
  { metric: "Sustained Attention", placebo: 62, MNG: 64 },
  { metric: "Long-term Memory", placebo: 52, MNG: 55 },
  { metric: "Mental Speed", placebo: 0, MNG: 5 },
]

const sevenDayData = [
  { metric: "Focused Attention", value: 16 },
  { metric: "Working Memory", value: 19 },
  { metric: "Mental Speed", value: 21 },
  { metric: "Long-term Memory", value: 32 },
  { metric: "Sustained Attention", value: 37 },
]

const bioavailabilityData = [
  { name: "Regular Mango Leaf Extract", value: 35 },
  { name: "Zynamite® S", value: 85 },
]

export default function ClinicalData() {
  return (
    <div className="py-20 bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
            Clinically Proven{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-400">
              Results
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Rigorous double-blind, placebo-controlled studies demonstrate significant cognitive improvements with
            mangiferin supplementation.
          </p>
        </div>

        {/* Bioavailability Comparison */}
        <div className="mb-20">
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-orange-200 shadow-lg">
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Regular extract bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-base font-medium text-gray-700">Regular Mango Leaf Extract</span>
                  <span className="text-xl font-semibold text-gray-700">35%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-12">
                  <div className="bg-gray-400 h-12 rounded-full transition-all duration-500" style={{ width: "35%" }} />
                </div>
              </div>

              {/* Zynamite bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-base font-medium text-gray-900">Zynamite® S</span>
                  <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-400">
                    85%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-12">
                  <div
                    className="bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-400 h-12 rounded-full shadow-lg transition-all duration-500"
                    style={{ width: "85%" }}
                  />
                </div>
              </div>

              <p className="text-sm text-gray-600 text-center mt-4">Data adapted from Ref. 10</p>
            </div>
          </div>
        </div>

        {/* Mangiferin Mechanism */}
        <div className="mb-20">
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-orange-200">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl mb-6 font-bold">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400">
                    Mangiferin Increases Cognition via Reducing Dopamine Breakdown
                  </span>
                </h3>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Research indicates that mangiferin enhances dopamine signaling in the brain by inhibiting
                  Catechol-O-methyltransferase (COMT), an enzyme responsible for breaking down neurotransmitters such as
                  dopamine and norepinephrine.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  These neurotransmitters play a critical role in supporting attention, cognition, and memory. By
                  suppressing COMT activity, mangiferin helps sustain higher levels of these key neurotransmitters,
                  thereby promoting improved cognitive function.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Moreover, mangiferin can also offer neuroprotective effects by reducing oxidative stress.
                </p>
                <p className="text-sm text-gray-500 mt-4 italic">Figure adapted from ref. 4</p>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-pink-300/20 via-orange-200/20 to-yellow-300/20 rounded-3xl blur-xl"></div>
                <Image
                  src="/images/comt-diagram.png"
                  alt="COMT enzyme mechanism showing dopamine breakdown in synaptic cleft"
                  width={600}
                  height={600}
                  className="relative rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Single Dose Study */}
        <div className="mb-20">
          <div className="bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 rounded-3xl p-8 md:p-12 border border-orange-200">
            <div className="mb-8">
              <h3 className="text-3xl mb-4 text-gray-900">
                Instant Benefits of Mangiferin on Cognitive Performance After a Single Dose
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                A landmark double-blind, placebo-controlled crossover study involving 70 healthy adults (ages 18-45)
                demonstrated significant cognitive benefits from a single 300 mg dose of mango leaf extract standardized
                to {">"}60% mangiferin (MNG). These improvements were observed within 30 minutes of consumption and
                lasted for at least five hours. Another clinical study of 16 subjects reported MNG promotes mental speed
                by about 10% within an hour of consumption.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-6">
              {singleDoseData.map((item) => (
                <div key={item.metric} className="bg-white/70 rounded-xl p-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-6 text-center">{item.metric}</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Placebo</span>
                        <span className="text-sm font-semibold text-gray-700">{item.placebo}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-8">
                        <div
                          className="bg-gray-400 h-8 rounded-full flex items-center justify-end pr-3"
                          style={{ width: `${(item.placebo / 70) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">MNG</span>
                        <span className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">
                          {item.MNG}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-8">
                        <div
                          className="bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-400 h-8 rounded-full flex items-center justify-end pr-3"
                          style={{ width: `${(item.MNG / 70) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <p className="text-center text-sm font-semibold text-orange-600 mt-4">*</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 text-center">
              Left three panels are adapted from ref. 2, right panel is adapted from ref. 4. *Statistically significant
              difference with respect to placebo (P {"<"}0.05)
            </p>
          </div>
        </div>

        {/* 7 Day Study */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50 rounded-3xl p-8 md:p-12 border border-pink-200">
            <div className="mb-8">
              <h3 className="text-3xl mb-4 text-gray-900">
                Benefits of Mangiferin on Cognitive Performance After Only 7 Days of Use
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Another double-blind, placebo-controlled clinical study involving 60 healthy adults found that daily
                supplementation with 300 mg of mango leaf extract (standardized to {">"}60% MNG) for seven days led to a
                significant improvement in mental focus and speed, as well as working and long-term memory. Remarkably,
                this treatment increased ability to sustain attention on cognitive tasks by more than 35%.
              </p>
            </div>
            <div className="bg-white/70 rounded-xl p-8">
              <div className="space-y-6">
                {sevenDayData.map((item) => (
                  <div key={item.metric}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 w-48">{item.metric}</span>
                      <span className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">
                        {item.value}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-8">
                      <div
                        className="bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-400 h-8 rounded-full transition-all duration-500"
                        style={{ width: `${(item.value / 40) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-center gap-2">
                <div className="w-4 h-4 bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-400 rounded"></div>
                <span className="text-sm text-gray-700">MNG</span>
                <span className="text-sm text-gray-500 ml-4">% change from baseline</span>
              </div>
              <p className="text-center text-sm font-semibold text-orange-600 mt-4">
                * All improvements statistically significant
              </p>
            </div>
            <p className="text-sm text-gray-600 mt-4 text-center">
              Figure adapted from ref. 5. *Statistically significant difference with respect to placebo (P {"<"}0.05)
            </p>
          </div>
        </div>

        {/* Key Findings Summary */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-orange-200">
          <h3 className="text-2xl mb-6 text-center text-gray-900">Key Clinical Findings</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-gray-800 font-semibold">Effects within 30 minutes</p>
                <p className="text-gray-600 text-sm">Rapid onset of cognitive benefits</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-gray-800 font-semibold">5+ hours duration</p>
                <p className="text-gray-600 text-sm">Sustained cognitive enhancement</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-gray-800 font-semibold">10% faster mental speed</p>
                <p className="text-gray-600 text-sm">Within one hour of consumption</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-gray-800 font-semibold">37% better sustained attention</p>
                <p className="text-gray-600 text-sm">After just 7 days of use</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-gray-800 font-semibold">32% improved long-term memory</p>
                <p className="text-gray-600 text-sm">Significant memory enhancement</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-gray-800 font-semibold">Double-blind studies</p>
                <p className="text-gray-600 text-sm">Placebo-controlled validation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
