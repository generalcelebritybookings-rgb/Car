// Shared store for live chat messages and complaints
// Using a simple in-memory store that persists in localStorage

export interface ChatMessage {
  id: string
  senderType: "user" | "admin"
  senderName: string
  message: string
  timestamp: Date
  sessionId: string
}

export interface ChatSession {
  id: string
  userName: string
  userEmail?: string
  startTime: Date
  lastActivity: Date
  status: "active" | "closed"
  messages: ChatMessage[]
}

export interface Complaint {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  caseType: string
  estimatedLoss: string
  message: string
  submittedAt: Date
  status: "pending" | "approved" | "rejected"
}

// Initialize with sample data
const sampleComplaints: Complaint[] = [
  {
    id: "c1",
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@email.com",
    phone: "(555) 123-4567",
    caseType: "Fraud / Scam",
    estimatedLoss: "$15,000",
    message:
      "I was contacted by someone claiming to be from my bank. They convinced me to transfer funds to a 'secure account' which turned out to be fraudulent.",
    submittedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: "pending",
  },
  {
    id: "c2",
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.j@email.com",
    phone: "(555) 987-6543",
    caseType: "Investment Fraud",
    estimatedLoss: "$50,000",
    message:
      "I invested in what I believed was a legitimate cryptocurrency platform. After initial returns, the platform disappeared with my funds.",
    submittedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    status: "pending",
  },
  {
    id: "c3",
    firstName: "Michael",
    lastName: "Brown",
    email: "m.brown@email.com",
    phone: "(555) 456-7890",
    caseType: "Unauthorized Bank Charges",
    estimatedLoss: "$3,200",
    message:
      "I noticed multiple unauthorized charges on my bank statement over the past 3 months. The bank is not being cooperative.",
    submittedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    status: "pending",
  },
]

const sampleChatSessions: ChatSession[] = [
  {
    id: "session1",
    userName: "Emily Davis",
    userEmail: "emily.d@email.com",
    startTime: new Date(Date.now() - 30 * 60 * 1000),
    lastActivity: new Date(Date.now() - 5 * 60 * 1000),
    status: "active",
    messages: [
      {
        id: "m1",
        senderType: "user",
        senderName: "Emily Davis",
        message: "Hi, I need help recovering funds from a romance scam.",
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        sessionId: "session1",
      },
      {
        id: "m2",
        senderType: "admin",
        senderName: "Support Agent",
        message: "Hello Emily, I'm sorry to hear that. Can you tell me approximately how much you lost?",
        timestamp: new Date(Date.now() - 28 * 60 * 1000),
        sessionId: "session1",
      },
      {
        id: "m3",
        senderType: "user",
        senderName: "Emily Davis",
        message: "Around $25,000 over several months. They claimed to be overseas and needed help.",
        timestamp: new Date(Date.now() - 25 * 60 * 1000),
        sessionId: "session1",
      },
    ],
  },
  {
    id: "session2",
    userName: "Robert Wilson",
    startTime: new Date(Date.now() - 15 * 60 * 1000),
    lastActivity: new Date(Date.now() - 2 * 60 * 1000),
    status: "active",
    messages: [
      {
        id: "m4",
        senderType: "user",
        senderName: "Robert Wilson",
        message: "What documents do I need for a fraud claim?",
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        sessionId: "session2",
      },
    ],
  },
]

// Store functions
export function getComplaints(): Complaint[] {
  if (typeof window === "undefined") return sampleComplaints
  const stored = localStorage.getItem("cra_complaints")
  if (!stored) {
    localStorage.setItem("cra_complaints", JSON.stringify(sampleComplaints))
    return sampleComplaints
  }
  return JSON.parse(stored).map((c: Complaint) => ({
    ...c,
    submittedAt: new Date(c.submittedAt),
  }))
}

export function saveComplaints(complaints: Complaint[]): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("cra_complaints", JSON.stringify(complaints))
  }
}

export function addComplaint(complaint: Omit<Complaint, "id" | "submittedAt" | "status">): Complaint {
  const complaints = getComplaints()
  const newComplaint: Complaint = {
    ...complaint,
    id: `c${Date.now()}`,
    submittedAt: new Date(),
    status: "pending",
  }
  complaints.unshift(newComplaint)
  saveComplaints(complaints)
  return newComplaint
}

export function updateComplaintStatus(id: string, status: Complaint["status"]): void {
  const complaints = getComplaints()
  const index = complaints.findIndex((c) => c.id === id)
  if (index !== -1) {
    complaints[index].status = status
    saveComplaints(complaints)
  }
}

export function getChatSessions(): ChatSession[] {
  if (typeof window === "undefined") return sampleChatSessions
  const stored = localStorage.getItem("cra_chat_sessions")
  if (!stored) {
    localStorage.setItem("cra_chat_sessions", JSON.stringify(sampleChatSessions))
    return sampleChatSessions
  }
  return JSON.parse(stored).map((s: ChatSession) => ({
    ...s,
    startTime: new Date(s.startTime),
    lastActivity: new Date(s.lastActivity),
    messages: s.messages.map((m: ChatMessage) => ({
      ...m,
      timestamp: new Date(m.timestamp),
    })),
  }))
}

export function saveChatSessions(sessions: ChatSession[]): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("cra_chat_sessions", JSON.stringify(sessions))
  }
}

export function addMessageToSession(sessionId: string, message: Omit<ChatMessage, "id" | "timestamp">): void {
  const sessions = getChatSessions()
  const session = sessions.find((s) => s.id === sessionId)
  if (session) {
    session.messages.push({
      ...message,
      id: `m${Date.now()}`,
      timestamp: new Date(),
    })
    session.lastActivity = new Date()
    saveChatSessions(sessions)
  }
}

export function closeSession(sessionId: string): void {
  const sessions = getChatSessions()
  const session = sessions.find((s) => s.id === sessionId)
  if (session) {
    session.status = "closed"
    saveChatSessions(sessions)
  }
}
