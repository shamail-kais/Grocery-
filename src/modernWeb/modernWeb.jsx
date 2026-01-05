import React from 'react'
import Navbar from './NavBar'
import Features from './Features'
import Pricing from './Pricing'
import Testimonials from './Testimonials'
import Footer from './Footer'
import Hero from './Hero'

const modernWeb = () => {
  return (
    <>
    <div className='min-h-screen bg-slate-950 text-white overflow-hidden'>
        <Navbar />
        <Hero />
        <Features />
        <Pricing />
        <Testimonials />
        <Footer />
    </div>
    </>
    
  )
}

export default modernWeb