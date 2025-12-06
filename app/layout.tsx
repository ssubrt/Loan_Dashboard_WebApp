import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast"
import { ThemeProvider } from "@/components/theme-provider"

// @ts-ignore: No type declarations for side-effect import of './globals.css'
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Loan Dashboard WebApp",
  description: "Find your perfect loan match with AI-powered recommendations",
  generator: "Loan Dashboard",
  icons: {
    icon: [
      {
        url: "/loan.png",
        type: "image/svg+xml",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        <ThemeProvider>
          <Toaster />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
