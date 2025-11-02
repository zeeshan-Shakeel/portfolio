import { Hero } from "@/components/hero"
import { Timeline } from "@/components/timeline"
import { TechStack } from "@/components/tech-stack"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { ThemeToggle } from "@/components/theme-toggle"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <ThemeToggle />
      <main>
        <Hero />
        <Timeline />
        <TechStack />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
