"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { List, X } from "@phosphor-icons/react"
import { useState, useEffect } from "react"

import { NAV_LINKS, CONTACT } from "@/lib/constants"
import { cn } from "@/lib/utils"

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 bg-foreground transition-all duration-500",
          scrolled ? "shadow-[0_1px_0_0_rgba(0,0,0,0.2)] backdrop-blur-xl" : ""
        )}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 lg:px-10">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Image
              src="/images/logo.png"
              alt="Amethy Consulting"
              width={416}
              height={158}
              className="h-16 w-auto"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-10 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-[0.8125rem] font-medium tracking-wide transition-colors",
                  pathname === link.href
                    ? "text-white"
                    : "text-white/60 hover:text-white"
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-teal" />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-white px-6 py-2.5 text-[0.8125rem] font-medium text-foreground transition-all hover:scale-[0.98] hover:bg-white/90 active:scale-[0.96] lg:inline-flex"
          >
            Contactanos
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 lg:hidden"
            aria-label="Menu"
          >
            {open ? (
              <X className="h-5 w-5 text-white" weight="bold" />
            ) : (
              <List className="h-5 w-5 text-white" weight="bold" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {open && (
        <div className="fixed inset-0 z-40 bg-background lg:hidden">
          <div className="flex min-h-[100dvh] flex-col justify-center px-8">
            <nav className="space-y-2">
              {NAV_LINKS.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="animate-fade-up block font-heading text-[2rem] font-bold tracking-tight text-foreground"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-fade-up mt-10 inline-flex w-fit rounded-full bg-foreground px-8 py-3.5 text-base font-medium text-white"
              style={{ animationDelay: "320ms" }}
            >
              Escribinos por WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  )
}
