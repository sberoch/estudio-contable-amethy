import { HeroSection } from "@/components/home/hero-section"
import { ServicesGrid } from "@/components/home/services-grid"
import { AboutPreview } from "@/components/home/about-preview"
import { StatsSection } from "@/components/home/stats-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { CTASection } from "@/components/home/cta-section"

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesGrid />
      <AboutPreview />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  )
}
