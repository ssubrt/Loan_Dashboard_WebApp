"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Loader2, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import { ChatDrawer } from "@/components/chat-drawer"
import { ShimmerGrid } from "@/components/shimmer-card"
import { ThemeToggle } from "@/components/theme-toggle"
import type { LoanProduct } from "@/lib/types"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"

export default function DashboardPage(): React.JSX.Element {
  const router = useRouter()
  const [products, setProducts] = useState<LoanProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<LoanProduct | null>(null)
  const [chatOpen, setChatOpen] = useState(false)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async (): Promise<void> => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch("/api/products?sort=rateAPR", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      })

      if (!response.ok) {
        throw new Error("Failed to fetch products")
      }

      const data = await response.json()
      if (data.success) {
        setProducts(data.data.slice(0, 5))
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load products")
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async (): Promise<void> => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast.success("Logout SuccessFully")
      router.push("/login")
    } catch (err) {;
      toast.error("Something went Wrong")
      console.error("Logout error:", err)
    }
  }

  const handleAskAbout = (product: LoanProduct): void => {
    setSelectedProduct(product)
    setChatOpen(true)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Loan Dashboard</h1>
              <p className="text-muted-foreground">Your personalized loan matches</p>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2 bg-transparent">
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && <div className="mb-6 p-4 bg-destructive/10 text-destructive rounded-lg">{error}</div>}

        {loading ? (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Top 5 Loan Matches</h2>
            <p className="text-muted-foreground mb-6">Loading your personalized loan matches...</p>
            <ShimmerGrid count={5} />
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Top 5 Loan Matches</h2>
              <p className="text-muted-foreground mb-6">These are the best loan products tailored for you</p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product, idx) => (
                  <ProductCard key={product.id} product={product} isBestMatch={idx === 0} onAskAbout={handleAskAbout} />
                ))}
              </div>
            </div>

            <div className="text-center text-sm text-muted-foreground mt-8">
              <p>
                Want to see all available products?{" "}
                <Button variant="link" className="p-0 h-auto cursor-pointer" onClick={() => router.push("/products")}>
                  Browse All Products
                </Button>
              </p>
            </div>
          </>
        )}
      </div>

      {/* Chat Drawer */}
      <ChatDrawer open={chatOpen} product={selectedProduct} onOpenChange={setChatOpen} />
    </main>
  )
}
