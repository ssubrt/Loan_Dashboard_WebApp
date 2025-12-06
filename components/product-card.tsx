"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { generateBadges } from "@/lib/badge-logic"
import type { LoanProduct } from "@/lib/types"

interface ProductCardProps {
  product: LoanProduct
  isBestMatch?: boolean
  onAskAbout: (product: LoanProduct) => void
}

export function ProductCard({ product, isBestMatch = false, onAskAbout }: ProductCardProps) {
  const badges = generateBadges(product)

  return (
    <Card className={`flex flex-col gap-4 ${isBestMatch ? "border-2 border-primary bg-primary/5" : ""}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            {isBestMatch && (
              <Badge variant="default" className="mb-2">
                Best Match
              </Badge>
            )}
            <CardTitle className="text-xl">{product.name}</CardTitle>
            <CardDescription>{product.bank}</CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{product.rateAPR}%</div>
            <div className="text-xs text-muted-foreground">APR</div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 flex-1">
        <p className="text-sm text-muted-foreground">{product.summary}</p>

        <div className="flex flex-wrap gap-2">
          {badges.map((badge, idx) => (
            <Badge key={idx} variant={badge.variant}>
              {badge.label}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 py-2 text-sm">
          <div className="border-t pt-2">
            <div className="font-semibold">Min Income</div>
            <div className="text-muted-foreground">₹{(product.minIncome / 100000).toFixed(1)}L</div>
          </div>
          <div className="border-t pt-2">
            <div className="font-semibold">Min Credit Score</div>
            <div className="text-muted-foreground">{product.minCreditScore}</div>
          </div>
          <div className="border-t pt-2">
            <div className="font-semibold">Tenure</div>
            <div className="text-muted-foreground">
              {product.tenureMinMonths}-{product.tenureMaxMonths} months
            </div>
          </div>
          <div className="border-t pt-2">
            <div className="font-semibold">Processing Fee</div>
            <div className="text-muted-foreground">{product.processingFeePct}%</div>
          </div>
        </div>

        <Button onClick={() => onAskAbout(product)} className="mt-auto w-full cursor-pointer">
          Ask About Product
        </Button>
      </CardContent>
    </Card>
  )
}
