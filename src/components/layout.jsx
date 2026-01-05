import React from 'react'

const layout = () => {
  return (
    <>
    {/* place item */}
    {/* <div className='grid grid-cols-3 gap-2 bg-emerald-500 place-items-center'>
        <div className='bg-red-700 p-2'>01</div>
        <div className='bg-red-700 p-2'>02</div>
        <div className='bg-red-700 p-2'>03</div>
        <div className='bg-red-700 p-2'>04</div>
        <div className='bg-red-700 p-2'>05</div>
        <div className='bg-red-700 p-2'>06</div>
    </div> */}
    {/* place content */}
    {/* <div className='mt-2 grid grid-cols-3 gap-2 bg-blue-500 place-content-center h-48'>
        <div className='bg-red-700 p-2'>01</div>
        <div className='bg-red-700 p-2'>02</div>
        <div className='bg-red-700 p-2'>03</div>
        <div className='bg-red-700 p-2'>04</div>
        <div className='bg-red-700 p-2'>05</div>
        <div className='bg-red-700 p-2'>06</div>
    </div> */}

    <div className='grid grid-cols-3 gap-2'>
        <div className='col-span-2 bg-red-700 p-2'>01</div>
        <div className='bg-red-700 p-2'>02</div>
        <div className='row-span-2 bg-red-700 p-2'>03</div>
        <div className='bg-red-700 p-2'>04</div>
        <div className='bg-red-700 p-2'>05</div>
        <div className='bg-red-700 p-2'>06</div>
    </div>

    </>
    
  )
}

export default layout