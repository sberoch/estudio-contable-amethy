import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

import { Button } from "@/components/ui/button"
import { CONTACT } from "@/lib/constants"

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-foreground py-24 lg:py-28">
      {/* Gradient blobs */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[oklch(0.35_0.16_285)] opacity-40 blur-[100px]" />
      <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[oklch(0.55_0.10_185)] opacity-20 blur-[80px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Text - left aligned, asymmetric */}
        <div className="lg:col-span-7">
          <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl lg:text-5xl">
            Listo para ordenar
            <br />
            tu empresa?
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/50">
            Contactanos hoy y recibiras asesoramiento personalizado para la
            situacion de tu empresa o emprendimiento.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 bg-white text-foreground transition-transform duration-150 hover:bg-white/90 active:scale-[0.98]"
          >
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escribinos por WhatsApp
              <ArrowRight className="ml-2 h-4 w-4" weight="bold" />
            </a>
          </Button>
        </div>

        {/* Right side - decorative abstract element */}
        <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
          <div className="relative h-48 w-48">
            <div className="absolute inset-0 rounded-[2rem] border border-white/[0.06] bg-white/[0.02]" />
            <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-2xl border border-white/[0.06] bg-white/[0.03]" />
            <div className="absolute -right-4 -top-4 h-20 w-20 rounded-xl border border-teal/10 bg-teal/[0.04]" />
            <div
              className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/40"
              style={{ animation: "float 4s ease-in-out infinite" }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
