"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser, clearUserSession } from "@/lib/auth"
import { UserDashboard } from "@/components/user-dashboard"

export default function DashboardPage() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/auth/login")
    } else {
      setUser(currentUser)
    }
    setLoading(false)
  }, [router])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-900"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const handleLogout = () => {
    clearUserSession()
    router.push("/auth/login")
  }

  return <UserDashboard user={user} profile={user} withdrawals={[]} onLogout={handleLogout} />
}
