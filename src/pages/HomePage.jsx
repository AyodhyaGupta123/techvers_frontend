import React from 'react'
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