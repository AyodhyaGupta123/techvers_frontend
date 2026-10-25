import React from 'react'
import Seo from '../components/Seo'
import Hero from '../components/sections/Hero'
import Services from '../components/sections/Services'
import Technologies from '../components/sections/Technologies'
import ClientLogos from '../components/sections/ClientLogos'
import Projects from '../components/sections/Projects'
import WhyChoose from '../components/sections/WhyChoose'
import Process from '../components/sections/Process'
import Locations from '../components/sections/Locations'
import Team from '../components/sections/Team'
import CTA from '../components/sections/Cta.jsx'

const HomePage = () => {
  return (
    <>
      <Seo
        title="TechVers | Web, Mobile & AI Solutions"
        description="TechVers is a full-service tech agency delivering custom web development, mobile apps (iOS & Android), AI automation, WhatsApp bots, and SaaS platforms. Trusted by startups and enterprises. 300+ projects shipped. 10M+ users served."
        canonical="https://techvers.in/"
        ogTitle="TechVers | Web, Mobile & AI Solutions"
        ogDescription="Custom web development, mobile apps, AI automation, WhatsApp bots, SaaS products, and digital growth solutions for startups and enterprises."
      />
      <Hero />
      <Services />
      <Technologies />
      <ClientLogos />
      <Projects />
      <WhyChoose />
      <Process />
      <Locations />
      <Team />
      <CTA />
    </>
  )
}

export default HomePage