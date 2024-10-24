import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-background text-white pt-12 pb-2">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* About Echelon */}
          <div className="text-center md:text-left">
            <img src="/images/gridImages/Logo.svg" alt="Logo" className='w-48 mx-auto md:mx-0 filter brightness-0 invert'/>
            <p className="mt-4 text-sm font-extralight pr-0 md:pr-16">
              Uncover high-quality fashion that mirrors your style and elevates your everyday life.
            </p>
          </div>

          {/* Links Section */}
          <div className="flex flex-col space-y-4 text-center md:text-left">
            <p className='text-md'>HOW MAY WE HELP YOU?</p>
            <a href="/about" className="hover:underline text-accent text-sm">About Echelon</a>
            <a href="/contact" className="hover:underline text-accent text-sm">Contact us</a>
            <a href="/faqs" className="hover:underline text-accent text-sm">FAQs</a>
            <button className="md:text-left hover:underline text-accent text-sm">
              Email unsubscribe
            </button>
          </div>

          {/* Legal Section */}
          <div className="flex flex-col space-y-4 text-center md:text-left">
            <h4 className="">LEGAL INFORMATION</h4>            
            <a href="/terms" className="hover:underline text-accent text-sm">Terms of use</a>
            <a href="/privacy" className="hover:underline text-accent text-sm">Privacy policy</a>
            <a href="/copyright" className="hover:underline text-accent text-sm">Copyright notice</a>
            <a href="/cookies" className="hover:underline text-accent text-sm">Cookie policy</a>
          </div>

          {/* Socials Section */}
          <div className="flex flex-col text-center md:text-left">
            <p>SOCIALS</p>
            <div className="mt-2 flex justify-center md:justify-start space-x-3">  
              <FaFacebook className="text-2xl" />
              <FaInstagram className="text-2xl" />
              <FaTwitter className="text-2xl" />
              <FaWhatsapp className="text-2xl" />   
            </div>
            <div className='pt-4'>
              <p>SIGN UP FOR UPDATES</p>
              <p className='text-sm text-accent pt-4 font-extralight'>By entering your email address below, you agree to receive our newsletter, providing you with exclusive access to our latest collections.</p>
              <div className="mt-5 flex justify-center md:justify-start text-sm">
                <input
                  type="email"
                  className="px-4 py-1 bg-transparent border border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                  placeholder="Enter your Email"
                />
                <button className="bg-white text-primary px-4 py-1 font-bold hover:bg-[#a55a5a] transition duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>  
      </div>
      <div className="border-t border-white mt-8"></div>
        <div className="my-4 text-center text-sm">
          © ECHELON 2024 All rights reserved
        </div>
    </footer>
  )
}

export default Footer