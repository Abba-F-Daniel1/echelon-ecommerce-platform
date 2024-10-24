import React, { useState } from 'react';
import BuyerSignUpForm from '../components/BuyerSignUpForm';
import SellerSignUpForm from '../components/SellerSignUpForm';
import { Link } from 'react-router-dom';
import OAuth from '../components/OAuth';
 
const SignUp = () => {
    // State to manage the active tab
    const [activeTab, setActiveTab] = useState('Buyer');

    // Function to change the active tab
    const opentab = (tabname) => {
        setActiveTab(tabname);
    };

  return (
    <div className="pt-14 pb-8 bg-cover bg-center" 
    style={{ backgroundImage: 'url("/images/signup/signupBG.svg")' }}>
        <div className='max-w-5xl mx-auto font-body px-5 md:px-8 lg:px-0'>
        <h2 className="text-black mb-6 text-center text-4xl">Sign Up For 
            <span className="font-bold"> Free</span>
        </h2>
        <div className='w-full'>
          {/* Tab Titles */}
          <div className='flex justify-center items-center'>
          <div className="md:w-[30%] w-[60%] flex items-center py-1">
              <p
              className={`w-64 max-w-full py-2 text-primary border-2 border-primary flex items-center justify-center cursor-pointer transition-all duration-300 font-medium ${activeTab === 'Buyer' ? 'bg-[#6E3640] text-white' : ''}`}
              onClick={() => opentab('Buyer')}
              >
              Buyer
              </p>
              <p
              className={`w-64 max-w-full py-2 text-primary border-2 border-primary flex items-center justify-center cursor-pointer transition-all duration-300 font-medium ${activeTab === 'Seller' ? 'bg-[#6E3640] text-white' : ''}`}
              onClick={() => opentab('Seller')}
              >
              Seller
              </p>              
          </div>
          </div>
          {/* Tab Contents */}
          {activeTab === 'Buyer' && (
              <BuyerSignUpForm />
          )}
          {activeTab === 'Seller' && (
              <SellerSignUpForm />
          )}   
                 
      </div>
        <div className="flex justify-center items-center my-8">
            <OAuth />
        </div>
        <div className="font-semibold">
            <p className="text-center text-gray-500 ">Have an account? 
                <Link to="/login">
                    <span className='text-primary hover:underline'> Login </span>
                </Link>
            </p>
        </div>        
        </div>        
    </div>
  )
}

export default SignUp