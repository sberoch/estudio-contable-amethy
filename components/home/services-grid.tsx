import { SERVICES } from "@/lib/constants"
import { ServiceCard } from "./service-card"

export function ServicesGrid() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header - left aligned with teal accent line */}
        <div className="mb-20 grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-teal" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-teal">
                Servicios
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl lg:text-5xl">
              Todo lo que tu empresa
              <br />
              necesita, en un solo lugar.
            </h2>
          </div>
          <p className="text-muted-foreground lg:col-span-5 lg:text-right">
            Soluciones integrales para que puedas enfocarte en hacer crecer tu
            negocio sin preocuparte por la gestion operativa.
          </p>
        </div>

        {/* Asymmetric 2-column zig-zag layout */}
        <div className="space-y-4">
          {/* Row 1: wide + narrow */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {SERVICES.slice(0, 2).map((service, index) => {
              const colSpan = index === 0 ? "md:col-span-7" : "md:col-span-5"
              return (
                <ServiceCard
                  key={service.slug}
                  service={service}
                  colSpan={colSpan}
                  number={String(index + 1).padStart(2, "0")}
                  index={index}
                />
              )
            })}
          </div>

          {/* Row 2: narrow + wide (reversed) */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {SERVICES.slice(2, 4).map((service, index) => {
              const colSpan = index === 0 ? "md:col-span-5" : "md:col-span-7"
              return (
                <ServiceCard
                  key={service.slug}
                  service={service}
                  colSpan={colSpan}
                  number={String(index + 3).padStart(2, "0")}
                  index={index + 2}
                />
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
