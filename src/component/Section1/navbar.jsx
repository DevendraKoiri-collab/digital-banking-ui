import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center h-4 w-full py-8 px-16'>
      <h4 className='bg-black text-white rounded-full px-4 py-2 mt-4 ml-4 uppercase' > Target Audience</h4>
      <button className='uppercase bg-gray-200 rounded-full tracking-wider px-4 py-0.5 text-s font-medium'>Digital banking platform</button>
      
    </div>
  )
}

export default Navbar
