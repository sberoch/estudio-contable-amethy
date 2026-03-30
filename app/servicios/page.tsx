import type { Metadata } from "next"
import { ClipboardList, Receipt, Users, Target, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SERVICES, CONTACT } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Servicios | Amethy Consulting",
  description:
    "Gestion administrativa, asesoramiento fiscal, recursos humanos y consultoria organizativa para tu empresa.",
}

const iconMap = {
  ClipboardList,
  Receipt,
  Users,
  Target,
}

export default function ServiciosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-violet-wash pb-20 pt-32 lg:pb-24 lg:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="h-px w-10 bg-teal" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-teal">
              Servicios
            </span>
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tighter text-foreground sm:text-5xl lg:text-6xl">
            Nuestros Servicios
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Brindamos soluciones integrales en gestion administrativa, fiscal,
            de recursos humanos y consultoria organizativa, adaptadas a la
            realidad de cada empresa.
          </p>
        </div>
      </section>

      {/* Service sections - alternating layout */}
      {SERVICES.map((service, index) => {
        const Icon = iconMap[service.icon]
        const isEven = index % 2 === 0
        return (
          <section
            key={service.slug}
            id={service.slug}
            className={isEven ? "bg-background" : "bg-violet-wash"}
          >
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
              <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-20">
                {/* Info side */}
                <div
                  className={`lg:col-span-5 ${isEven ? "" : "lg:order-2"}`}
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-light">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    {service.longDescription}
                  </p>
                </div>

                {/* Bullets side */}
                <div
                  className={`lg:col-span-7 ${isEven ? "" : "lg:order-1"}`}
                >
                  <div className="rounded-2xl border border-border/40 bg-card p-8 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.03)] lg:p-10">
                    <ul className="space-y-5">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-4">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                          <span className="text-foreground">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      {/* CTA */}
      <section className="relative overflow-hidden bg-foreground py-20 lg:py-24">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[oklch(0.35_0.16_285)] opacity-40 blur-[100px]" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[oklch(0.55_0.10_185)] opacity-20 blur-[80px]" />

        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl">
            Necesitas alguno de estos servicios?
          </h2>
          <p className="mt-4 text-lg text-white/50">
            Escribinos y te asesoramos sin compromiso.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 bg-white text-foreground hover:bg-white/90"
          >
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por WhatsApp
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>
    </>
  )
}
