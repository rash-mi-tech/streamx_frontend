"use client"

import type React from "react"
import { useState } from "react"
import { LoadingScreen } from "./loading-screen"
import { StreamXWordmark } from "@/components/streamx-wordmark"

interface SignInPageProps {
  onSignIn: () => void
}

export function SignInPage({ onSignIn }: SignInPageProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
  }

  const handleLoadingComplete = () => {
    onSignIn()
  }

  if (isLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: `url('/storybook-hero-background.png')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />

      {/* Logo */}
      <div className="absolute top-8 left-8">
        <h1>
          <StreamXWordmark className="text-3xl" />
        </h1>
      </div>

      {/* Sign In Form */}
      <div className="relative z-10 bg-black/80 backdrop-blur-sm p-8 rounded-lg w-full max-w-md mx-4">
        <h2 className="text-white text-3xl font-bold mb-8">Sign In</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="email"
              placeholder="Email or phone number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 bg-gray-800 text-white rounded border border-gray-600 focus:border-red-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 bg-gray-800 text-white rounded border border-gray-600 focus:border-red-500 focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded transition-colors"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-400">
            New to StreamX?{" "}
            <button onClick={onSignIn} className="text-white hover:underline">
              Sign up now
            </button>
          </p>
        </div>

        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">This is a demo app. Use any email and password to sign in.</p>
        </div>
      </div>
    </div>
  )
}
