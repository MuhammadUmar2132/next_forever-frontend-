import React from 'react'

function Page() {
  return (
    <>
    <p className='w-300 h-[1px] bg-gray-400 ml-20 mt-4'></p>
    <div>
        <div className='flex justify-center items-center gap-2 mb-3 mt-16'>

<p className='text-gray-400 text-4xl'>CONTACT</p>
<span className='font-medium text-gray-700 text-4xl'>US</span>
<p className='w-15 h-[2px] bg-gray-500'></p>
</div>
    </div>
    <div className="flex justify-center">
  <img className="w-[500px] rounded-lg mr-120 mt-7"
    src="https://foreverbuy.in/assets/contact_img-CyOum2vk.png"/>
    <div className='absolute pl-30'>
    <h2 className=' pl-60 text-gray-800 text-2xl mt-16'>OUR STORE</h2>
    <p className='pl-60 mt-5 text-gray-500'>45678 WilliamWords</p>
    <p className='text-gray-500 pl-60 mt-9'>Tel=03-46575-3726</p>
    <p className='text-gray-500 pl-60'>Adminforever@gmail.com</p>
    <h2 className='text-gray-800 text-2xl pl-60 mt-10'>Career At Forever</h2>
   <p className='text-gray-500 pl-60 mt-10'>learn about our team and job opening</p>
    </div>
</div>
    </>
  )
}

export default Page