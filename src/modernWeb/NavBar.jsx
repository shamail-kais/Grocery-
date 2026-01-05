import React from 'react'
import heroImg from '../assets/heroImg.svg'

const NavBar = () => {
  return (
    <div>
        <nav className='fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-md'>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
                <div className="flex items-center space-x-1 group cursor-pointer">
                  <div>
                    <img src={heroImg} alt="" className='w-6 h-6 sm:w-8 sm:h-8' />
                  </div>
                  <span className="text-lg sm:text-xl md:text-2xl font-medium">
                    <span className="text-white">Code</span>
                    <span className="text-blue-400">Flow</span>
                  </span>
                </div>

              </div> 
          </div>
        </nav>
    </div>
  )
}

export default NavBar