import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _playfair = Playfair_Display({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Consumer Recovery Agency | Professional Fund Recovery Services",
  description:
    "Expert fund recovery services for fraud, scams, and unauthorized charges. Free consultation, no upfront fees. Email consumer.recovery@outlook.com",
  keywords:
    "fund recovery, consumer protection, fraud recovery, financial recovery, scam recovery, unauthorized charges, investment fraud, identity theft recovery",
  openGraph: {
    title: "Consumer Recovery Agency | Recover What's Rightfully Yours",
    description:
      "Professional fund recovery services. Over $30 billion recovered for 10,000+ consumers. Free consultation available.",
    type: "website",
  },
    generator: 'v0.app'
}

export const viewport = {
  themeColor: "#1e3a8a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body><script id="chatway" async="true" src="https://cdn.chatway.app/widget.js?id=6ifpvET2auYB"></script>
    </html>
  )
}
