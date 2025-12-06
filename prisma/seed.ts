

import { PrismaClient } from "../app/generated/prisma/client.js"
import { Pool } from "pg"
import { PrismaPg } from "@prisma/adapter-pg"

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set. Check your .env file.")
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

interface SeedProduct {
  id: string
  name: string
  bank: string
  type: "PERSONAL" | "EDUCATION" | "VEHICLE" | "HOME" | "CREDIT_LINE" | "DEBT_CONSOLIDATION"
  rateAPR: number
  minIncome: number
  minCreditScore: number
  tenureMinMonths: number
  tenureMaxMonths: number
  processingFeePct: number
  prepaymentAllowed: boolean
  disbursalSpeed: string
  docsLevel: string
  summary: string
  features: string[]
  faq: Array<{ q: string; a: string }>
}

const seedProducts: SeedProduct[] = [
  {
    id: "prod_001",
    name: "Quick Personal Loan",
    bank: "ICICI Bank",
    type: "PERSONAL",
    rateAPR: 8.5,
    minIncome: 300000,
    minCreditScore: 650,
    tenureMinMonths: 12,
    tenureMaxMonths: 60,
    processingFeePct: 1.5,
    prepaymentAllowed: true,
    disbursalSpeed: "fast",
    docsLevel: "minimal",
    summary: "Quick personal loan with minimal documentation",
    features: ["Fast Disbursal", "Low APR", "Flexible Tenure"],
    faq: [
      { q: "What is the processing time?", a: "2-3 business days" },
      { q: "Can I prepay?", a: "Yes, no penalty" },
    ],
  },
  {
    id: "prod_002",
    name: "Education Loan Premium",
    bank: "State Bank of India",
    type: "EDUCATION",
    rateAPR: 6.5,
    minIncome: 500000,
    minCreditScore: 700,
    tenureMinMonths: 24,
    tenureMaxMonths: 120,
    processingFeePct: 0.5,
    prepaymentAllowed: true,
    disbursalSpeed: "standard",
    docsLevel: "standard",
    summary: "Education loan for higher studies with low interest rate",
    features: ["Low APR", "Salary > 500K Eligible", "Credit Score ≥ 700"],
    faq: [
      { q: "Can I study abroad?", a: "Yes, for approved institutions" },
      { q: "Grace period?", a: "1 year after course" },
    ],
  },
  {
    id: "prod_003",
    name: "Home Loan Basic",
    bank: "HDFC Bank",
    type: "HOME",
    rateAPR: 7.8,
    minIncome: 1000000,
    minCreditScore: 750,
    tenureMinMonths: 120,
    tenureMaxMonths: 360,
    processingFeePct: 0.75,
    prepaymentAllowed: true,
    disbursalSpeed: "standard",
    docsLevel: "standard",
    summary: "Affordable home loan with competitive rates",
    features: ["No Prepayment Penalty", "Credit Score ≥ 750", "Flexible Tenure"],
    faq: [
      { q: "Maximum loan amount?", a: "Up to 10 crore" },
      { q: "Processing time?", a: "15-30 days" },
    ],
  },
  {
    id: "prod_004",
    name: "Auto Loan Express",
    bank: "Axis Bank",
    type: "VEHICLE",
    rateAPR: 9.2,
    minIncome: 400000,
    minCreditScore: 600,
    tenureMinMonths: 24,
    tenureMaxMonths: 84,
    processingFeePct: 2.0,
    prepaymentAllowed: true,
    disbursalSpeed: "fast",
    docsLevel: "minimal",
    summary: "Fast auto loan for car and bike purchase",
    features: ["Fast Disbursal", "No Docs", "Limited-Time Offer"],
    faq: [
      { q: "Can I use it for used vehicles?", a: "Yes, up to 5 years old" },
      { q: "Insurance required?", a: "Yes, compulsory" },
    ],
  },
  {
    id: "prod_005",
    name: "Debt Consolidation Loan",
    bank: "Kotak Mahindra",
    type: "DEBT_CONSOLIDATION",
    rateAPR: 7.5,
    minIncome: 600000,
    minCreditScore: 700,
    tenureMinMonths: 36,
    tenureMaxMonths: 84,
    processingFeePct: 1.0,
    prepaymentAllowed: true,
    disbursalSpeed: "fast",
    docsLevel: "standard",
    summary: "Consolidate multiple debts into one easy payment",
    features: ["Low APR", "Flexible Tenure", "Quick Approval"],
    faq: [
      { q: "Can I refinance?", a: "Yes, after 1 year" },
      { q: "Pre-closure charges?", a: "Nil" },
    ],
  },
  {
    id: "prod_006",
    name: "Overdraft Facility",
    bank: "IndusInd Bank",
    type: "CREDIT_LINE",
    rateAPR: 10.5,
    minIncome: 800000,
    minCreditScore: 720,
    tenureMinMonths: 0,
    tenureMaxMonths: 60,
    processingFeePct: 0.25,
    prepaymentAllowed: true,
    disbursalSpeed: "fast",
    docsLevel: "minimal",
    summary: "Flexible credit line for your business needs",
    features: ["Flexible Tenure", "Low Docs", "Instant Approval"],
    faq: [
      { q: "How much can I borrow?", a: "Up to 10x monthly salary" },
      { q: "Processing fee?", a: "0.25%" },
    ],
  },
  {
    id: "prod_007",
    name: "Personal Loan Premium",
    bank: "Bajaj Finserv",
    type: "PERSONAL",
    rateAPR: 8.0,
    minIncome: 400000,
    minCreditScore: 700,
    tenureMinMonths: 12,
    tenureMaxMonths: 60,
    processingFeePct: 1.0,
    prepaymentAllowed: true,
    disbursalSpeed: "fast",
    docsLevel: "minimal",
    summary: "Premium personal loan with special benefits",
    features: ["Low APR", "Fast Disbursal", "Salary > 400K Eligible"],
    faq: [
      { q: "Any hidden charges?", a: "No, transparent pricing" },
      { q: "Top-up available?", a: "Yes" },
    ],
  },
  {
    id: "prod_008",
    name: "Education Plus Loan",
    bank: "Bank of Baroda",
    type: "EDUCATION",
    rateAPR: 7.0,
    minIncome: 450000,
    minCreditScore: 680,
    tenureMinMonths: 24,
    tenureMaxMonths: 120,
    processingFeePct: 0.75,
    prepaymentAllowed: true,
    disbursalSpeed: "standard",
    docsLevel: "standard",
    summary: "Education loan with scholarship assistance",
    features: ["Low APR", "Credit Score ≥ 680", "Flexible Tenure"],
    faq: [
      { q: "Scholarship integration?", a: "Yes, partial reduction available" },
      { q: "Co-applicant needed?", a: "Recommended" },
    ],
  },
  {
    id: "prod_009",
    name: "Home Loan Special",
    bank: "IDBI Bank",
    type: "HOME",
    rateAPR: 7.2,
    minIncome: 900000,
    minCreditScore: 700,
    tenureMinMonths: 180,
    tenureMaxMonths: 300,
    processingFeePct: 0.5,
    prepaymentAllowed: true,
    disbursalSpeed: "standard",
    docsLevel: "standard",
    summary: "Special home loan offer with cashback",
    features: ["No Prepayment", "Limited-Time Offer", "Salary > 900K Eligible"],
    faq: [
      { q: "Cashback amount?", a: "Up to 1% of loan amount" },
      { q: "Lock-in period?", a: "No" },
    ],
  },
  {
    id: "prod_010",
    name: "Quick Bike Loan",
    bank: "Yes Bank",
    type: "VEHICLE",
    rateAPR: 9.5,
    minIncome: 300000,
    minCreditScore: 600,
    tenureMinMonths: 24,
    tenureMaxMonths: 72,
    processingFeePct: 2.5,
    prepaymentAllowed: true,
    disbursalSpeed: "fast",
    docsLevel: "minimal",
    summary: "Quick two-wheeler loan with instant approval",
    features: ["Fast Disbursal", "No Docs", "Quick Approval"],
    faq: [
      { q: "Age limit for bikes?", a: "Any age accepted" },
      { q: "Tenure options?", a: "24 to 72 months" },
    ],
  },
  {
    id: "prod_011",
    name: "Business Loan Flex",
    bank: "ICICI Bank",
    type: "CREDIT_LINE",
    rateAPR: 11.5,
    minIncome: 1000000,
    minCreditScore: 680,
    tenureMinMonths: 12,
    tenureMaxMonths: 84,
    processingFeePct: 2.0,
    prepaymentAllowed: true,
    disbursalSpeed: "fast",
    docsLevel: "standard",
    summary: "Flexible business line of credit",
    features: ["Flexible Tenure", "Low Docs", "Fast Disbursal"],
    faq: [
      { q: "For startups?", a: "Yes, if registered 3+ years" },
      { q: "Collateral required?", a: "Unsecured available" },
    ],
  },
  {
    id: "prod_012",
    name: "Personal Loan Saver",
    bank: "HSBC",
    type: "PERSONAL",
    rateAPR: 8.2,
    minIncome: 350000,
    minCreditScore: 640,
    tenureMinMonths: 12,
    tenureMaxMonths: 60,
    processingFeePct: 0.9,
    prepaymentAllowed: true,
    disbursalSpeed: "standard",
    docsLevel: "minimal",
    summary: "Personal loan with competitive rates and low fees",
    features: ["Low APR", "No Prepayment", "Salary > 350K Eligible"],
    faq: [
      { q: "Balance transfer available?", a: "Yes, from credit cards" },
      { q: "EMI modification?", a: "Yes, after 6 months" },
    ],
  },
]

