"use client"

import { useEffect } from "react"
import { initializeDemoUser } from "@/lib/auth"

export function AuthInitializer() {
  useEffect(() => {
    // Initialize demo user on app startup
    initializeDemoUser()
  }, [])

  return null
}
