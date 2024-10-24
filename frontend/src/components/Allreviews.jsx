import React from 'react'

const Allreviews = () => {
  return (
    <div className='w-full flex flex-col gap-10'>
      <div className='flex flex-col gap-5 pt-5'>
        <div className='font-semibold text-3xl'>All Reviews</div>
        <div className='flex flex-col gap-3 border rounded-3xl p-5 w-[60rem] max-w-full'>
            <div className='font-semibold text-lg border-b-2 pb-2'>Welcome to Our Shop!!!</div>
            <div className='flex flex-col gap-8 font-montserrat'>
                <div>
                    The shoe upper is the most popular style, it is both cool and versatile.  The upper texture is comfortable, soft, casual and elegant. The internal design has vents, allowing you to breathe freely and comfortably, so you won’t easily feel your feet when wearing it for a long time. The sole is made of non slip rubber, which is soft and comfortable. 
                    These shoes are perfect for those looking for elegant shoes. They are both beautiful and comfortable, as well as elegant and versatile. You can also click on the picture of other shoes below to see other popular shoes in our store. We hope you have a pleasant shopping experience. 
                </div>

                <ul>
                    <li><b>Style:</b> Casual, Sport</li> 
                    <li><b>Main Material:</b> Textile</li>
                    <li><b>Features:</b> Breathable, Hard-Wearing, Comfortable</li>
                    <li><b>Occasions:</b> Sports, Casual, Office, Outdoor, Dating, Everyday Shopping</li>
                </ul>

                <ul>
                    <li><b>Tips 1:</b> These shoes are in standard EUR sizes, please choose your size with the shoes size chart.</li>
                    <li><b>Tips 2:</b> If you follow the fashion trend, please FOLLOW our shop.</li>
                    <li><b>Tips 3:</b> If you want to enjoy 50% or higher discount shopping, please FOLLOW our shop.</li> 
                    <li><b>Tips 4:</b> If you are looking for high-quality and inexpensive products, please FOLLOW our shop.</li>  
                </ul> 
            </div>
        </div>
      </div>
      <div className='flex flex-col gap-5'>
        <div className='font-semibold text-3xl'>Specifications</div>
        <div className='grid lg:grid-cols-2 grid-cols-1 gap-8'>
            <div className='flex flex-col gap-3 border rounded-3xl p-5'>
                <div className='font-semibold text-lg border-b-2 pb-2'>Key Features</div>
                <ul className='list-disc pl-5 font-montserrat'>
                    <li>Product Score: 4.5/5</li> 
                    <li>Brand: Fashion</li> 
                    <li>Style: Casual, Sport</li>
                    <li>Design: Cool Design</li>
                    <li>Exterior Material: Textile + Leather</li>
                    <li>Interior Material: Comfortable Inside</li> 
                    <li>Outsole Material: Rubber Sole</li>
                </ul>
            </div>
            <div className='flex flex-col gap-3 border rounded-3xl p-5'>
                <div className='font-semibold text-lg border-b-2 pb-2'>What’s in the Box</div>
                <div className='list-disc font-montserrat'>
                    1 x Fashion Sneakers
                </div>
            </div>
            <div className='flex flex-col gap-3 border rounded-3xl p-5'>
            <div className='font-semibold text-lg border-b-2 pb-2'>Specifications</div>
                <ul className='list-disc pl-5 font-montserrat'>
                    <li>Serial No.: LV203FS40</li>
                    <li>Product Line: Liangzai2022</li>
                    <li>Model: Sneakers</li>
                    <li>Production Country: China</li>
                    <li>Size (L x W x H): 28 x 18 x 10</li> 
                    <li>Weight (kg): 0.75</li>
                    <li>Color: Brown</li>
                    <li>Main Material: N/A</li>
                </ul>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Allreviews
