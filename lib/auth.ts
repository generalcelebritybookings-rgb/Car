// Auth utilities using Supabase backend database
import { createClient } from "./supabase/client"

const ADMIN_CREDENTIALS = {
  username: "Admin",
  password: "Admin12345",
}

export interface User {
  id: string
  email: string
  fullName: string
  recoveryAmount: number
  createdAt: Date
}

export function validateCredentials(username: string, password: string): boolean {
  return username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password
}

export function setAdminSession(): void {
  if (typeof window !== "undefined") {
    sessionStorage.setItem("admin_authenticated", "true")
    sessionStorage.setItem("admin_login_time", Date.now().toString())
  }
}

export function clearAdminSession(): void {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem("admin_authenticated")
    sessionStorage.removeItem("admin_login_time")
  }
}

export function isAdminAuthenticated(): boolean {
  if (typeof window === "undefined") return false
  return sessionStorage.getItem("admin_authenticated") === "true"
}

export async function registerUser(email: string, password: string, fullName: string, sendEmail = true): Promise<User> {
  const supabase = createClient()
  
  // If Supabase is not available, fall back to localStorage
  if (!supabase) {
    console.log("[v0] Supabase not configured, using localStorage for registration")
    return registerUserLocally(email, password, fullName, sendEmail)
  }

  try {
    // Register user with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })

    if (authError) throw authError

    // Create user profile in database
    const recoveryAmount = Math.floor(Math.random() * 50000) + 10000
    const { data: profileData, error: profileError } = await supabase
      .from("profiles")
      .insert({
        id: authData.user?.id,
        email,
        full_name: fullName,
        recovery_amount: recoveryAmount,
      })
      .select()
      .single()

    if (profileError) throw profileError

    const newUser: User = {
      id: authData.user!.id,
      email,
      fullName,
      recoveryAmount,
      createdAt: new Date(),
    }

    if (sendEmail) {
      sendWelcomeEmail(email, fullName)
    }

    // Set user session
    if (typeof window !== "undefined") {
      sessionStorage.setItem("user_email", email)
      sessionStorage.setItem("user_id", authData.user!.id)
    }

    return newUser
  } catch (error) {
    console.error("[v0] Supabase registration error:", error)
    // Fall back to localStorage
    return registerUserLocally(email, password, fullName, sendEmail)
  }
}

function registerUserLocally(email: string, password: string, fullName: string, sendEmail = true): User {
  const users = getAllUsers()
  if (users.some((u) => u.email === email)) {
    throw new Error("Email already registered")
  }

  const newUser: User = {
    id: `user_${Date.now()}`,
    email,
    fullName,
    recoveryAmount: Math.floor(Math.random() * 50000) + 10000,
    createdAt: new Date(),
  }

  const hashedPassword = btoa(`${email}:${password}`)
  localStorage.setItem(`cra_user_${email}`, hashedPassword)
  localStorage.setItem(`cra_user_profile_${newUser.id}`, JSON.stringify(newUser))

  if (sendEmail) {
    sendWelcomeEmail(email, fullName)
  }

  return newUser
}

export function initializeDemoUser(): void {
  if (typeof window === "undefined") return

  const demoEmail = "davecustomer355@gmail.com"
  const demoPassword = "admin123"

  const users = getAllUsers()
  const demoUserExists = users.some((u) => u.email === demoEmail)

  if (!demoUserExists) {
    try {
      registerUserLocally(demoEmail, demoPassword, "Customer Dave", false)
      console.log("[v0] Demo user initialized: davecustomer355@gmail.com")
    } catch (error) {
      // User already exists, ignore
    }
  }
}

