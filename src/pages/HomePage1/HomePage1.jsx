import React from 'react'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import Hero from '../../components/Banner/Hero'
import Services from '../../components/Services/Services'
import About from '../../components/About/About'
import Marquee from '../../components/Marquee/Marquee'
import Contact from '../../components/Contact/Contact'

export default function HomePage1() {
  return (
    <div>
        <Header />
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Contact />
        <Footer />
    </div>
  )
}