import React from 'react'

const Overview = () => {
  return (
    <div className='w-full h-full bg-white shadow-xl rounded-xl p-5'>
        <div className='flex justify-between items-center'>
            <div className=''>
                <h1 className='text-lg font-semibold'>Sales Overview</h1>
                <h1 className='small_text'>Ample Admin vs Pixel Admin</h1>
            </div>
            <div className='flex items-center'>
                <span className='bg-blue-700 rounded-full w-2 h-2 mx-1'></span>
                <h1 className='text-blue-700 mr-2'>Ample</h1>
                <span className='bg-blue-400 rounded-full w-2 h-2 mx-1'></span>
                <h1 className='text-blue-400 mr-2'>Pixel</h1>
            </div>
        </div>
    </div>
  )
}

export default Overview