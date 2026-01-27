"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const hasSeenPreloader = sessionStorage.getItem("preloaderSeen")

    if (!hasSeenPreloader) {
      setIsVisible(true)
      sessionStorage.setItem("preloaderSeen", "true")
      const timer = setTimeout(() => {
        setIsLoading(false)
      }, 3000)
      return () => clearTimeout(timer)
    } else {
      setIsVisible(false)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center transition-opacity duration-1000 ${
        isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      style={{
        background: "linear-gradient(135deg, #f5f5f0 0%, #e8e8e0 50%, #d4d4c8 100%)",
      }}
    >
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-pink-200 via-orange-200 to-yellow-200 rounded-full opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative flex flex-col items-center gap-12">
        <div className="relative">
          <div className="relative w-40 h-40 flex items-center justify-center">
            {/* Animated glow rings */}
            <div
              className="absolute inset-0 rounded-full opacity-20 blur-3xl animate-pulse"
              style={{
                background: "radial-gradient(circle, #E8C547 0%, transparent 70%)",
                animationDuration: "2s",
              }}
            />
            <div
              className="absolute -inset-4 rounded-full opacity-30 blur-2xl animate-pulse"
              style={{
                background: "radial-gradient(circle, #E89B8B 0%, transparent 70%)",
                animationDuration: "1.5s",
              }}
            />

            <div className="absolute inset-0">
              <div
                className="w-full h-full rounded-full flex items-center justify-center"
                style={{
                  background: "conic-gradient(from 0deg, #E0B4D4, #E89B8B, #D4A574, #E8C547, #E0B4D4)",
                  animation: "spin 4s linear infinite",
                }}
              />
            </div>

            {/* Neon W Logo */}
            <div className="relative z-10 w-24 h-24 animate-pulse" style={{ animationDuration: "2s" }}>
              <Image
                src="/images/w-logo-neon.png"
                alt="Wizbe Logo"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>

        <div className="text-center space-y-4">
          <h1
            className="text-6xl md:text-7xl font-bold tracking-[0.4em] bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(90deg, #E0B4D4, #E89B8B, #D4A574, #E8C547)",
              backgroundSize: "200% 100%",
              animation: "shimmer 3s ease-in-out infinite",
            }}
          >
            WIZBE
          </h1>
          <p
            className="text-gray-600 text-xl md:text-2xl font-light tracking-wider animate-pulse"
            style={{ animationDuration: "2s" }}
          >
            Focus In Seconds
          </p>

          {/* Loading bar */}
          <div className="w-64 h-1.5 bg-gray-300/30 rounded-full overflow-hidden mx-auto mt-6">
            <div
              className="h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, #E0B4D4, #E89B8B, #D4A574, #E8C547)",
                animation: "loading 3s ease-out",
              }}
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.4;
          }
          50% {
            transform: translateY(-30px) translateX(15px);
            opacity: 0.8;
          }
        }
        @keyframes shimmer {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        @keyframes loading {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  )
}
