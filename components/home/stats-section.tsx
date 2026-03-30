import { STATS } from "@/lib/constants"
import { AnimatedStats } from "./animated-stats"

export function StatsSection() {
  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedStats stats={STATS} />
      </div>
    </section>
  )
}
