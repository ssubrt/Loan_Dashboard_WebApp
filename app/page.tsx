"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Home(): React.JSX.Element {
  const router = useRouter()

  useEffect(() => {
    router.replace("/login")
  }, [router])

  return <></>
}
