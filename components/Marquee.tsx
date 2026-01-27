"use client"

import { useEffect, useRef, useState } from "react"

export default function Marquee() {
  const marqueeRef = useRef<HTMLDivElement>(null)
  const [scrollSpeed, setScrollSpeed] = useState(1)

  useEffect(() => {
    let lastScroll = window.scrollY

    const handleScroll = () => {
      const currentScroll = window.scrollY
      const direction = currentScroll > lastScroll ? 1.3 : 0.7
      setScrollSpeed(direction)
      lastScroll = currentScroll
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const marqueeText = "NO PILLS • NO WATER • INSTANT • POCKET READY • SCIENCE-LED •"
  const repeatedText = Array(10).fill(marqueeText).join(" ")

  return (
    <div className="relative bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 py-8 overflow-hidden border-y-4 border-yellow-300/30">
      <div
        ref={marqueeRef}
        className="marquee-content whitespace-nowrap text-3xl md:text-5xl font-bold text-gray-900"
        style={{
          animationDuration: `${80 / scrollSpeed}s`,
        }}
      >
        {repeatedText}
      </div>
    </div>
  )
}
