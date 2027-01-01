"use client"

import { useState } from "react"
import { Browse } from "@/components/browse"
import { LoadingScreen } from "@/components/loading-screen"
import { SignInPage } from "@/components/sign-in-page"

export default function HomePage() {
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const [isSignedIn, setIsSignedIn] = useState(false)

  const handleSignOut = () => {
    setIsSignedIn(false)
    setIsInitialLoading(true)
  }

  if (isInitialLoading) {
    return <LoadingScreen onComplete={() => setIsInitialLoading(false)} />
  }

  if (!isSignedIn) {
    return <SignInPage onSignIn={() => setIsSignedIn(true)} />
  }

  return <Browse onSignOut={handleSignOut} />
}
