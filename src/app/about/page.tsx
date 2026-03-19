import React from 'react'

function Page() {
  return (
    <>
    <p className='w-300 h-[1px] bg-gray-400 ml-20 mt-4'></p>
        <div className='flex justify-center items-center gap-2 mb-3 mt-16'>

<p className='text-gray-400 text-3xl'>ABOUT</p>
<span className='font-medium text-gray-700 text-3xl'>US</span>
<p className='w-15 h-[2px] bg-gray-500'></p>
</div>

<div className="flex justify-center">
  <img className="w-[400px] rounded-lg mt-7 mr-120"
    src="https://foreverbuy.in/assets/about_img-BAJyTXw9.png" />
    <div className='absolute mr-20'>
<p className='pl-180 mt-15 font-bold text-gray-600'>Forever was born out of a passion for innovation and a desire to revolutionize the way people shop online. Our journey began with a simple idea: to provide a platform where customers can easily discover.</p>
<p className='pl-180 mt-10 text-gray-600 font-bold'>Since our inception, we've worked tirelessly to curate a diverse selection of high-quality products that cater to every taste and preference. From fashion and beauty to electronics and home essentials, we offer an extensive collection sourced from trusted brands and suppliers.</p>
<h1 className='pl-180 text-2xl mt-5'>Our Mission</h1>
<p className='pl-180 text-gray-600 font-bold mt-3'>Our mission at Forever is to empower customers with choice, convenience, and confidence. We're dedicated to providing a seamless shopping experience that exceeds expectations, from browsing and ordering to delivery and beyond.</p>
    </div>
</div>
    </>
  )
}

export default Page