import React from 'react'
import webDev from '../assets/webDev.svg'
import mobileDev from '../assets/mobileDev.svg'
import designDev from '../assets/designDev.svg'

const main = () => {
  return (
    <>
    <div className='flex mx-auto'>
        <div className='w-1/3 text-center items-center flex flex-col'>
            <h1 className='text-2xl'>Web Development</h1>
            <img className='w-40 h-40' src={webDev} alt="" />
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Distinctio hic veritatis ducimus. Voluptate, ipsa itaque est suscipit dolorum aspernatur nostrum!</p>
        </div>
        <div className='w-1/3 text-center items-center flex flex-col'>
            <h1 className='text-2xl'>Mobile App Development</h1>
            <img className='w-40 h-40' src={mobileDev} alt="" />
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Distinctio hic veritatis ducimus. Voluptate, ipsa itaque est suscipit dolorum aspernatur nostrum!</p>
        </div>
        <div className='w-1/3 text-center items-center flex flex-col'>
            <h1 className='text-2xl'>Design Development</h1>
            <img className='w-40 h-40' src={designDev} alt="" />
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Distinctio hic veritatis ducimus. Voluptate, ipsa itaque est suscipit dolorum aspernatur nostrum!</p>
        </div>
    </div>
    </>
    
  )
}

export default main