import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { ProductFilterSchema } from "@/app/lib/validation"
import type { ApiResponse, LoanProduct } from "@/lib/types"

export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse<LoanProduct[]>>> {
  try {
    const searchParams = request.nextUrl.searchParams

    const filterValidation = ProductFilterSchema.safeParse({
      search: searchParams.get("search") || undefined,
      minAPR: searchParams.get("minAPR") || undefined,
      maxAPR: searchParams.get("maxAPR") || undefined,
      minIncome: searchParams.get("minIncome") || undefined,
      minCreditScore: searchParams.get("minCreditScore") || undefined,
      type: searchParams.get("type") || undefined,
    })

    if (!filterValidation.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid filter parameters",
        },
        { status: 400 },
      )
    }

    const filters = filterValidation.data

    const whereConditions: Record<string, unknown> = {}

    if (filters.search) {
      whereConditions.OR = [
        { name: { contains: filters.search, mode: "insensitive" } },
        { bank: { contains: filters.search, mode: "insensitive" } },
      ]
    }

    if (filters.minAPR !== undefined || filters.maxAPR !== undefined) {
      whereConditions.rateAPR = {}
      if (filters.minAPR !== undefined) {
        ;(whereConditions.rateAPR as Record<string, number>).gte = filters.minAPR
      }
      if (filters.maxAPR !== undefined) {
        ;(whereConditions.rateAPR as Record<string, number>).lte = filters.maxAPR
      }
    }

    if (filters.minIncome !== undefined) {
      whereConditions.minIncome = { lte: filters.minIncome }
    }

    if (filters.minCreditScore !== undefined) {
      whereConditions.minCreditScore = { lte: filters.minCreditScore }
    }

    if (filters.type) {
      whereConditions.type = filters.type
    }

    const products = await prisma.loanProduct.findMany({
      where: whereConditions,
      orderBy: { rateAPR: "asc" },
    })

    const transformedProducts: LoanProduct[] = products.map((p) => ({
      ...p,
      disbursalSpeed: p.disbursalSpeed as LoanProduct["disbursalSpeed"],
      docsLevel: p.docsLevel as LoanProduct["docsLevel"],
      features: Array.isArray(p.features) ? (p.features as string[]) : [],
      faq: Array.isArray(p.faq) ? (p.faq as Array<{ q: string; a: string }>) : [],
      terms: typeof p.terms === "object" && p.terms !== null && !Array.isArray(p.terms) ? (p.terms as Record<string, unknown>) : {},
    }))

    return NextResponse.json(
      {
        success: true,
        data: transformedProducts,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[Products Error]", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch products",
      },
      { status: 500 },
    )
  }
}
