import React from 'react'
import { FaEnvelope, FaLandmark, FaPhone } from 'react-icons/fa'
import FAQs from '../components/Faqs/Faqs'

const ContactUs = () => {
  return (
    <div className='w-full pb-5 pt-16'>
      <img src={`${process.env.PUBLIC_URL}/images/assets/contact.svg`} alt="" className='object-cover' />
      <div className='w-full px-4 sm:px-6 lg:px-20 flex flex-col gap-5'>
        <h1 className='text-center font-semibold text-md sm:text-[2rem] md:text-[3.2rem] pt-4 sm:pt-0'>Have Questions? Get in touch!</h1>
        <div className='w-full flex lg:justify-between lg:flex-row flex-col items-center lg:items-start gap-5'>
            <div className='flex flex-col gap-5'>
                <div className='flex flex-col gap-2'>
                    <div className='flex flex-col gap-1'>
                        <p>Name</p> 
                        <input type="text" name="name" placeholder='John Doe' id="" className='w-72 sm:w-96 h-10 border-2 border-gray-600 pl-3' />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <p>Email</p> 
                        <input type="email" name="email" placeholder='john@gmail.com' id="" className='w-72 sm:w-96 max-w-full h-10 border-2 border-gray-600 pl-3' />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <p>Phone number</p> 
                        <input type="number" name="number" placeholder='+2349076543489' id="" className='w-72 sm:w-96 max-w-full h-10 border-2 border-gray-600 pl-3' />
                    </div>
                </div>
                <div className='flex flex-col gap-4 font-semibold text-lg'>
                    <div className='flex items-center gap-2'>
                        <FaLandmark className='text-[#6E3640]'/>
                        <div>785 15h Street, Office 478 Berlin</div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <FaPhone className='text-[#6E3640] transform rotate-90'/>
                        <div>+234 708 816 0641</div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <FaEnvelope className='text-[#6E3640]'/>
                        <div>echelon001@gmail.com</div>
                    </div>
                </div>
            </div>
            <div className='flex flex-col gap-5'>
                <div className='flex flex-col gap-1'>
                    <p className='font-semibold'>Your Questions</p>
                    <textarea name="" id="" cols="" rows="9" placeholder='How can we help you? Feel free to get in touch!' className='border-2 border-gray-600 p-3 resize-none w-72 sm:w-96'></textarea>
                </div>
                <button type='button' className='w-full py-2 bg-[#6E3640] text-lg text-white font-serif'>Get in touch</button>
            </div>
        </div>
            <FAQs/>
      </div>
    </div>
  )
}

export default ContactUs
