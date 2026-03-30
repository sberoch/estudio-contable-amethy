"use client"

import Link from "next/link"
import {
  ClipboardText,
  Receipt,
  UsersThree,
  Crosshair,
  ArrowRight,
} from "@phosphor-icons/react"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const iconMap = {
  ClipboardList: ClipboardText,
  Receipt: Receipt,
  Users: UsersThree,
  Target: Crosshair,
} as const

interface ServiceCardProps {
  service: {
    slug: string
    title: string
    icon: keyof typeof iconMap
    shortDescription: string
  }
  colSpan: string
  number: string
  index: number
}

export function ServiceCard({
  service,
  colSpan,
  number,
  index,
}: ServiceCardProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-40px" })
  const Icon = iconMap[service.icon]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{
        duration: 0.5,
        delay: (index % 2) * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={colSpan}
    >
      <Link
        ref={ref}
        href={`/servicios#${service.slug}`}
        className="group relative block h-full overflow-hidden rounded-2xl border border-border/50 bg-card p-8 transition-all duration-300 hover:border-primary/20 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.06)] active:scale-[0.995] lg:p-10"
      >
        <div className="relative">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-light transition-colors duration-300 group-hover:bg-primary/15">
            <Icon className="h-5 w-5 text-primary" weight="duotone" />
          </div>
          <h3 className="text-xl font-bold tracking-tight text-foreground">
            {service.title}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            {service.shortDescription}
          </p>
          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 transition-all duration-300 group-hover:opacity-100">
            Conocer mas
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
              weight="bold"
            />
          </span>
        </div>

        {/* Decorative number */}
        <span className="absolute -bottom-4 right-6 font-heading text-[7rem] font-bold leading-none text-primary/[0.03] transition-colors group-hover:text-primary/[0.06]">
          {number}
        </span>
      </Link>
    </motion.div>
  )
}
