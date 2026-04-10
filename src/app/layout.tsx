import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import QueryProvider from "@/providers/QueryProvider"
import { BackgroundGrid } from "@/components/BackgroundGrid"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Study Planner - Smart Timetable Generator",
  description: "AI-powered study planner and timetable generator to optimize your learning schedule",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <QueryProvider>
          <BackgroundGrid />
          {children}
        </QueryProvider>
      </body>
    </html>
  )
}