async function main(): Promise<void> {
  try {
    console.log("🌱 Starting database seeding...")

    await prisma.loanProduct.deleteMany()
    console.log("✓ Cleared existing products")

    for (const product of seedProducts) {
      await prisma.loanProduct.create({
        data: {
          id: product.id,
          name: product.name,
          bank: product.bank,
          type: product.type,
          rateAPR: product.rateAPR,
          minIncome: product.minIncome,
          minCreditScore: product.minCreditScore,
          tenureMinMonths: product.tenureMinMonths,
          tenureMaxMonths: product.tenureMaxMonths,
          processingFeePct: product.processingFeePct,
          prepaymentAllowed: product.prepaymentAllowed,
          disbursalSpeed: product.disbursalSpeed,
          docsLevel: product.docsLevel,
          summary: product.summary,
          features: product.features,
          faq: product.faq,
          terms: {},
        },
      })
    }

    console.log("✓ Seeded 12 loan products")

    const bcryptJs = await import("bcryptjs")
    const hashedPassword = await bcryptJs.default.hash("password123", 10)

    await prisma.user.upsert({
      where: { email: "test@example.com" },
      update: {},
      create: {
        email: "test@example.com",
        password: hashedPassword,
        displayName: "Test User",
      },
    })

    console.log("✓ Created demo user (test@example.com / password123)")
    console.log("✅ Database seeding completed successfully!")
  } catch (error) {
    console.error("❌ Seeding failed:", error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

main()
