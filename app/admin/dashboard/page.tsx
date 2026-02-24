"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  MessageCircle,
  FileText,
  LogOut,
  Send,
  CheckCircle,
  XCircle,
  Clock,
  Users,
  Shield,
  RefreshCw,
  Wallet,
} from "lucide-react"
import { isAdminAuthenticated, clearAdminSession } from "@/lib/auth"
import {
  getComplaints,
  getChatSessions,
  updateComplaintStatus,
  addMessageToSession,
  closeSession,
  type Complaint,
  type ChatSession,
} from "@/lib/store"
import {
  getAllUsers,
  updateUserRecoveryAmount,
  deleteUser,
  getUserWithdrawals,
  updateWithdrawalStatus,
} from "@/lib/auth"

export default function AdminDashboard() {
  const router = useRouter()
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([])
  const [selectedSession, setSelectedSession] = useState<string | null>(null)
  const [replyMessage, setReplyMessage] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [users, setUsers] = useState<any[]>([])
  const [withdrawals, setWithdrawals] = useState<any[]>([])
  const [editingUser, setEditingUser] = useState<any>(null)
  const [editAmount, setEditAmount] = useState("")
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<any>(null)
  const [newWithdrawalStatus, setNewWithdrawalStatus] = useState("")

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      router.push("/admin/login")
      return
    }
    loadData()
  }, [router])

  const loadData = () => {
    setComplaints(getComplaints())
    setChatSessions(getChatSessions())
    const allUsers = getAllUsers()
    setUsers(allUsers)
    const allWithdrawals: any[] = []
    allUsers.forEach((user) => {
      const userWithdrawals = getUserWithdrawals(user.id)
      allWithdrawals.push(...userWithdrawals)
    })
    setWithdrawals(allWithdrawals)
    setIsLoading(false)
  }

  const handleLogout = () => {
    clearAdminSession()
    router.push("/admin/login")
  }

  const handleApproveComplaint = (id: string) => {
    updateComplaintStatus(id, "approved")
    loadData()
  }

  const handleRejectComplaint = (id: string) => {
    updateComplaintStatus(id, "rejected")
    loadData()
  }

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedSession || !replyMessage.trim()) return

    addMessageToSession(selectedSession, {
      senderType: "admin",
      senderName: "Support Agent",
      message: replyMessage,
      sessionId: selectedSession,
    })
    setReplyMessage("")
    loadData()
  }

  const handleCloseSession = (sessionId: string) => {
    closeSession(sessionId)
    if (selectedSession === sessionId) {
      setSelectedSession(null)
    }
    loadData()
  }

  const handleUpdateUserAmount = (userId: string) => {
    if (!editAmount) return
    updateUserRecoveryAmount(userId, Number.parseFloat(editAmount))
    setEditingUser(null)
    setEditAmount("")
    loadData()
  }

  const handleDeleteUser = (userId: string) => {
    if (confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      deleteUser(userId)
      loadData()
    }
  }

  const handleUpdateWithdrawalStatus = (withdrawalId: string) => {
    if (!newWithdrawalStatus) return
    updateWithdrawalStatus(withdrawalId, newWithdrawalStatus)
    setSelectedWithdrawal(null)
    setNewWithdrawalStatus("")
    loadData()
  }

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-700"
      case "processing":
        return "bg-blue-500/10 text-blue-700"
      case "completed":
        return "bg-green-500/10 text-green-700"
      case "rejected":
        return "bg-red-500/10 text-red-700"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const pendingCount = complaints.filter((c) => c.status === "pending").length
  const activeChats = chatSessions.filter((s) => s.status === "active").length
  const currentSession = chatSessions.find((s) => s.id === selectedSession)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-background border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Shield className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-semibold text-foreground">Admin Dashboard</h1>
                <p className="text-xs text-muted-foreground">Consumer Recovery Agency</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={loadData}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-4 mb-8">
          {/* Complaints */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-yellow-500/10">
                  <Clock className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{pendingCount}</p>
                  <p className="text-sm text-muted-foreground">Pending Complaints</p>
                </div>
              </div>
            </CardContent>
          </Card>
          {/* Approved */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{complaints.filter((c) => c.status === "approved").length}</p>
                  <p className="text-sm text-muted-foreground">Approved</p>
                </div>
              </div>
            </CardContent>
          </Card>
          {/* Active Chats */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <MessageCircle className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{activeChats}</p>
                  <p className="text-sm text-muted-foreground">Active Chats</p>
                </div>
              </div>
            </CardContent>
          </Card>
          {/* Total Cases */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-muted">
                  <Users className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{complaints.length}</p>
                  <p className="text-sm text-muted-foreground">Total Cases</p>
                </div>
              </div>
            </CardContent>
          </Card>
          {/* Total Users */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{users.length}</p>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="chats" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="chats" className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              Chats
            </TabsTrigger>
            <TabsTrigger value="complaints" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Complaints
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="withdrawals" className="flex items-center gap-2">
              <Wallet className="h-4 w-4" />
              Withdrawals
            </TabsTrigger>
          </TabsList>

          {/* Live Chats Tab */}
          <TabsContent value="chats">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Chat List */}
              <Card className="lg:col-span-1">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Chat Sessions</CardTitle>
                  <CardDescription>Click to respond to users</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <ScrollArea className="h-[500px]">
                    {chatSessions.length === 0 ? (
                      <div className="p-4 text-center text-muted-foreground">No chat sessions</div>
                    ) : (
                      <div className="divide-y divide-border">
                        {chatSessions.map((session) => (
                          <button
                            key={session.id}
                            onClick={() => setSelectedSession(session.id)}
                            className={`w-full p-4 text-left hover:bg-muted/50 transition-colors ${
                              selectedSession === session.id ? "bg-muted" : ""
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-3">
                                <div className="relative">
                                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <span className="text-sm font-medium text-primary">
                                      {session.userName.charAt(0)}
                                    </span>
                                  </div>
                                  {session.status === "active" && (
                                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-background" />
                                  )}
                                </div>
                                <div>
                                  <p className="font-medium text-sm">{session.userName}</p>
                                  <p className="text-xs text-muted-foreground line-clamp-1">
                                    {session.messages[session.messages.length - 1]?.message}
                                  </p>
                                </div>
                              </div>
                              <div className="flex flex-col items-end gap-1">
                                <span className="text-xs text-muted-foreground">
                                  {formatTime(session.lastActivity)}
                                </span>
                                <Badge
                                  variant={session.status === "active" ? "default" : "secondary"}
                                  className="text-xs"
                                >
                                  {session.status}
                                </Badge>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Chat Window */}
              <Card className="lg:col-span-2">
                {currentSession ? (
                  <>
                    <CardHeader className="pb-3 border-b">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="font-medium text-primary">{currentSession.userName.charAt(0)}</span>
                          </div>
                          <div>
                            <CardTitle className="text-lg">{currentSession.userName}</CardTitle>
                            <CardDescription>
                              {currentSession.userEmail || "Started " + formatDate(currentSession.startTime)}
                            </CardDescription>
                          </div>
                        </div>
                        {currentSession.status === "active" && (
                          <Button variant="outline" size="sm" onClick={() => handleCloseSession(currentSession.id)}>
                            <XCircle className="h-4 w-4 mr-2" />
                            Close Chat
                          </Button>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <ScrollArea className="h-[350px] p-4">
                        <div className="space-y-4">
                          {currentSession.messages.map((msg) => (
                            <div
                              key={msg.id}
                              className={`flex ${msg.senderType === "admin" ? "justify-end" : "justify-start"}`}
                            >
                              <div
                                className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                                  msg.senderType === "admin"
                                    ? "bg-primary text-primary-foreground rounded-br-sm"
                                    : "bg-muted rounded-bl-sm"
                                }`}
                              >
                                <p className="text-sm">{msg.message}</p>
                                <span
                                  className={`text-xs mt-1 block ${
                                    msg.senderType === "admin" ? "text-primary-foreground/70" : "text-muted-foreground"
                                  }`}
                                >
                                  {formatTime(msg.timestamp)}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                      {currentSession.status === "active" && (
                        <div className="p-4 border-t">
                          <form onSubmit={handleSendReply} className="flex gap-2">
                            <Input
                              value={replyMessage}
                              onChange={(e) => setReplyMessage(e.target.value)}
                              placeholder="Type your reply..."
                              className="flex-1"
                            />
                            <Button type="submit" disabled={!replyMessage.trim()}>
                              <Send className="h-4 w-4" />
                              <span className="sr-only">Send</span>
                            </Button>
                          </form>
                        </div>
                      )}
                    </CardContent>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-[500px] text-muted-foreground">
                    <div className="text-center">
                      <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Select a chat to view messages</p>
                    </div>
                  </div>
                )}
              </Card>
            </div>
          </TabsContent>

          {/* Complaints Tab */}
          <TabsContent value="complaints">
            <Card>
              <CardHeader>
                <CardTitle>User Complaints</CardTitle>
                <CardDescription>Review and approve or reject submitted cases</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px]">
                  {complaints.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">No complaints submitted yet</div>
                  ) : (
                    <div className="space-y-4">
                      {complaints.map((complaint) => (
                        <Card key={complaint.id} className="border">
                          <CardContent className="p-4">
                            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                              <div className="flex-1 space-y-3">
                                <div className="flex items-center gap-3 flex-wrap">
                                  <h4 className="font-semibold">
                                    {complaint.firstName} {complaint.lastName}
                                  </h4>
                                  <Badge
                                    variant={
                                      complaint.status === "pending"
                                        ? "secondary"
                                        : complaint.status === "approved"
                                          ? "default"
                                          : "destructive"
                                    }
                                  >
                                    {complaint.status}
                                  </Badge>
                                  <Badge variant="outline">{complaint.caseType}</Badge>
                                </div>
                                <div className="grid gap-1 text-sm text-muted-foreground">
                                  <p>
                                    <strong>Email:</strong> {complaint.email}
                                  </p>
                                  <p>
                                    <strong>Phone:</strong> {complaint.phone}
                                  </p>
                                  <p>
                                    <strong>Estimated Loss:</strong> {complaint.estimatedLoss || "Not specified"}
                                  </p>
                                  <p>
                                    <strong>Submitted:</strong> {formatDate(complaint.submittedAt)}
                                  </p>
                                </div>
                                <div className="bg-muted/50 rounded-lg p-3">
                                  <p className="text-sm">{complaint.message}</p>
                                </div>
                              </div>
                              {complaint.status === "pending" && (
                                <div className="flex gap-2 lg:flex-col">
                                  <Button
                                    size="sm"
                                    onClick={() => handleApproveComplaint(complaint.id)}
                                    className="flex-1"
                                  >
                                    <CheckCircle className="h-4 w-4 mr-2" />
                                    Approve
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleRejectComplaint(complaint.id)}
                                    className="flex-1"
                                  >
                                    <XCircle className="h-4 w-4 mr-2" />
                                    Reject
                                  </Button>
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Profiles & Management</CardTitle>
                <CardDescription>Manage user accounts and recovery amounts</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px]">
                  {users.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">No users registered</div>
                  ) : (
                    <div className="space-y-4">
                      {users.map((user) => (
                        <Card key={user.id} className="border">
                          <CardContent className="p-4">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                              <div className="flex-1 space-y-2">
                                <h4 className="font-semibold">{user.fullName}</h4>
                                <div className="text-sm text-muted-foreground space-y-1">
                                  <p>
                                    <strong>Email:</strong> {user.email}
                                  </p>
                                  <p>
                                    <strong>Recovery Amount:</strong> ${user.recoveryAmount.toLocaleString()}
                                  </p>
                                  <p>
                                    <strong>Registered:</strong> {new Date(user.createdAt).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <div className="flex gap-2 lg:flex-col">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setEditingUser(user)
                                    setEditAmount(user.recoveryAmount.toString())
                                  }}
                                >
                                  Edit Amount
                                </Button>
                                <Button size="sm" variant="destructive" onClick={() => handleDeleteUser(user.id)}>
                                  Delete User
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </ScrollArea>

                {/* Edit User Modal */}
                {editingUser && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <Card className="w-full max-w-md">
                      <CardHeader>
                        <CardTitle>Edit User Recovery Amount</CardTitle>
                        <CardDescription>{editingUser.fullName}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label htmlFor="amount">Recovery Amount ($)</Label>
                          <Input
                            id="amount"
                            type="number"
                            value={editAmount}
                            onChange={(e) => setEditAmount(e.target.value)}
                            placeholder="Enter amount"
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button className="flex-1" onClick={() => handleUpdateUserAmount(editingUser.id)}>
                            Save
                          </Button>
                          <Button
                            className="flex-1 bg-transparent"
                            variant="outline"
                            onClick={() => {
                              setEditingUser(null)
                              setEditAmount("")
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Withdrawals Tab */}
          <TabsContent value="withdrawals">
            <Card>
              <CardHeader>
                <CardTitle>Withdrawal Requests</CardTitle>
                <CardDescription>Manage and track all user withdrawals</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px]">
                  {withdrawals.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">No withdrawals yet</div>
                  ) : (
                    <div className="space-y-4">
                      {withdrawals.map((withdrawal) => (
                        <Card key={withdrawal.id} className="border">
                          <CardContent className="p-4">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                              <div className="flex-1 space-y-2">
                                <div className="flex items-center gap-3">
                                  <h4 className="font-semibold">${withdrawal.amount.toLocaleString()}</h4>
                                  <Badge className={getStatusColor(withdrawal.status)}>{withdrawal.status}</Badge>
                                </div>
                                <div className="text-sm text-muted-foreground space-y-1">
                                  <p>
                                    <strong>Method:</strong> {withdrawal.method}
                                  </p>
                                  <p>
                                    <strong>Date:</strong> {new Date(withdrawal.date).toLocaleDateString()}
                                  </p>
                                  <p>
                                    <strong>Details:</strong> {withdrawal.details || "N/A"}
                                  </p>
                                </div>
                              </div>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedWithdrawal(withdrawal)
                                  setNewWithdrawalStatus(withdrawal.status)
                                }}
                              >
                                Update Status
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </ScrollArea>

                {/* Update Withdrawal Status Modal */}
                {selectedWithdrawal && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <Card className="w-full max-w-md">
                      <CardHeader>
                        <CardTitle>Update Withdrawal Status</CardTitle>
                        <CardDescription>${selectedWithdrawal.amount.toLocaleString()}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label htmlFor="status">Status</Label>
                          <Select value={newWithdrawalStatus} onValueChange={setNewWithdrawalStatus}>
                            <SelectTrigger id="status">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="processing">Processing</SelectItem>
                              <SelectItem value="completed">Completed</SelectItem>
                              <SelectItem value="rejected">Rejected</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            className="flex-1"
                            onClick={() => handleUpdateWithdrawalStatus(selectedWithdrawal.id)}
                          >
                            Update
                          </Button>
                          <Button
                            className="flex-1 bg-transparent"
                            variant="outline"
                            onClick={() => {
                              setSelectedWithdrawal(null)
                              setNewWithdrawalStatus("")
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
