"use client"

import { useEffect, useState } from "react"
import { StreamXWordmark } from "@/components/streamx-wordmark"

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Start the zoom animation after a brief delay
    const timer = setTimeout(() => {
      setIsVisible(false)
      // Wait for animation to complete before calling onComplete
      setTimeout(onComplete, 800)
    }, 1500)

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 z-50 bg-black flex items-center justify-center transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-150"
      }`}
    >
      <div
        className={`transition-all duration-1000 ease-out ${
          isVisible ? "scale-100 opacity-100" : "scale-300 opacity-0"
        }`}
      >
        <div className="text-center">
          <div className="animate-pulse">
            <StreamXWordmark className="text-6xl md:text-8xl" />
          </div>
          <p className="text-2xl md:text-3xl text-white mt-2 font-light">Stream and Chill</p>
        </div>
      </div>

      {/* Subtle loading indicator */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
          <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
          <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
        </div>
      </div>
    </div>
  )
}
