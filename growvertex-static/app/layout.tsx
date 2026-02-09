import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GrowVertex | AI Automation for Local Businesses USA & Canada',
  description: 'AI automation agency for local businesses. Automate lead generation, local SEO, CRM workflows. Serving USA & Canada.',
  keywords: 'AI automation, local business automation, local SEO, CRM automation, USA, Canada',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/growvertex-logo.png" />
      </head>
      <body>{children}</body>
    </html>
  )
}