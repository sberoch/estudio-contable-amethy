import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

import { Button } from "@/components/ui/button"
import { Reveal } from "./motion"

export function AboutPreview() {
  return (
    <section className="bg-violet-wash py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-20 lg:px-8">
        {/* Image - offset with decorative border */}
        <Reveal variant="fade-up" className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=700&h=875&fit=crop&crop=faces"
              alt="Profesional de consultoria trabajando"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          {/* Decorative offset frame */}
          <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl border-2 border-teal/20" />
        </Reveal>

        {/* Text - wider column */}
        <div className="space-y-6 lg:col-span-7">
          <Reveal delay={0.1}>
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-teal" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-teal">
                Sobre Nosotros
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <h2 className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl lg:text-5xl">
              Compromiso, pasion
              <br />
              y dedicacion.
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="max-w-lg leading-relaxed text-muted-foreground">
              Somos una consultora donde el compromiso, la pasion por lo que
              hacemos, la dedicacion y la energia son pilares fundamentales.
              Brindamos un servicio personalizado para emprendedores y empresas
              en funcionamiento.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <p className="max-w-lg leading-relaxed text-muted-foreground">
              Nos encargamos de los aspectos administrativos, fiscales y de
              recursos humanos para que nuestros clientes puedan centrarse en
              sus operaciones principales y obtener resultados optimos.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <Button
              asChild
              variant="outline"
              className="group mt-2 transition-transform duration-150 active:scale-[0.98]"
            >
              <Link href="/sobre-nosotros">
                Conocenos
                <ArrowRight
                  className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                  weight="bold"
                />
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
