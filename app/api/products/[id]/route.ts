import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import type { ApiResponse, LoanProduct } from "@/lib/types"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } },
): Promise<NextResponse<ApiResponse<LoanProduct>>> {
  try {
    const { id } = params

    const product = await prisma.loanProduct.findUnique({
      where: { id },
    })

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          error: "Product not found",
        },
        { status: 404 },
      )
    }

    interface FaqItem {
      q: string
      a: string
    }

    const parseFaqArray = (faqData: unknown): Array<{ q: string; a: string }> => {
      if (!Array.isArray(faqData)) return []
      
      return faqData
        .filter((item): item is Record<string, unknown> => {
          if (typeof item !== "object" || item === null) return false
          return "q" in item && "a" in item && typeof item.q === "string" && typeof item.a === "string"
        })
        .map((item) => ({ q: String(item.q), a: String(item.a) }))
    }

    const transformedProduct: LoanProduct = {
      ...product,
      disbursalSpeed: product.disbursalSpeed as LoanProduct["disbursalSpeed"],
      docsLevel: product.docsLevel as LoanProduct["docsLevel"],
      features: Array.isArray(product.features)
        ? (product.features.filter((f): f is string => typeof f === "string") as string[])
        : [],
      faq: parseFaqArray(product.faq),
      terms:
        typeof product.terms === "object" && product.terms !== null && !Array.isArray(product.terms)
          ? (product.terms as Record<string, unknown>)
          : {},
    }

    return NextResponse.json(
      {
        success: true,
        data: transformedProduct,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[Product Detail Error]", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch product",
      },
      { status: 500 },
    )
  }
}
