import React from 'react'
import imgKais from '../assets/kais.jpg'
import HeroSection from './heroSection.jsx'
import MainSection from './main.jsx'
import Navbar from './NavBar.jsx'
const landingPage = () => {
  return (
  <>
<Navbar/>
{/* <div className='container mx-auto bg-blue-950 rounded-full'>
        <nav className='flex justify-between items-center'>
            <div>
                <a href="#"><img className='w-10 h-10 rounded-full' src={imgKais} alt="" /></a>
            </div>
            <ul className='flex space-x-6 text-white'>
                <li><a href="">Services</a></li>
                <li><a href="">Pricing</a></li>
                <li><a href="">About</a></li>
                <li><a href="">Contant</a></li>
            </ul>
            <button className='bg-indigo-500 px-6 py-2 rounded-full text-white hover:bg-amber-950'>signup</button>
        </nav>
    </div> */}
     <HeroSection/>
     {/* main section */}
    <MainSection/>
  </>
    
  )
}

export default landingPage