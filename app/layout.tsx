import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import StoreProvider from "@/components/providers"
import ThemeProvider from "@/components/theme-provider"
import AuthGuard from "@/components/auth-guard"
import Navbar from "@/components/shared/navbar"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "NextStore",
  description: "Online store built with Next.js",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <StoreProvider>
            <AuthGuard>
              <Navbar />
              <main className="min-h-[calc(100vh-3.5rem)]">{children}</main>
            </AuthGuard>
          </StoreProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

