"use client"

import { Quotes } from "@phosphor-icons/react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { TESTIMONIALS } from "@/lib/constants"
import { Reveal } from "./motion"

export function TestimonialsSection() {
  return (
    <section className="bg-violet-wash py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header - left aligned */}
        <div className="mb-14 grid items-end gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-teal" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-teal">
                Testimonios
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl">
              La confianza de quienes
              <br />
              nos eligen.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-muted-foreground lg:text-right">
              Nuestro mayor respaldo es la satisfaccion de las empresas y
              emprendedores que acompanamos dia a dia.
            </p>
          </Reveal>
        </div>

        {/* Carousel */}
        <Reveal delay={0.15}>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="mx-auto w-full max-w-6xl"
          >
            <CarouselContent className="-ml-6">
              {TESTIMONIALS.map((testimonial, index) => (
                <CarouselItem
                  key={index}
                  className="pl-6 md:basis-1/2"
                >
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-border/40 bg-card p-8 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.04)] transition-shadow duration-300 hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.08)] lg:p-10">
                    <div>
                      <Quotes className="mb-5 h-8 w-8 text-teal/30" weight="fill" />
                      <p className="text-lg leading-relaxed text-foreground">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-8 flex items-center gap-4 border-t border-border/40 pt-6">
                      {/* Avatar with gradient initials */}
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-teal/20">
                        <span className="text-sm font-bold text-primary">
                          {testimonial.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4 hidden border-border/50 transition-transform duration-150 active:scale-95 sm:flex" />
            <CarouselNext className="-right-4 hidden border-border/50 transition-transform duration-150 active:scale-95 sm:flex" />
          </Carousel>
        </Reveal>
      </div>
    </section>
  )
}
