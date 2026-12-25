import { MotionConfig } from "motion/react"

import { About } from "@/components/About"
import { Contact } from "@/components/Contact"
import { CursorFollower } from "@/components/CursorFollower"
import { Footer } from "@/components/Footer"
import { Hero } from "@/components/Hero"
import { Journey } from "@/components/Journey"
import { ManifestoMarquee } from "@/components/ManifestoMarquee"
import { Navbar } from "@/components/Navbar"
import { Projects } from "@/components/Projects"
import { TechStack } from "@/components/TechStack"
import { ScrollProgress } from "@/components/ui/magic/scroll-progress"

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <CursorFollower />
      <div aria-hidden="true" className="noise-overlay" />
      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <ManifestoMarquee />
        <TechStack />
        <Projects />
        <ManifestoMarquee reverse />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  )
}
