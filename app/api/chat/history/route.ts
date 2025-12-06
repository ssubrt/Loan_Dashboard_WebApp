import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import type { ApiResponse, ChatMessage } from "@/lib/types"

export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse<ChatMessage[]>>> {
  try {
    const userId = request.headers.get("x-user-id")
    const productId = request.nextUrl.searchParams.get("productId")

    if (!userId || !productId) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required parameters",
        },
        { status: 400 },
      )
    }

    const messages = await prisma.chatMessage.findMany({
      where: {
        userId,
        productId,
      },
      orderBy: { createdAt: "asc" },
    })

    return NextResponse.json(
      {
        success: true,
        data: messages,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[Chat History Error]", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch chat history",
      },
      { status: 500 },
    )
  }
}
