import React from 'react'
import imgHero from '../assets/heroImg.svg'

const heroSection = () => {
  return (
    <>
    <div className='container mx-auto mt-12 flex items-center grid grid-cols-4'>
        <div className=' text-center col-span-2'>
            <p className='mt-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni excepturi voluptas ipsum totam. Quod voluptatum quo inventore iure labore vitae provident maxime velit qui minima, commodi architecto enim assumenda officiis excepturi dolore, non praesentium, eum quidem animi esse ipsa similique? Maiores cum sit natus voluptatibus quaerat totam eum laudantium voluptas.</p>
            <button className='bg-indigo-500 text-white px-6 py-2 rounded-full mt-2'>Get Started</button>
        </div>
            <div className='container flex justify-center mx-auto flex col-span-2'>
            <img className='w-80' src={imgHero} alt="" />
        </div>
    </div>
    
  
    </>
  )
    
}

export default heroSection