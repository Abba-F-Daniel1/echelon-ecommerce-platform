import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  updateFailure, 
  updateStart, 
  updateSuccess, 
  deleteUserFailure, 
  deleteUserStart, 
  deleteUserSuccess,
  signOutSuccess
} from '../redux/user/userSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEye, FaEyeSlash, FaTimes } from 'react-icons/fa';

const MaleIcon = () => (
  <img src="/images/icon/male.svg" alt="male" />
);

const FemaleIcon = () => (
  <img src="/images/icon/female.png" width="28" height="29" alt="female" />
);

const EditProfile = () => {
  const dispatch = useDispatch();
  const { currentUser } = useSelector(state => state.user);
  const [updateUserSuccess, setUpdateUserSuccess] = useState(null);
  const [updateUserError, setUpdateUserError] = useState(null);
  const [formData, setFormData] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [viewPassword, setViewPassword] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const handleTitleSelect = (selectedTitle) => {
    setFormData((prevState) => ({ ...prevState, title: selectedTitle }));
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  }

  const handleSubmit = async (e) =>{
    e.preventDefault();
    setUpdateUserError(null);
    setUpdateUserSuccess(null);

    if (Object.keys(formData).length === 0) {
      setUpdateUserError('No changes made');
      setShowModal(true);
      return;
    }

    try {
      dispatch(updateStart());
      const res = await fetch(`/api/user/update/${currentUser._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        dispatch(updateFailure(data.message));
        setUpdateUserError(data.message);
        setShowModal(true);

      } else {
        dispatch(updateSuccess(data));
        setUpdateUserSuccess("User's profile updated successfully");
        setShowModal(true);
      }
    } catch (error) {
      dispatch(updateFailure(error.message));
      setUpdateUserError(error.message);
      setShowModal(true);
    }
  }

  useEffect(() => {
    if (currentUser) {
      setFormData({
        username: currentUser.username,
        email: currentUser.email,
        number: currentUser.number,
        category: currentUser.category,
        country: currentUser.country,
        businessName: currentUser.businessName,
      });
    }
    
  }, [currentUser]);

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
    <div className="bg-white p-8 max-w-2xl mx-auto md:mt-16">
      <h1 className="font-montserrat font-normal text-[32px] uppercase text-center text-bacground mb-8 tracking-wider">
        Edit Profile
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="relative mb-6" ref={dropdownRef}>
          <div className="border-b border-background p-4 flex justify-between items-center w-[200px]">
            <span className="font-montserrat font-semibold text-[20px] uppercase text-background flex items-center">
            {formData.category ? (
                <>
                  {formData.category === 'mr' ? <MaleIcon /> : <FemaleIcon />}
                  <span className="ml-2">{formData.category.toUpperCase()}</span>
                </>
              ) : (
                'TITLE'
            )}
            </span>
            <button
              type="button"
              className="flex items-center font-montserrat font-medium text-[20px] text-background ml-8"
              onClick={toggleDropdown}
            >
              {isDropdownOpen ? <ChevronUp /> : <ChevronDown />}
            </button>
          </div>
          {isDropdownOpen && (
            <div className="absolute top-0 left-0 w-[200px] bg-gray-100 shadow-md transition-all duration-300 ease-in-out">
              <button
                type="button"
                className="w-full flex items-center p-4 hover:bg-gray-300 transition-colors"
                onClick={() => handleTitleSelect('Mr')}
              >
                <MaleIcon />
                <span className="ml-2 font-montserrat font-medium text-[20px] uppercase">MR</span>
              </button>
              <button
                type="button"
                className="w-full flex items-center p-4 hover:bg-gray-300 transition-colors"
                onClick={() => handleTitleSelect('Mrs')}
              >
                <FemaleIcon />
                <span className="ml-2 font-montserrat font-medium text-[20px] uppercase">MRS</span>
              </button>
            </div>
          )}
        </div>

        <div className="mb-6">
          <label className="font-montserrat font-medium text-[28px] text-background block mb-2">
            Name
          </label>
          <div className="border-b border-background">
            <input
              type="text"
              name='username'
              id='username'
              onChange={handleChange}
              placeholder={currentUser.username}
              className="font-montserrat font-normal text-[24px] text-background w-full focus:outline-none"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="font-montserrat font-medium text-[28px] text-background block mb-2">
            Email Address
          </label>
          <div className="border-b border-background">
            <input
              type="email"
              name='email'
              id='email'
              onChange={handleChange}
              placeholder={currentUser.email}
              className="font-montserrat font-normal text-[24px] text-background w-full focus:outline-none"
            />
          </div>
        </div>

        <div className="mb-16">
          <label className="font-montserrat font-medium text-[28px] text-background block mb-2">
            Phone Number
          </label>
          <div className="border-b border-background">
            <input
              type="tel"
              name='number'
              id='number'
              onChange={handleChange}
              placeholder={currentUser.number}
              className="font-montserrat font-normal text-[24px] text-background w-full focus:outline-none"
            />
          </div>
        </div>

        <div className="mb-16">
          <label className="font-montserrat font-medium text-[28px] text-background block mb-2">
            Password
          </label>
          <div className="border-b border-background relative">
            <input
              type={viewPassword ? 'password' : 'text'}
              name='password'
              id='password'
              onChange={handleChange}
              placeholder='Password'
              className="font-montserrat font-normal text-[24px] text-background w-full focus:outline-none"
            />
            <div 
              className='absolute right-3 cursor-pointer top-1/2 transform -translate-y-1/2 text-2xl'
              onClick={() => setViewPassword(!viewPassword)}
            >
            {viewPassword
            ? <FaEye className=''/>
            : <FaEyeSlash/>
            }
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="bg-[#6E3640] text-white font-montserrat font-normal text-[24px] py-1 px-5 rounded-md hover:bg-[#5a2d35] transition-colors"
          >
            Done
          </button>
        </div>
      </form>

      <AnimatePresence>
          {showModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
            >
              <motion.div className="bg-[#ECECEC] p-6 rounded-lg relative flex flex-col justify-center items-center gap-1 w-64 max-w-[90%]">
                <FaTimes 
                  className="bg-gray-500 p-2 rounded-full text-4xl cursor-pointer text-white absolute -left-2 -top-2" 
                  onClick={() => setShowModal(false)} 
                />
                    <div className='font-serif text-xl mb-2 text-center'>
                      {updateUserError || updateUserSuccess}
                    </div>
                    <button 
                      type="button" 
                      className='bg-[#6E3640] py-2 px-4 text-white cursor-pointer rounded-md flex items-center gap-1'
                      onClick={() => setShowModal(false)}
                      >
                        OK
                    </button>
              </motion.div>
            </motion.div>
          )}
      </AnimatePresence>
    </div>
  );
};

export default EditProfile;