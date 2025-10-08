import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import "@/styles/globals.css"

export const metadata: Metadata = {
  title: "infoBlizz - Tech News & Financial Information",
  description: "Get the latest Tech News, financial information, and market insights from infoBlizz. Stay updated with breaking news, analysis, and expert opinions.",
  generator: "infoBlizz CMS",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SiteHeader />
          <main className="min-h-dvh">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}
