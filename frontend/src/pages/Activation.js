import React from 'react'
import { FaCheck } from 'react-icons/fa'
import { BiArrowBack } from 'react-icons/bi'

const Activation = () => {
  return (
    <div className='w-full h-[100vh] bg-cover bg-center flex flex-col gap-3 items-center justify-center relative' style={{ backgroundImage: 'url("/images/assets/activation.svg")' }}>
      <div className='font-normal text-2xl mb-2'>Enter OTP</div>
      <div className='flex gap-5'>
        <input type="number" name="number" id="" className='border border-gray-400 w-10 h-10 bg-transparent outline-none text-center' />
        <input type="number" name="number" id="" className='border border-gray-400 w-10 h-10 bg-transparent outline-none text-center' />
        <input type="number" name="number" id="" className='border border-gray-400 w-10 h-10 bg-transparent text-center outline-none' />
        <input type="number" name="number" id="" className='border border-gray-400 w-10 h-10 bg-transparent outline-none text-center' />
        <input type="number" name="number" id="" className='border border-gray-400 w-10 h-10 bg-transparent outline-none text-center'/>
      </div>
      <div className='text-[#6E3640] cursor-pointer'>RESEND OTP</div>
      <button type="button" className='cursor-pointer flex gap-3 h-10 w-32 bg-[#6E3640] text-white justify-center items-center'>Verify <FaCheck/></button>
      <BiArrowBack className='absolute top-10 left-10 text-4xl text-[#6E3640] cursor-pointer'/>
    </div>
  )
}

export default Activation
