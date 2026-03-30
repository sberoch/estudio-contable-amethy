import type { Metadata } from "next"
import Image from "next/image"
import {
  ShieldCheck,
  Handshake,
  Scales,
  Heart,
  Lightning,
  GraduationCap,
  ArrowRight,
} from "@phosphor-icons/react/dist/ssr"

import { Button } from "@/components/ui/button"
import { CONTACT } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Sobre Nosotros | Amethy Consulting",
  description:
    "Conoce a Amethy Consulting. Somos una consultora comprometida con el crecimiento de tu empresa.",
}

const values = [
  {
    icon: ShieldCheck,
    title: "Confidencialidad",
    description:
      "Garantizamos la reserva absoluta de la informacion de nuestros clientes en cada gestion.",
  },
  {
    icon: Handshake,
    title: "Compromiso",
    description:
      "Nos involucramos con cada cliente, asumiendo la responsabilidad de acompanarlos en su crecimiento.",
  },
  {
    icon: Scales,
    title: "Transparencia",
    description:
      "Cada decision y cada consejo se fundamentan en principios eticos solidos y comunicacion clara.",
  },
  {
    icon: Heart,
    title: "Pasion",
    description:
      "Nos motiva la busqueda permanente de la satisfaccion del cliente, brindando atencion dedicada.",
  },
  {
    icon: Lightning,
    title: "Energia",
    description:
      "Trabajamos con dinamismo y proactividad para responder a las necesidades cambiantes del mercado.",
  },
  {
    icon: GraduationCap,
    title: "Profesionalismo",
    description:
      "Capacitacion constante y actualizacion permanente para ofrecer soluciones de alto nivel.",
  },
]

export default function SobreNosotrosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-violet-wash pb-20 pt-32 lg:pb-24 lg:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="h-px w-10 bg-teal" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-teal">
              Quienes Somos
            </span>
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tighter text-foreground sm:text-5xl lg:text-6xl">
            Nuestra Consultora
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Compromiso, pasion, dedicacion y energia al servicio del
            crecimiento de tu empresa.
          </p>
        </div>
      </section>

      {/* About split */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-20 lg:px-8">
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=700&h=875&fit=crop&crop=faces"
                alt="Profesional de consultoria trabajando"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl border-2 border-teal/20" />
          </div>

          <div className="space-y-6 lg:col-span-7">
            <h2 className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl">
              Amethy Consulting
            </h2>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
              Gestion Empresarial de Consultoria Organizativa
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Somos una consultora donde el compromiso, la pasion por lo que
              hacemos, la dedicacion y la energia son pilares fundamentales.
              Brindamos un servicio personalizado para emprendedores y empresas
              en funcionamiento.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Nos encargamos de aspectos administrativos, fiscales y de
              recursos humanos para que nuestros clientes puedan centrarse en
              sus operaciones principales y obtener resultados optimos. Nuestro
              enfoque integral permite que cada empresa cuente con el respaldo
              que necesita para crecer de manera sostenible.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-violet-wash py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <div className="h-px w-10 bg-teal" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-teal">
                Valores
              </span>
              <div className="h-px w-10 bg-teal" />
            </div>
            <h2 className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl">
              Nuestros Valores
            </h2>
            <p className="mt-3 text-muted-foreground">
              Los pilares que guian cada decision y cada gestion.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-border/40 bg-card p-8 transition-all duration-300 hover:border-primary/15 hover:shadow-[0_8px_32px_-12px_rgba(0,0,0,0.06)]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-light">
                  <value.icon className="h-5 w-5 text-primary" weight="duotone" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-foreground py-20 lg:py-24">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[oklch(0.35_0.16_285)] opacity-40 blur-[100px]" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[oklch(0.55_0.10_185)] opacity-20 blur-[80px]" />

        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl">
            Queremos conocer tu empresa
          </h2>
          <p className="mt-4 text-lg text-white/50">
            Contactanos y te asesoramos sin compromiso.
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
      </section>
    </>
  )
}
