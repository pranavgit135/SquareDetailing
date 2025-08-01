import Header from "@/components/header"
import Hero from "@/components/hero"
import Services from "@/components/services"
import About from "@/components/about"
import Projects from "@/components/projects"
import Contact from "@/components/contact"
import Benefits from "@/components/benefits"
import OurServices from "@/components/our-services"
import CorePoints from "@/components/core-points"
import ProjectSlider from "@/components/project-slider"
import Testimonials from "@/components/testimonials"
import Industries from "@/components/industries"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Benefits />
        <CorePoints />
        <OurServices />
        <ProjectSlider />
        <Testimonials />
        <Industries />
        {/* <Services />
        <Projects /> */}
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
