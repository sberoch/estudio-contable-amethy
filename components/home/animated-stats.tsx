"use client"

import { useRef, useEffect, useState } from "react"
import { useInView } from "framer-motion"

interface Stat {
  value: number
  suffix: string
  label: string
}

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [displayed, setDisplayed] = useState(0)
  const ref = useRef<HTMLParagraphElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-40px" })
  const hasDecimal = value % 1 !== 0

  useEffect(() => {
    if (!isInView) return

    const duration = 1200
    const start = performance.now()

    function tick(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayed(eased * value)
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [isInView, value])

  return (
    <p
      ref={ref}
      className="font-heading text-4xl font-bold tracking-tighter text-foreground lg:text-5xl"
    >
      <span className="font-mono tabular-nums">
        {hasDecimal ? displayed.toFixed(1) : Math.round(displayed)}
      </span>
      <span className="text-teal">{suffix}</span>
    </p>
  )
}

export function AnimatedStats({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="relative text-center">
          <div className="mx-auto mb-3 h-px w-8 bg-teal/40" />
          <AnimatedNumber value={stat.value} suffix={stat.suffix} />
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  )
}
