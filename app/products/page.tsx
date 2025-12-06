"use client"

import type React from "react"
import { useState, useEffect, useMemo } from "react"
import { Loader2, LogOut, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ProductCard } from "@/components/product-card"
import { ChatDrawer } from "@/components/chat-drawer"
import { ShimmerGrid } from "@/components/shimmer-card"
import { ThemeToggle } from "@/components/theme-toggle"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import type { LoanProduct, LoanType } from "@/lib/types"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"

export default function ProductsPage(): React.JSX.Element {
  const router = useRouter()
  const [products, setProducts] = useState<LoanProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<LoanProduct | null>(null)
  const [chatOpen, setChatOpen] = useState(false)

  // Filter states
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState<LoanType | "all">("all")
  const [minAPR, setMinAPR] = useState("")
  const [maxAPR, setMaxAPR] = useState("")
  const [minIncome, setMinIncome] = useState("")
  const [minCreditScore, setMinCreditScore] = useState("")

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async (): Promise<void> => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch("/api/products", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      })

      if (!response.ok) {
        throw new Error("Failed to fetch products")
      }

      const data = await response.json()
      if (data.success) {
        setProducts(data.data)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load products")
    } finally {
      setLoading(false)
    }
  }

  
  const filteredProducts = useMemo((): LoanProduct[] => {
    let filtered = products

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(query) || p.bank.toLowerCase().includes(query))
    }

    // Type filter
    if (selectedType !== "all") {
      filtered = filtered.filter((p) => p.type === selectedType)
    }

    // APR range filter
    const minAPRNum = minAPR ? Number.parseFloat(minAPR) : 0
    const maxAPRNum = maxAPR ? Number.parseFloat(maxAPR) : 100
    filtered = filtered.filter((p) => p.rateAPR >= minAPRNum && p.rateAPR <= maxAPRNum)

    // Min income filter
    if (minIncome) {
      const minIncomeNum = Number.parseFloat(minIncome)
      filtered = filtered.filter((p) => p.minIncome <= minIncomeNum)
    }

    // Min credit score filter
    if (minCreditScore) {
      const minCreditScoreNum = Number.parseInt(minCreditScore, 10)
      filtered = filtered.filter((p) => p.minCreditScore <= minCreditScoreNum)
    }

    return filtered
  }, [products, searchQuery, selectedType, minAPR, maxAPR, minIncome, minCreditScore])

  const handleLogout = async (): Promise<void> => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      toast.success("Logout SuccessFully")
      router.push("/login")
    } catch (err) {
      toast.error("Something went Wrong")
      console.error("Logout error:", err)
    }
  }

  const handleAskAbout = (product: LoanProduct): void => {
    setSelectedProduct(product)
    setChatOpen(true)
  }

  const resetFilters = (): void => {
    setSearchQuery("")
    setSelectedType("all")
    setMinAPR("")
    setMaxAPR("")
    setMinIncome("")
    setMinCreditScore("")
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">All Loan Products</h1>
              <p className="text-muted-foreground">Browse and compare loan options</p>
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

        {/* Filters */}
        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Filters</h2>
            <Button variant="outline" size="sm" onClick={resetFilters}>
              Reset
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {/* Search */}
            <div className="lg:col-span-2 space-y-2">
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Bank or product name"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>

            {/* Loan Type */}
            <div className="space-y-2">
              <Label htmlFor="loanType">Loan Type</Label>
              <Select value={selectedType} onValueChange={(value) => setSelectedType(value as LoanType | "all")}>
                <SelectTrigger id="loanType">
                  <SelectValue placeholder="All types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All types</SelectItem>
                  <SelectItem value="PERSONAL">Personal</SelectItem>
                  <SelectItem value="EDUCATION">Education</SelectItem>
                  <SelectItem value="HOME">Home</SelectItem>
                  <SelectItem value="VEHICLE">Vehicle</SelectItem>
                  <SelectItem value="CREDIT_LINE">Credit Line</SelectItem>
                  <SelectItem value="DEBT_CONSOLIDATION">Debt Consolidation</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Min APR */}
            <div className="space-y-2">
              <Label htmlFor="minAPR">Min APR %</Label>
              <Input
                id="minAPR"
                type="number"
                placeholder="Min"
                value={minAPR}
                onChange={(e) => setMinAPR(e.target.value)}
                min="0"
                max="50"
                step="0.1"
              />
            </div>

            {/* Max APR */}
            <div className="space-y-2">
              <Label htmlFor="maxAPR">Max APR %</Label>
              <Input
                id="maxAPR"
                type="number"
                placeholder="Max"
                value={maxAPR}
                onChange={(e) => setMaxAPR(e.target.value)}
                min="0"
                max="50"
                step="0.1"
              />
            </div>

            {/* Min Income */}
            <div className="lg:col-span-2 space-y-2">
              <Label htmlFor="minIncome">Min Annual Income ₹</Label>
              <Input
                id="minIncome"
                type="number"
                placeholder="Enter income"
                value={minIncome}
                onChange={(e) => setMinIncome(e.target.value)}
                min="0"
                step="100000"
                className="mt-1"
              />
            </div>

            {/* Min Credit Score */}
            <div className="space-y-2">
              <Label htmlFor="minCreditScore">Min Credit Score</Label>
              <Input
                id="minCreditScore"
                type="number"
                placeholder="Score"
                value={minCreditScore}
                onChange={(e) => setMinCreditScore(e.target.value)}
                min="300"
                max="900"
              />
            </div>
          </div>
        </Card>

        {/* Products Grid */}
        {loading ? (
          <ShimmerGrid count={12} />
        ) : (
          <>
            <div className="mb-4 text-sm text-muted-foreground">
              Found {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onAskAbout={handleAskAbout} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No products found matching your filters.</p>
                <Button variant="outline" onClick={resetFilters}>
                  Reset Filters
                </Button>
              </div>
            )}
          </>
        )}

        {/* Navigation */}
        <div className="text-center text-sm text-muted-foreground mt-12">
          <p>
            <Button variant="link" className="p-0 h-auto cursor-pointer" onClick={() => router.push("/dashboard")}>
              Back to Dashboard
            </Button>
          </p>
        </div>
      </div>

      {/* Chat Drawer */}
      <ChatDrawer open={chatOpen} product={selectedProduct} onOpenChange={setChatOpen} />
    </main>
  )
}