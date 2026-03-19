import React from 'react'

function Category() {
    const product = [
    { id: 1, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img47.png', name: 'short open cardigans', price: '$12' },
    { id: 2, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img8.png', name: 'short open cardigans', price: '$11' },
    { id: 3, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img14.png', name: 'short open cardigans', price: '$10' },
    { id: 4, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img15.png', name: 'short open cardigans', price: '$200' },
    { id: 5, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img6.png', name: 'short open cardigans', price: '$25' },
     { id: 6, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img51.png', name: 'short open cardigans', price: '$45' },
    { id: 7, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img50.png', name: 'short open cardigans', price: '$78' },
    { id: 8, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img39.png', name: 'short open cardigans', price: '$65' },
    { id: 9, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img36.png', name: 'short open cardigans', price: '$127' },
    { id: 10, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img35.png', name: 'short open cardigans', price: '$87' },
    ]
    const seller=[
       { id: 1, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img47.png', name: 'short open cardigans', price: '$12' },
    { id: 2, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img8.png', name: 'short open cardigans', price: '$11' },
    { id: 3, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img14.png', name: 'short open cardigans', price: '$10' },
    { id: 4, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img15.png', name: 'short open cardigans', price: '$200' },
    { id: 5, img: 'https://raw.githubusercontent.com/avinashdm/gs-images/main/forever/p_img6.png', name: 'short open cardigans', price: '$56' },
    ]
  return (
    <>
<div className='grid grid-cols-5 px-10 gap-1'>
  {product.map((i)=>(
   <div>
    <img className='h-60 w-[80%] bg-gray-50 flex mt-20 ml-15 mx-20' src={i.img}/>
    <h2 className='ml-20 mt-1'>{i.name} <br /> {i.price}</h2>


   </div> 
  ))}
</div>

    <div className='flex justify-center items-center gap-2 mb-3 mt-19'>
<p className='text-gray-400 text-4xl'>BEST</p>
<span className='font-medium text-gray-700 text-4xl'> SELLER</span>
<p className='w-15 h-[2px] bg-gray-500'></p>

 </div>

 <p className='pl-60 w-3/4 m-auto text-xl md:text-base text-gray-600 sm:text-sm'>Lorem ipsum dolor, sit amet consectetur adipisicing elit.Consectetur quae odit .</p>
 
 <div className='grid grid-cols-5 px-10 gap-1'>
  {seller.map((i)=>(
   <div>
    <img className='h-60 w-[80%] bg-gray-50 flex mt-20 ml-15 mx-20' src={i.img}/>
    <h2 className='ml-20 mt-1'>{i.name} <br /> {i.price}</h2>


   </div> 
  ))}
</div>
    </>
  )
}

export default Category