import React from 'react'

function Hero() {
  return (
    <>
     <div className='flex border border-gray-400 mt-3 mx-20'>
            <div className='w-full  flex items-center justify-center py-10 '>
              <div>
                <div className='flex items-center gap-2'>
                  <p className='w-15 h-[2px] bg-gray-500'></p>
                  <p className='font-medium text-sm md:text-base'>Our Best Seller</p>
                </div>
                <h1 className=' text-3xl lg:text-5xl'>Latest Arrivals</h1>
                <div className='flex items-center gap-2'>
                  <p className='font-semibold text-sm mt-4 '>SHOP NOW</p>
                  <p className='w-15 h-[2px] bg-gray-500 mt-4'></p>

                </div>
              </div>
            </div>
            <img className='w-full sm:w-1/2' src="https://foreverbuy.in/assets/hero_img-DOCOb6wn.png" />
          </div>
    </>
  )
}

export default Hero