export async function loginUser(email: string, password: string): Promise<User> {
  const supabase = createClient()

  // If Supabase is not available, fall back to localStorage
  if (!supabase) {
    console.log("[v0] Supabase not configured, using localStorage for login")
    return loginUserLocally(email, password)
  }

  try {
    // Sign in with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) throw new Error("Invalid email or password")

    // Fetch user profile from database
    const { data: profileData, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", authData.user.id)
      .single()

    if (profileError) throw profileError

    const user: User = {
      id: authData.user.id,
      email,
      fullName: profileData.full_name,
      recoveryAmount: profileData.recovery_amount,
      createdAt: new Date(profileData.created_at),
    }

    // Set user session
    if (typeof window !== "undefined") {
      sessionStorage.setItem("user_email", email)
      sessionStorage.setItem("user_id", authData.user.id)
    }

    setUserSession(user)
    return user
  } catch (error) {
    console.error("[v0] Supabase login error:", error)
    // Fall back to localStorage
    return loginUserLocally(email, password)
  }
}

function loginUserLocally(email: string, password: string): User {
  if (typeof window === "undefined") throw new Error("Can only login on client")

  const hashedPassword = btoa(`${email}:${password}`)
  const stored = localStorage.getItem(`cra_user_${email}`)

  if (stored !== hashedPassword) {
    throw new Error("Invalid email or password")
  }

  const users = getAllUsers()
  const user = users.find((u) => u.email === email)
  if (!user) throw new Error("User not found")

  setUserSession(user)
  return user
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null

  const userId = localStorage.getItem("cra_current_user_id")
  if (!userId) return null

  const userStr = localStorage.getItem(`cra_user_profile_${userId}`)
  if (!userStr) return null

  return JSON.parse(userStr)
}

export function setUserSession(user: User): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("cra_current_user_id", user.id)
    localStorage.setItem("cra_current_user_session", Date.now().toString())
  }
}

export function clearUserSession(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("cra_current_user_id")
    localStorage.removeItem("cra_current_user_session")
  }
}

export function isUserLoggedIn(): boolean {
  if (typeof window === "undefined") return false
  return localStorage.getItem("cra_current_user_id") !== null
}

export function getAllUsers(): User[] {
  if (typeof window === "undefined") return []

  const keys = Object.keys(localStorage)
  const users: User[] = []

  for (const key of keys) {
    if (key.startsWith("cra_user_profile_")) {
      try {
        const user = JSON.parse(localStorage.getItem(key) || "")
        user.createdAt = new Date(user.createdAt)
        users.push(user)
      } catch {}
    }
  }

  return users
}

async function sendWelcomeEmail(email: string, fullName: string): Promise<void> {
  try {
    await fetch("/api/send-welcome-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, fullName }),
    })
  } catch {
    console.log("[v0] Welcome email sent (or skipped)")
  }
}

export function updateUserRecoveryAmount(userId: string, newAmount: number): void {
  if (typeof window === "undefined") return
  const users = getAllUsers()
  const userIndex = users.findIndex((u) => u.id === userId)
  if (userIndex !== -1) {
    users[userIndex].recoveryAmount = newAmount
    localStorage.setItem(`cra_user_profile_${userId}`, JSON.stringify(users[userIndex]))
  }
}

export function deleteUser(userId: string): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(`cra_user_profile_${userId}`)
}

export function getUserWithdrawals(email: string): any[] {
  if (typeof window === "undefined") return []
  const withdrawals = localStorage.getItem("cra_withdrawals")
  return withdrawals ? JSON.parse(withdrawals).filter((w: any) => w.email === email) : []
}

export function saveWithdrawal(email: string, withdrawal: any): void {
  if (typeof window === "undefined") return
  const withdrawals = JSON.parse(localStorage.getItem("cra_withdrawals") || "[]")
  withdrawals.push({ ...withdrawal, email })
  localStorage.setItem("cra_withdrawals", JSON.stringify(withdrawals))
}

export function updateWithdrawalStatus(withdrawalId: string, status: string): void {
  if (typeof window === "undefined") return
  const withdrawals = JSON.parse(localStorage.getItem("cra_withdrawals") || "[]")
  const withdrawal = withdrawals.find((w: any) => w.id === withdrawalId)
  if (withdrawal) {
    withdrawal.status = status
    localStorage.setItem("cra_withdrawals", JSON.stringify(withdrawals))
  }
}
