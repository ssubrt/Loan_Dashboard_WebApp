import { type NextRequest, NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"
import { prisma } from "@/lib/prisma"
import { ChatRequestSchema } from "@/app/lib/validation"
import type { ApiResponse } from "@/lib/types"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<string>>> {
  try {
    const userId = request.headers.get("x-user-id")
    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 },
      )
    }

    const body = await request.json()

    const validation = ChatRequestSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: validation.error.issues?.[0]?.message || "Invalid request",
        },
        { status: 400 },
      )
    }

    const { productId, message, history } = validation.data

    const product = await prisma.loanProduct.findUnique({
      where: { id: productId },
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

    await prisma.chatMessage.create({
      data: {
        userId,
        productId,
        role: "user",
        content: message,
      },
    })

    const productContext = `
You are a helpful loan assistant. Answer questions only about this specific loan product:

Product Name: ${product.name}
Bank: ${product.bank}
Loan Type: ${product.type}
APR Rate: ${product.rateAPR}%
Minimum Income Required: ₹${product.minIncome.toLocaleString("en-IN")}
Minimum Credit Score: ${product.minCreditScore}
Tenure: ${product.tenureMinMonths} - ${product.tenureMaxMonths} months
Processing Fee: ${product.processingFeePct}%
Prepayment Allowed: ${product.prepaymentAllowed ? "Yes" : "No"}
Disbursal Speed: ${product.disbursalSpeed}
Documentation Level: ${product.docsLevel}
Summary: ${product.summary || "N/A"}

FAQ:
${
  Array.isArray(product.faq)
    ? (product.faq
        .filter((item): item is Record<string, string> => typeof item === "object" && item !== null && "q" in item && "a" in item)
        .map((item) => `Q: ${String(item.q)}\nA: ${String(item.a)}`)
        .join("\n\n"))
    : "No FAQs available"
}

Important: Only answer questions based on the above information. If the user asks about something not related to this loan product, politely decline and refocus the conversation on this product. If you don't know the answer, say "I don't have that information for this product."
    `

    const conversationHistory = history.map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }))

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

    const chat = model.startChat({
      history: conversationHistory,
      generationConfig: {
        maxOutputTokens: 500,
        temperature: 0.7,
      },
    })

    const result = await chat.sendMessage(`${productContext}\n\nUser Question: ${message}`)

    const aiResponse = result.response.text()

    await prisma.chatMessage.create({
      data: {
        userId,
        productId,
        role: "assistant",
        content: aiResponse,
      },
    })

    return NextResponse.json(
      {
        success: true,
        data: aiResponse,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[AI Chat Error]", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to get AI response",
      },
      { status: 500 },
    )
  }
}
