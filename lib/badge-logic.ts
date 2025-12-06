import type { LoanProduct, Badge } from "./types"

/**
 * Generates dynamic badges for loan products based on their attributes.
 * Ensures a minimum of 3 badges are always returned for consistency.
 * 
 * Badge Priority (in order):
 * 1. APR-based badges (Low/Medium/High APR)
 * 2. Disbursal speed badges
 * 3. Documentation level badges
 * 4. Prepayment badges
 * 5. Tenure flexibility badges
 * 6. Processing fee badges
 * 7. Eligibility badges (Income/Credit Score)
 * 8. Special offer badges
 */
export function generateBadges(product: LoanProduct): Badge[] {
  const badges: Badge[] = []

  // Priority 1: APR-based badges (always add one)
  if (product.rateAPR <= 7.5) {
    badges.push({ label: "Low APR", variant: "default" })
  } else if (product.rateAPR <= 10) {
    badges.push({ label: "Competitive Rate", variant: "secondary" })
  } else {
    badges.push({ label: `${product.rateAPR}% APR`, variant: "outline" })
  }

  // Priority 2: Disbursal speed badge
  if (product.disbursalSpeed === "fast") {
    badges.push({ label: "Fast Disbursal", variant: "default" })
  } else if (product.disbursalSpeed === "standard") {
    badges.push({ label: "Standard Processing", variant: "secondary" })
  }

  // Priority 3: Documentation badge
  if (product.docsLevel === "minimal") {
    badges.push({ label: "Minimal Docs", variant: "default" })
  } else if (product.docsLevel === "standard") {
    badges.push({ label: "Standard Docs", variant: "outline" })
  }

  // Priority 4: Prepayment badge
  if (product.prepaymentAllowed) {
    badges.push({ label: "No Prepayment Penalty", variant: "secondary" })
  } else {
    badges.push({ label: "Prepayment Charges Apply", variant: "outline" })
  }

  // Priority 5: Tenure flexibility badge
  const tenureRange = product.tenureMaxMonths - product.tenureMinMonths
  if (tenureRange >= 48) {
    badges.push({ label: "Flexible Tenure", variant: "secondary" })
  } else if (tenureRange >= 24) {
    badges.push({ label: "Moderate Tenure", variant: "outline" })
  }

  // Priority 6: Processing fee badge
  if (product.processingFeePct === 0) {
    badges.push({ label: "Zero Processing Fee", variant: "default" })
  } else if (product.processingFeePct <= 1) {
    badges.push({ label: "Low Processing Fee", variant: "secondary" })
  }

  // Priority 7: Eligibility badges
  if (product.minIncome >= 500000) {
    badges.push({ label: `₹${(product.minIncome / 100000).toFixed(1)}L+ Income`, variant: "outline" })
  }

  if (product.minCreditScore >= 750) {
    badges.push({ label: `${product.minCreditScore}+ CIBIL`, variant: "outline" })
  } else if (product.minCreditScore >= 700) {
    badges.push({ label: `${product.minCreditScore}+ Score`, variant: "outline" })
  }

  // Priority 8: Special offers
  if (product.processingFeePct <= 0.5 && product.processingFeePct > 0) {
    badges.push({ label: "Limited-Time Offer", variant: "destructive" })
  }

  // Loan type specific badges
  switch (product.type) {
    case "EDUCATION":
      badges.push({ label: "Education Loan", variant: "secondary" })
      break
    case "HOME":
      badges.push({ label: "Home Loan", variant: "secondary" })
      break
    case "VEHICLE":
      badges.push({ label: "Vehicle Loan", variant: "secondary" })
      break
    case "PERSONAL":
      badges.push({ label: "Personal Loan", variant: "secondary" })
      break
    case "CREDIT_LINE":
      badges.push({ label: "Credit Line", variant: "secondary" })
      break
    case "DEBT_CONSOLIDATION":
      badges.push({ label: "Debt Consolidation", variant: "secondary" })
      break
  }

  // Ensure minimum 3 badges are always returned
  if (badges.length < 3) {
    // Add generic badges if we don't have enough
    if (!badges.some(b => b.label.includes("Tenure"))) {
      badges.push({ label: `${product.tenureMinMonths}-${product.tenureMaxMonths}mo`, variant: "outline" })
    }
    if (!badges.some(b => b.label.includes("Bank"))) {
      badges.push({ label: product.bank, variant: "outline" })
    }
    if (badges.length < 3) {
      badges.push({ label: "Verified Product", variant: "secondary" })
    }
  }

  // Return top 4 most relevant badges for clean UI
  return badges.slice(0, 4)
}
