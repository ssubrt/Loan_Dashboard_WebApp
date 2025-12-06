"use client"

import { useState, useEffect, useRef } from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Loader2 } from "lucide-react"
import { generateBadges } from "@/lib/badge-logic"
import type { LoanProduct, ChatMessage as ChatMessageType, ChatRole } from "@/lib/types"

interface ChatDrawerProps {
  open: boolean
  product: LoanProduct | null
  onOpenChange: (open: boolean) => void
}

export function ChatDrawer({ open, product, onOpenChange }: ChatDrawerProps) {
  const [messages, setMessages] = useState<Array<{ role: ChatRole; content: string }>>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [initialLoadingHistory, setInitialLoadingHistory] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && product) {
      // Clear messages immediately when product changes to prevent showing old history
      setMessages([])
      setError(null)
      loadChatHistory()
    }
  }, [open, product])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  const loadChatHistory = async (): Promise<void> => {
    if (!product) return

    try {
      setInitialLoadingHistory(true)
      const response = await fetch(`/api/chat/history?productId=${product.id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      })

      if (!response.ok) {
        console.error("Failed to load chat history")
        return
      }

      const data = await response.json()
      if (data.success && Array.isArray(data.data)) {
        const chatMessages = data.data.map((msg: ChatMessageType) => ({
          role: msg.role,
          content: msg.content,
        }))
        setMessages(chatMessages)
      }
    } catch (err) {
      console.error("Error loading chat history:", err)
    } finally {
      setInitialLoadingHistory(false)
    }
  }

  const handleSendMessage = async (): Promise<void> => {
    if (!input.trim() || !product || loading) return

    const userMessage = input.trim()
    setInput("")
    setError(null)

    setMessages((prev) => [...prev, { role: "user", content: userMessage }])
    setLoading(true)

    try {
      const response = await fetch("/api/ai/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          message: userMessage,
          history: messages,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        setError(errorData.error || "Failed to get response")
        setMessages((prev) => prev.slice(0, -1))
        return
      }

      const data = await response.json()
      if (data.success && data.data) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.data }])
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Network error"
      setError(errorMsg)
      setMessages((prev) => prev.slice(0, -1))
    } finally {
      setLoading(false)
    }
  }

  if (!product) return null

  const badges = generateBadges(product)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col w-full sm:w-96 p-0">
        <SheetHeader className="border-b px-6 py-4">
          <SheetTitle className="text-left">{product.name}</SheetTitle>
          <div className="text-sm text-muted-foreground mt-2">
            <div>{product.bank}</div>
            <div className="text-lg font-bold text-primary">{product.rateAPR}% APR</div>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {badges.slice(0, 2).map((badge, idx) => (
              <Badge key={idx} variant={badge.variant} className="text-xs">
                {badge.label}
              </Badge>
            ))}
          </div>
        </SheetHeader>

        <ScrollArea className="flex-1 overflow-hidden">
          <div className="flex flex-col gap-3 p-4 h-full">
            {initialLoadingHistory && (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
              </div>
            )}

            {messages.length === 0 && !initialLoadingHistory && (
              <div className="text-center py-8 text-sm text-muted-foreground">
                <p>No messages yet. Ask me anything about this loan product!</p>
              </div>
            )}

            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <Card
                  className={`max-w-xs px-3 py-2 ${
                    msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}
                >
                  <p className="text-sm wrap-break-word">{msg.content}</p>
                </Card>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <Card className="max-w-xs px-3 py-2 bg-muted">
                  <div className="flex items-center gap-1 py-1">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                  </div>
                </Card>
              </div>
            )}

            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        {error && (
          <Alert variant="destructive" className="mx-4 my-2">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="border-t p-4 flex gap-2">
          <Input
            placeholder="Ask a question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleSendMessage()
              }
            }}
            disabled={loading || initialLoadingHistory}
          />
          <Button onClick={handleSendMessage} disabled={!input.trim() || loading || initialLoadingHistory} size="sm">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Send"}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
