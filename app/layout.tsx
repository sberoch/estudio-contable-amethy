import { Outfit, DM_Sans, Source_Code_Pro } from "next/font/google"
import type { Metadata } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"
import { Toaster } from "@/components/ui/sonner"
import { cn } from "@/lib/utils"

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin", "latin-ext"],
  variable: "--font-source-code-pro",
})

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
})

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "Amethy Consulting | Gestion Empresarial y Consultoria Organizativa",
  description:
    "Brindamos un servicio personalizado para emprendedores y empresas. Gestion administrativa, fiscal, recursos humanos y consultoria organizativa.",
  openGraph: {
    title: "Amethy Consulting",
    description:
      "Gestion empresarial de consultoria organizativa. Servicios administrativos, fiscales, de RRHH y consultoria para tu empresa.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={cn("antialiased", outfit.variable, dmSans.variable, sourceCodePro.variable)}
    >
      <body className="font-sans">
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
