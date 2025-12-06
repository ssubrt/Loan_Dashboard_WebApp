import { z } from "zod"

// Authentication Schemas
export const LoginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

export const RegisterSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  displayName: z.string().min(2, "Display name must be at least 2 characters"),
})

export const ChatRequestSchema = z.object({
  productId: z.string().min(1, "Product ID is required"),
  message: z.string().min(1, "Message cannot be empty").max(1000, "Message too long"),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      }),
    )
    .default([]),
})

export const ProductFilterSchema = z.object({
  search: z.string().optional(),
  minAPR: z.coerce.number().min(0).optional(),
  maxAPR: z.coerce.number().max(50).optional(),
  minIncome: z.coerce.number().min(0).optional(),
  minCreditScore: z.coerce.number().min(0).max(900).optional(),
  type: z.enum(["PERSONAL", "EDUCATION", "VEHICLE", "HOME", "CREDIT_LINE", "DEBT_CONSOLIDATION"]).optional(),
})

export type LoginInput = z.infer<typeof LoginSchema>
export type RegisterInput = z.infer<typeof RegisterSchema>
export type ChatRequestInput = z.infer<typeof ChatRequestSchema>
export type ProductFilterInput = z.infer<typeof ProductFilterSchema>
