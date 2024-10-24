import React from 'react'
import { Link } from 'react-router-dom'

const Help = () => {
  return (
    <Link 
      to='/contact' 
      className='fixed right-3 bottom-3 bg-[#6E3640] text-white rounded-l-2xl rounded-tr-2xl p-3 flex items-center gap-1 z-20 shadow-black shadow-md'
    >
      <div>Help</div>
      <img src={`${process.env.PUBLIC_URL}/images/assets/help.svg`} alt="" />
    </Link>
  )
}

export default Help