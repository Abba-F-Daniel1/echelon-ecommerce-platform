import React, { useEffect, useState, useRef }  from 'react'
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaEye, FaEyeSlash, FaCheck } from 'react-icons/fa';
import axios from 'axios';

const SellerSignUpForm = ({ length = 4}) => {    
    const [countries, setCountries] = useState([]);
    const [formData, setFormData] = useState({});
    const [errorMessage, setErrorMessage] = useState(null);
    const [showModal, setShowModal] = useState(false);  // Modal visibility state
    const [passwordVisible, SetPasswordVisible] = useState(false);
    const [confirmPasswordVisible, SetConfirmPasswordVisible] = useState(false);
    const [otp, setOtp] = useState(new Array(length).fill(""))
    const [verificationModal, setVerificationModal] = useState(false);
    const navigate = useNavigate();
    const inputRefs = useRef([]);

    const titles = [
        { value: '', label: 'Business Category' },
        { value: 'men', label: 'Men' },
        { value: 'women', label: 'Women' },
        { value: 'kids', label: 'Kids' },
        { value: 'all', label: 'All' },
      ];

      useEffect(() => {
        const fetchCountries = async () => {
          try {

            const response = await axios.get('https://restcountries.com/v3.1/all');
            const countryOptions = response.data.map((country) => ({
              value: country.cca2.toLowerCase(),
              label: country.name.common,
            }));
            setCountries(countryOptions);

          } catch (error) {
            console.error("Error fetching countries: ", error);
          }
        };

        fetchCountries();
      }, []);

      const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value.trim() });
      };

      const handleSubmit = async (e) => {
        e.preventDefault();
    
        if (!formData.category 
          || !formData.country
          || !formData.businessName 
          || !formData.username 
          || !formData.email 
          || !formData.number 
          || !formData.password
          || !formData.confirm
        ) {
            setErrorMessage('Kindly fill out all fields.');
            setShowModal(true);
            return;
        }
    
        if (formData.password !== formData.confirm) {
          setErrorMessage('Kindly confirm your password');
          setShowModal(true);
          return;
        }
    
        try {
          setErrorMessage(null);
    
          const res = await fetch('/api/auth/signup-admin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
          });
          const data = await res.json();
    
          if (data.success === false) {
            setErrorMessage(data.message);
            setShowModal(true);  // Show the modal when there's an error
            return;
          }
    
          setVerificationModal(true); // Open OTP modal after successful signup
    
        } catch (error) {
          setErrorMessage(error.message);
          console.log(error)
          setShowModal(true);  // Show the modal when there's an error
        }
      };

    const handleVerifyOTP = async () => {
      const otpString = otp.join('');
      
      try {
        const res = await fetch('/api/auth/verify-admin-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: formData.email, code: otpString, isAdmin: true }),
        });
        
        const data = await res.json();
  
        if (data.success) {
          navigate('/login'); // Redirect to sign in on successful verification
  
        } else {
          setErrorMessage(data.message);
          setShowModal(true);
        }
  
      } catch (error) {
        setErrorMessage('Error verifying OTP. Please try again.');
        setShowModal(true);
      }
    };
  
    // Function to resend OTP
    const handleResendOTP = async () => {
      try {
        const res = await fetch('/api/auth/resend-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: formData.email }),
        });
        
        const data = await res.json();
        
        if (!data.success) {
          setErrorMessage('Error resending OTP. Please try again.');
          setShowModal(true);
        }
        
      } catch (error) {
        setErrorMessage('Error resending OTP. Please try again.');
        setShowModal(true);
      }
    };
  
    useEffect(() => {
      if (verificationModal && inputRefs.current[0]) {
  
        // Ensure the modal is fully open before trying to focus
        const timer = setTimeout(() => {
          inputRefs.current[0].focus();
        }, 300); // Adjust the delay depending on your animation speed
  
        return () => {
          clearTimeout(timer);
        }
      }
    }, [verificationModal]);
  
    const handleOtpChange = (index, e) => {
      const value = e.target.value;
      if(isNaN(value)) return;
  
      const newOtp = [...otp];
      //Allow only one input
      newOtp[index] = value.substring(value.length - 1);
      setOtp(newOtp);
  
      // move to the next input if current field is filled
      if (value && index < length - 1 && inputRefs.current[index + 1]) {
        inputRefs.current[index + 1].focus();
      }
    }
  
    const handleClick = (index) => {
      inputRefs.current[index].setSelectionRange(1, 1);
  
      //optional
      if (index > 0 && !otp[index - 1]) {
        inputRefs.current[otp.indexOf("")].focus();
      }
    }
  
    const handleKeyDown = (index, e) => {
     if (e.key === 'Backspace' && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
  
      //Move cursor to the previous input field
      inputRefs.current[index - 1].focus();
     }
    }

    // Automatically hide modal after 3 seconds
    useEffect(() => {
        if (showModal) {
        const timer = setTimeout(() => {
            setShowModal(false);
        }, 3000);  // Auto-close modal after 3 seconds

        return () => clearTimeout(timer);  // Cleanup the timer if the modal is manually closed
        }
    }, [showModal]);

    return (
        <form className='pt-8' onSubmit={handleSubmit}>
            <div className="font-body ">            
            <div className='w-full'>
                    <div className="flex space-x-4 text-gray-500 font-semibold">
                        <div className="w-full mb-6">                        
                        <select
                            id="category"
                            name="category"
                            onChange={handleChange}
                            className="w-full p-2  bg-transparent border border-[#6C6C6C] focus:border-blue-500 focus:ring-blue-500"
                        >
                            {titles.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                            ))}
                        </select>                            
                        </div>
                        <div className="w-full mb-6">
                        
                        <select
                        id="country"
                        name="country"
                        onChange={handleChange}
                        className="w-full p-2  bg-transparent border border-[#6C6C6C] focus:border-blue-500 focus:ring-blue-500"
                        >
                        <option value="">Country of Residence</option>
                        {countries.map((option) => (
                            <option key={option.value} value={option.value}>
                            {option.label}
                            </option>
                        ))}
                        </select>                            
                        </div>
                    </div>
                    <div className="flex space-x-4 text-gray-500 font-semibold">
                        <div className="mb-6 flex-grow">
                            <label htmlFor="businessName" className="block mb-2">Business Name</label>
                            <input type="text" id="businessName" name="businessName" 
                            onChange={handleChange}
                            placeholder="John" className="w-full p-2  bg-transparent border border-[#6C6C6C]" />
                        </div>
                        <div className="mb-6 flex-grow">
                            <label htmlFor="name" className="block mb-2">Full Name</label>
                            <input type="text" id="username" name="username" 
                            onChange={handleChange}
                            placeholder="John" className="w-full p-2  bg-transparent border border-[#6C6C6C]" />
                        </div>
                    </div>
                    <div className="flex space-x-4 text-gray-500 font-semibold">
                        <div className="mb-6 flex-grow">
                            <label htmlFor="email" className="block mb-2">Email Address</label>
                            <input type="email" id="email" name="email"
                            onChange={handleChange}
                            placeholder="example@email.com" 
                            className="w-full p-2  bg-transparent border border-[#6C6C6C]" />
                        </div>
                        <div className="mb-6 flex-grow">
                            <label htmlFor="number" className="block mb-2">Phone Number</label>
                            <input type="number" id="number" name="number" 
                            onChange={handleChange}
                            placeholder="08012345678" 
                            className="w-full p-2  bg-transparent border border-[#6C6C6C]" />
                        </div>
                    </div>
                    
                    <div className="flex space-x-4 text-gray-500 font-semibold">
                        <div className="mb-4 flex-grow">
                            <label htmlFor="password" className="block mb-2">Password</label>
                            <div className="w-full relative p-2  bg-transparent border border-[#6C6C6C]">
                                <input type={passwordVisible ? 'text' : 'password'} id="password" name="password"
                                onChange={handleChange}
                                placeholder="********" 
                                className="w-full bg-transparent outline-none" />
                                <span 
                                    className='absolute right-3 top-1/2 transform -translate-y-1/2 text-xl cursor-pointer' 
                                    onClick={() => SetPasswordVisible(!passwordVisible)}>
                                    {passwordVisible ? <FaEyeSlash/> : <FaEye/>}
                                </span>
                            </div>
                        </div>
                        <div className="mb-4 flex-grow">
                            <label htmlFor="confirm" className="block mb-2">Confirm Password</label>
                            <div className="w-full relative p-2  bg-transparent border border-[#6C6C6C]">
                                <input type={confirmPasswordVisible ? 'text' : 'password'} id="confirm" name="confirm" 
                                onChange={handleChange}
                                placeholder="********" 
                                className="w-full bg-transparent outline-none" />
                                <span 
                                    className='absolute right-3 top-1/2 transform -translate-y-1/2 text-xl cursor-pointer' 
                                    onClick={() => SetConfirmPasswordVisible(!confirmPasswordVisible)}>
                                    {confirmPasswordVisible ? <FaEyeSlash/> : <FaEye/>}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>               
            </div>  
            <div className="flex justify-center items-center">
                <button type="submit" 
                className="flex items-center space-x-4 px-4 py-3 bg-primary text-white text-lg cursor-pointer mt-2">
                
                    <p className="text-md">Sign Up</p>
                <img src="/images/signup/icon.svg" alt="Sign Up" 
                className="max-w-sm"
                />
                
                </button>
            </div>              

            <AnimatePresence>
                {showModal && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                    duration: .3,
                    ease: 'easeInOut'
                    }}
                    exit={{ opacity: 0 }}
                    className="fixed left-0 right-0 top-0 bottom-0 z-50 bg-black/25 flex items-center justify-center"
                >
                    <motion.div
                    initial={{ 
                        translateY: -400, 
                        opacity: 0,
                        }}
                    animate={{ 
                        translateY: 0, 
                        opacity: 1 
                        }}
                        transition={{
                        duration: .3,
                        ease: 'easeOut'
                        }}
                    exit={{ translateY: -400, opacity: 0 }}
                    className="relative bg-[#ECECEC] p-5 pt-8 rounded-xl .transition-all { transition: all 0.3s ease-in-out; } w-64 max-w-[90%] flex justify-center items-center flex-col gap-4"
                    >
                    <FaTimes
                        className="bg-gray-500 p-2 rounded-full text-4xl cursor-pointer text-white absolute -left-2 -top-2"
                        onClick={() => setShowModal(false)}
                    />
                    <p className="font-serif text-lg text-center">{errorMessage}</p>
                    <motion.div className="actions">
                        <button 
                            type="button" 
                            className='bg-[#6E3640] py-2 px-4 text-white cursor-pointer rounded-md'
                            onClick={() => setShowModal(false)}
                        >
                            OK
                        </button>
                    </motion.div>
                    </motion.div>
                </motion.div>
                )}
            </AnimatePresence>  

            {/* Verify Email Address */}
            <AnimatePresence>
                {verificationModal && (
                    <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
                    >
                    <motion.div className="bg-[#ECECEC] p-6 rounded-lg relative flex flex-col justify-center items-center gap-1 w-64 max-w-[90%]">
                        <FaTimes 
                        className="bg-gray-500 p-2 rounded-full text-4xl cursor-pointer text-white absolute -left-2 -top-2" 
                        onClick={() => setVerificationModal(false)} 
                        />
                            <div className='font-serif text-xl mb-2'>Enter OTP</div>
                            <div className='flex gap-5'>
                            {otp.map((value, index) => (
                              <input
                                key={index}
                                ref={(input) => inputRefs.current[index] = input}
                                type="text"
                                value={value}
                                onChange={(e) => handleOtpChange(index, e)}
                                onClick={() => handleClick(index)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                className='border border-gray-400 w-8 h-8 rounded-md bg-transparent outline-none text-center'
                              />
                            ))}
                            </div>
                            <div 
                            className='cursor-pointer' 
                            onClick={handleResendOTP}
                            >
                            Resend OTP
                            </div>
                            <button 
                            type="button" 
                            className='bg-[#6E3640] py-2 px-4 text-white cursor-pointer rounded-md flex items-center gap-1'
                            onClick={handleVerifyOTP}
                            >
                                Verify <FaCheck/>
                            </button>
                    </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </form>
        );
    };


export default SellerSignUpForm