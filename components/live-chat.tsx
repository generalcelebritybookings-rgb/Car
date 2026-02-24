"use client"

import { useState, useEffect } from "react"
import { MessageCircle, X, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getChatSessions, saveChatSessions, type ChatSession, type ChatMessage } from "@/lib/store"

export function LiveChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [userName, setUserName] = useState("")
  const [hasStarted, setHasStarted] = useState(false)

  // Load or create session
  useEffect(() => {
    const storedSessionId = sessionStorage.getItem("chat_session_id")
    const storedUserName = sessionStorage.getItem("chat_user_name")

    if (storedSessionId && storedUserName) {
      setSessionId(storedSessionId)
      setUserName(storedUserName)
      setHasStarted(true)

      // Load messages from session
      const sessions = getChatSessions()
      const session = sessions.find((s) => s.id === storedSessionId)
      if (session) {
        setMessages(session.messages)
      }
    }
  }, [isOpen])

  // Poll for new messages when chat is open
  useEffect(() => {
    if (!isOpen || !sessionId) return

    const interval = setInterval(() => {
      const sessions = getChatSessions()
      const session = sessions.find((s) => s.id === sessionId)
      if (session) {
        setMessages(session.messages)
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [isOpen, sessionId])

  const startChat = (name: string) => {
    const newSessionId = `session_${Date.now()}`
    const welcomeMessage: ChatMessage = {
      id: `m_${Date.now()}`,
      senderType: "admin",
      senderName: "Support Agent",
      message: `Hello ${name}! Welcome to Consumer Recovery Agency. How can we assist you with your fund recovery today?`,
      timestamp: new Date(),
      sessionId: newSessionId,
    }

    const newSession: ChatSession = {
      id: newSessionId,
      userName: name,
      startTime: new Date(),
      lastActivity: new Date(),
      status: "active",
      messages: [welcomeMessage],
    }

    const sessions = getChatSessions()
    sessions.unshift(newSession)
    saveChatSessions(sessions)

    sessionStorage.setItem("chat_session_id", newSessionId)
    sessionStorage.setItem("chat_user_name", name)

    setSessionId(newSessionId)
    setUserName(name)
    setMessages([welcomeMessage])
    setHasStarted(true)
  }

  const sendMessage = () => {
    if (!message.trim() || !sessionId) return

    const newMessage: ChatMessage = {
      id: `m_${Date.now()}`,
      senderType: "user",
      senderName: userName,
      message: message.trim(),
      timestamp: new Date(),
      sessionId: sessionId,
    }

    const sessions = getChatSessions()
    const session = sessions.find((s) => s.id === sessionId)
    if (session) {
      session.messages.push(newMessage)
      session.lastActivity = new Date()
      saveChatSessions(sessions)
      setMessages([...session.messages])
    }

    setMessage("")
  }

  const handleQuickAction = (action: string) => {
    if (!hasStarted) {
      startChat("Guest User")
    }
    setMessage(action)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 sm:w-96 bg-background border border-border rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-primary p-4 text-primary-foreground">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Live Support</h3>
                  <p className="text-xs text-primary-foreground/80 flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    Online - Ready to help
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-primary-foreground/10 rounded-full transition-colors"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Chat Body */}
          <div className="h-72 p-4 bg-muted/30 overflow-y-auto">
            {!hasStarted ? (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="bg-background border border-border rounded-2xl rounded-tl-sm p-3 max-w-[80%]">
                    <p className="text-sm">
                      Hello! Welcome to Consumer Recovery Agency. Please enter your name to start chatting.
                    </p>
                  </div>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    const nameInput = e.currentTarget.elements.namedItem("userName") as HTMLInputElement
                    if (nameInput.value.trim()) {
                      startChat(nameInput.value.trim())
                    }
                  }}
                  className="pl-10 space-y-2"
                >
                  <input
                    type="text"
                    name="userName"
                    placeholder="Enter your name..."
                    className="w-full px-4 py-2 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                  <Button type="submit" size="sm" className="w-full">
                    Start Chat
                  </Button>
                </form>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex gap-2 ${msg.senderType === "user" ? "justify-end" : ""}`}>
                    {msg.senderType === "admin" && (
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="w-4 h-4 text-primary-foreground" />
                      </div>
                    )}
                    <div
                      className={`rounded-2xl p-3 max-w-[80%] ${
                        msg.senderType === "user"
                          ? "bg-primary text-primary-foreground rounded-br-sm"
                          : "bg-background border border-border rounded-tl-sm"
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                      <span
                        className={`text-xs mt-1 block ${
                          msg.senderType === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}
                      >
                        {new Date(msg.timestamp).toLocaleTimeString("en-US", {
                          hour: "numeric",
                          minute: "2-digit",
                          hour12: true,
                        })}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Quick Actions (show if only welcome message) */}
                {messages.length === 1 && (
                  <div className="flex flex-wrap gap-2 pl-10">
                    <button
                      onClick={() => handleQuickAction("I want to start a claim")}
                      className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full hover:bg-primary/20 transition-colors"
                    >
                      Start a claim
                    </button>
                    <button
                      onClick={() => handleQuickAction("I want to check my case status")}
                      className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full hover:bg-primary/20 transition-colors"
                    >
                      Check status
                    </button>
                    <button
                      onClick={() => handleQuickAction("I need to speak to an agent")}
                      className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full hover:bg-primary/20 transition-colors"
                    >
                      Speak to agent
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Input Area */}
          {hasStarted && (
            <div className="p-4 border-t border-border bg-background">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  sendMessage()
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 text-sm border border-border rounded-full bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <Button type="submit" size="icon" className="rounded-full flex-shrink-0" disabled={!message.trim()}>
                  <Send className="w-4 h-4" />
                  <span className="sr-only">Send message</span>
                </Button>
              </form>
            </div>
          )}
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          isOpen ? "bg-muted text-muted-foreground rotate-0" : "bg-primary text-primary-foreground"
        }`}
        aria-label={isOpen ? "Close live chat" : "Open live chat"}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <>
            <MessageCircle className="w-6 h-6" />
            {/* Notification Badge */}
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background animate-pulse" />
          </>
        )}
      </button>
    </div>
  )
}
