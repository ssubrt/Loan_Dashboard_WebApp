// Loan Product Types
export type LoanType = "PERSONAL" | "EDUCATION" | "VEHICLE" | "HOME" | "CREDIT_LINE" | "DEBT_CONSOLIDATION"
export type ChatRole = "user" | "assistant"
export type DisbursalSpeed = "fast" | "standard" | "slow"
export type DocsLevel = "minimal" | "standard" | "extensive"

export interface Badge {
  label: string
  variant: "default" | "secondary" | "outline" | "destructive"
}

export interface LoanProduct {
  id: string
  name: string
  bank: string
  type: LoanType
  rateAPR: number
  minIncome: number
  minCreditScore: number
  tenureMinMonths: number
  tenureMaxMonths: number
  processingFeePct: number
  prepaymentAllowed: boolean
  disbursalSpeed: DisbursalSpeed
  docsLevel: DocsLevel
  summary: string | null
  features: string[]
  faq: Array<{ q: string; a: string }>
  terms: Record<string, unknown>
}

export interface ChatMessage {
  id: string
  userId: string
  productId: string
  role: ChatRole
  content: string
  createdAt: Date
}

export interface User {
  id: string
  email: string
  displayName: string | null
  createdAt: Date
  updatedAt: Date
}

export interface JwtPayload {
  userId: string
  email: string
  iat?: number
  exp?: number
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface ChatRequest {
  productId: string
  message: string
  history: Array<{ role: ChatRole; content: string }>
}

export interface ProductFilterParams {
  search?: string
  minAPR?: number
  maxAPR?: number
  minIncome?: number
  minCreditScore?: number
  type?: LoanType
}
