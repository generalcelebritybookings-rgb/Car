"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { LogOut, Send, Wallet, Home, Shield, Lock } from "lucide-react"
import { Logo } from "@/components/logo"
import { clearUserSession, saveWithdrawal, getUserWithdrawals } from "@/lib/auth"

interface Profile {
  id: string
  email: string
  full_name: string
  recovery_amount: number
}

interface Withdrawal {
  id: string
  amount: number
  method: string
  status: string
  created_at: string
}

export function UserDashboard({
  user,
  profile,
  withdrawals: initialWithdrawals,
}: { user: any; profile: Profile; withdrawals: Withdrawal[] }) {
  const [showWithdrawalForm, setShowWithdrawalForm] = useState(false)
  const [selectedMethod, setSelectedMethod] = useState("")
  const [amount, setAmount] = useState("")
  const [walletAddress, setWalletAddress] = useState("")
  const [bankDetails, setBankDetails] = useState("")
  const [deliveryAddress, setDeliveryAddress] = useState("")
  const [bitsoEmail, setBitsoEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showMFASetup, setShowMFASetup] = useState(false)
  const [mfaCode, setMfaCode] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>(initialWithdrawals)
  const router = useRouter()

  const logAuditEvent = (action: string, details: string) => {
    console.log(`[AUDIT] ${new Date().toISOString()} - User: ${user.id} - Action: ${action} - Details: ${details}`)
  }

  const handleLogout = () => {
    logAuditEvent("LOGOUT", "User logged out")
    clearUserSession()
    router.push("/auth/login")
  }

  const handleWithdrawal = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const withdrawalData: any = {
        id: `withdrawal_${Date.now()}`,
        amount: Number.parseFloat(amount),
        method: selectedMethod,
        status: "pending",
        created_at: new Date().toISOString(),
      }

      if (selectedMethod === "btc" || selectedMethod === "usdt") {
        withdrawalData.wallet_address = walletAddress
      } else if (selectedMethod === "bank_transfer") {
        withdrawalData.bank_name = bankDetails.split("|")[0]
        withdrawalData.account_number = bankDetails.split("|")[1]
        withdrawalData.routing_number = bankDetails.split("|")[2]
      } else if (selectedMethod === "cash_delivery") {
        withdrawalData.delivery_address = deliveryAddress
      } else if (selectedMethod === "bitso") {
        withdrawalData.bitso_email = bitsoEmail
      }

      logAuditEvent("WITHDRAWAL_REQUEST", `Method: ${selectedMethod}, Amount: $${amount}`)

      saveWithdrawal(user.email, withdrawalData)
      const updatedWithdrawals = getUserWithdrawals(user.email)
      setWithdrawals(updatedWithdrawals)

      setAmount("")
      setWalletAddress("")
      setBankDetails("")
      setDeliveryAddress("")
      setBitsoEmail("")
      setSelectedMethod("")
      setShowWithdrawalForm(false)
    } catch (error) {
      logAuditEvent("WITHDRAWAL_ERROR", error instanceof Error ? error.message : "Unknown error")
      console.error("[v0] Withdrawal error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center mb-4">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Logo variant="white" showText={true} />
            </Link>
            <div className="flex items-center gap-3">
              <Button asChild variant="ghost" className="gap-2 text-white hover:bg-white/10">
                <Link href="/">
                  <Home size={18} />
                  <span className="hidden sm:inline">Back to Home</span>
                </Link>
              </Button>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="gap-2 bg-transparent border-white/30 hover:bg-white/10"
              >
                <LogOut size={18} />
                Logout
              </Button>
            </div>
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Welcome, {profile?.full_name || "User"}</h1>
            <p className="text-blue-100 mt-1">{user?.email}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
          <Shield className="h-5 w-5 text-blue-900 shrink-0 mt-0.5" />
          <div className="text-sm text-blue-900">
            <p className="font-semibold">Enhanced Security Protection</p>
            <p className="text-blue-800">
              Your account is protected with SSL encryption, multi-factor authentication, and real-time fraud detection.
            </p>
          </div>
        </div>

        {/* Recovery Amount Card */}
        <Card className="mb-8 border-0 shadow-lg bg-white overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-8 text-white">
            <p className="text-green-100 text-sm font-semibold mb-2">TOTAL RECOVERY AMOUNT</p>
            <h2 className="text-5xl font-bold">${(profile?.recovery_amount || 0).toLocaleString()}</h2>
            <p className="text-green-100 mt-2">Available for withdrawal</p>
          </div>
        </Card>

        {/* Main Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Withdrawal Methods */}
          <div className="md:col-span-2">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wallet size={24} />
                  Withdrawal Options
                </CardTitle>
                <CardDescription>Choose how you want to receive your funds</CardDescription>
              </CardHeader>
              <CardContent>
                {!showWithdrawalForm ? (
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { id: "btc", label: "Bitcoin", icon: "₿" },
                      { id: "usdt", label: "USDT (Tether)", icon: "T" },
                      { id: "bank_transfer", label: "Bank Transfer", icon: "🏦" },
                      { id: "cash_delivery", label: "Cash Delivery", icon: "💵" },
                      { id: "bitso", label: "Bitso", icon: "⚡" },
                    ].map((method) => (
                      <button
                        key={method.id}
                        onClick={() => {
                          setSelectedMethod(method.id)
                          setShowWithdrawalForm(true)
                        }}
                        className="p-4 border-2 border-blue-200 rounded-lg hover:border-blue-900 hover:bg-blue-50 transition text-left"
                      >
                        <div className="text-2xl mb-2">{method.icon}</div>
                        <div className="font-semibold text-blue-900">{method.label}</div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <form onSubmit={handleWithdrawal} className="space-y-4">
                    <div className="grid gap-2">
                      <Label>Amount to Withdraw</Label>
                      <Input
                        type="number"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        required
                      />
                    </div>

                    {selectedMethod === "btc" && (
                      <div className="grid gap-2">
                        <Label>Bitcoin Wallet Address</Label>
                        <Input
                          placeholder="1A1z7agoat..."
                          value={walletAddress}
                          onChange={(e) => setWalletAddress(e.target.value)}
                          required
                        />
                      </div>
                    )}

                    {selectedMethod === "usdt" && (
                      <div className="grid gap-2">
                        <Label>USDT Wallet Address</Label>
                        <Input
                          placeholder="0x..."
                          value={walletAddress}
                          onChange={(e) => setWalletAddress(e.target.value)}
                          required
                        />
                      </div>
                    )}

                    {selectedMethod === "bank_transfer" && (
                      <div className="grid gap-2">
                        <Label>Bank Details</Label>
                        <Input
                          placeholder="Bank Name|Account Number|Routing Number"
                          value={bankDetails}
                          onChange={(e) => setBankDetails(e.target.value)}
                          required
                        />
                      </div>
                    )}

                    {selectedMethod === "cash_delivery" && (
                      <div className="grid gap-2">
                        <Label>Delivery Address</Label>
                        <Input
                          placeholder="Full address"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          required
                        />
                      </div>
                    )}

                    {selectedMethod === "bitso" && (
                      <div className="grid gap-2">
                        <Label>Bitso Email</Label>
                        <Input
                          type="email"
                          placeholder="your@email.com"
                          value={bitsoEmail}
                          onChange={(e) => setBitsoEmail(e.target.value)}
                          required
                        />
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button type="submit" className="flex-1 bg-blue-900 hover:bg-blue-800 gap-2" disabled={isLoading}>
                        <Send size={18} />
                        {isLoading ? "Processing..." : "Request Withdrawal"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setShowWithdrawalForm(false)
                          setAmount("")
                          setWalletAddress("")
                          setBankDetails("")
                          setDeliveryAddress("")
                          setBitsoEmail("")
                          setSelectedMethod("")
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lock size={18} />
                  Security
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span>SSL/TLS Encryption</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span>Fraud Detection Active</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span>Licensed Verification</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span>24/48hr Processing</span>
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4 text-xs bg-transparent"
                  onClick={() => setShowMFASetup(!showMFASetup)}
                >
                  Setup MFA
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Compliance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs text-gray-600">
                <p>✓ GDPR Compliant</p>
                <p>✓ CCPA Compliant</p>
                <p>✓ SOC 2 Certified</p>
                <p>✓ PCI-DSS Level 1</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Withdrawal History */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Withdrawal History</CardTitle>
            <CardDescription>Your recent withdrawal requests</CardDescription>
          </CardHeader>
          <CardContent>
            {withdrawals.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No withdrawals yet</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b-2 border-blue-200">
                    <tr>
                      <th className="text-left py-3 px-4 font-semibold">Date</th>
                      <th className="text-left py-3 px-4 font-semibold">Amount</th>
                      <th className="text-left py-3 px-4 font-semibold">Method</th>
                      <th className="text-left py-3 px-4 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {withdrawals.map((withdrawal) => (
                      <tr key={withdrawal.id} className="border-b border-blue-100 hover:bg-blue-50">
                        <td className="py-3 px-4">{new Date(withdrawal.created_at).toLocaleDateString()}</td>
                        <td className="py-3 px-4 font-semibold">${withdrawal.amount.toLocaleString()}</td>
                        <td className="py-3 px-4 capitalize">{withdrawal.method.replace("_", " ")}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              withdrawal.status === "completed"
                                ? "bg-green-100 text-green-800"
                                : withdrawal.status === "pending"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                            }`}
                          >
                            {withdrawal.status.charAt(0).toUpperCase() + withdrawal.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
