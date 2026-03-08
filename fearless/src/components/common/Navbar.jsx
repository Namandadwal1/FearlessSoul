import React from 'react'

function Navbar() {
  return (
    <div className='relative z-50 d'>
     <nav className='flex  fixed w-full px-5 py-2 text-2xl'>
        
      
        <ul className='flex justify-between w-full gap-5 font-[font6]'>
            <li className='cursor-pointer'>Home</li>
            <li className='cursor-pointer'>Contact</li>
            <li className='cursor-pointer'>Pricing</li>
            <li className='cursor-pointer'>Shop</li>
        </ul>
   
     </nav>
    </div>
  )
}

export default Navbar
