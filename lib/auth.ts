import jwt from "jsonwebtoken"
import type { JwtPayload } from "./types"

const JWT_SECRET = process.env.JWT_SECRET! || "fallback-secret-key"

export function generateToken(userId: string, email: string): string {
  return jwt.sign(
    {
      userId,
      email,
    } as JwtPayload,
    JWT_SECRET,
    { expiresIn: "3d" },
  )
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload
    return decoded
  } catch {
    return null
  }
}

export function decodeToken(token: string): JwtPayload | null {
  try {
    const decoded = jwt.decode(token) as JwtPayload
    return decoded
  } catch {
    return null
  }
}
