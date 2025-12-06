import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "./lib/auth"


const protectedRoutes = ["/dashboard", "/products"]
const publicRoutes = ["/login", "/register"]

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Get token from cookie
  const token = request.cookies.get("auth-token")?.value

  const isAuthenticated = token && verifyToken(token) !== null
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route))
  const isPublicRoute = publicRoutes.some((route) => pathname.startsWith(route))

  // If accessing protected route without token, redirect to login
  if (isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // If accessing public route with token, redirect to dashboard
  if (isPublicRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  if (isAuthenticated) {
    const payload = verifyToken(token)
    const requestHeaders = new Headers(request.headers)
    if (payload) {
      requestHeaders.set("x-user-id", payload.userId)
      requestHeaders.set("x-user-email", payload.email)
    }
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
}
