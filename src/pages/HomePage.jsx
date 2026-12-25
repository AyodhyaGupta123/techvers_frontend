import Seo from "../components/Seo";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Technologies from "../components/sections/Technologies";
import ClientLogos from "../components/sections/ClientLogos";
import Projects from "../components/sections/Projects";
import WhyChoose from "../components/sections/WhyChoose";
import Process from "../components/sections/Process";
import Team from "../components/sections/Team";
import CTA from "../components/sections/Cta";

const HomePage = () => {
  return (
    <>
      <Seo
        title="TechVers | Web, Mobile & AI Solutions"
        description="TechVers designs and builds custom websites, mobile apps, software and AI-enabled workflows, with practical support from planning through launch."
        canonical="https://techvers.in/"
        ogTitle="TechVers | Web, Mobile & AI Solutions"
        ogDescription="Custom web development, mobile apps, AI automation, WhatsApp bots, SaaS products, and digital growth solutions for startups and enterprises."
      />
      <Hero />
      <ClientLogos />
      <Services />
      <Projects />
      <WhyChoose />
      <Process />
      <Technologies />
      <Team showCta={false} />
      <CTA />
    </>
  )
}

export default HomePage
