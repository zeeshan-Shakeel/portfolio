"use client"

import type React from "react"

import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "next-themes"

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // <CHANGE> Added ThemeProvider for dark/light mode support
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      {children}
      <Analytics />
    </ThemeProvider>
  )
}
