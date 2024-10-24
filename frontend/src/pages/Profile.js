import React, { useState, useRef } from 'react';
import { FaPen, FaPlus } from 'react-icons/fa';
import Wishlist from '../components/Wishlist';
import Orders from '../components/Orders';
import Recommended from '../components/Recommended';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Profile = () => {
  const { currentUser } = useSelector(state => state.user);
  const [visible, setVisible] = useState('Recommended');
  const navigate = useNavigate();
  const ref = useRef(null);

  const editProfile = () => {
    navigate('/edit-profile');
  }

  // Function to change the active tab
  const opentab = (tabname) => {
    setVisible(tabname);
  };

  return (
    <div className="relative" ref={ref}>
      {/* Parallax Image Background */}
      <div className="absolute top-16 left-0 w-full z-0 overflow-hidden h-[200px]">
        <img
          src={`${process.env.PUBLIC_URL}/images/assets/profile.svg`}
          alt="Profile banner"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content sliding over the image */}
      <div
            className="w-full z-10 relative pt-72 px-10 py-20"
      >
        <div className='bg-white w-full'>
            <div className="bg-white relative border-2 border-black px-5 py-3 flex flex-col gap-4">
            <div className="flex sm:flex-row flex-col gap-10 lg:gap-52 sm:gap-32">
                <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                    <div className="font-semibold text-2xl">Title</div>
                    <div className="flex items-center gap-0 uppercase">
                    <img src={`${process.env.PUBLIC_URL}/images/assets/title.svg`} alt="Title" />
                    {currentUser.category}
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <div className="font-semibold text-2xl">Email Address</div>
                    <div>{currentUser.email}</div>
                </div>
                </div>
                <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                    <div className="font-semibold text-2xl">Name</div>
                    <div className='flex gap-1 items-center'>
                      {!currentUser.isAdmin && <div>{currentUser.businessName}</div>}
                      <div>{currentUser.username}</div>
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <div className="font-semibold text-2xl">Phone Number</div>
                    <div>(+234) {currentUser.number}</div>
                </div>
                </div>
            </div>
            <div className="flex items-center cursor-pointer font-mono w-full justify-center sm:gap-2 gap-1 text-[#6E3640]">
                <FaPlus size={15} className='sm:w-[15px] w-[10px]' />
                <div className='font-serif text-[#6E3640] sm:text-lg text-sm'>Add shipping address</div>
            </div>
            <div 
              className="flex gap-1 items-baseline border border-[#6E3640] py-1 px-1.5 absolute top-2 right-2 cursor-pointer"
              onClick={ editProfile }>
                <FaPen size={10} />
                <div>Edit</div>
            </div>
            </div>

            {/* Tabs */}
            <div className="w-full flex flex-col lg:gap-5 mt-8 py-10">
            <div className="w-full border-b border-[#6E3640] flex flex-col sm:flex-row items-center justify-between py-1">
                <p
                className={`w-80 max-w-full py-1 text-[#6E3640] flex items-center justify-center cursor-pointer transition-all duration-300 font-medium ${
                    visible === 'Recommended' ? 'bg-[#6E3640] text-white' : ''
                }`}
                onClick={() => opentab('Recommended')}
                >
                Recommended
                </p>
                <p
                className={`w-80 max-w-full py-1 text-[#6E3640] flex items-center justify-center cursor-pointer transition-all duration-300 font-medium ${
                    visible === 'Order' ? 'bg-[#6E3640] text-white' : ''
                }`}
                onClick={() => opentab('Order')}
                >
                Order History
                </p>
                <p
                className={`w-80 max-w-full py-1 text-[#6E3640] flex items-center justify-center cursor-pointer transition-all duration-300 font-medium ${
                    visible === 'Wishlist' ? 'bg-[#6E3640] text-white' : ''
                }`}
                onClick={() => opentab('Wishlist')}
                >
                Wishlist
                </p>
            </div>

            {/* Tab Contents */}
            {visible === 'Recommended' && <Recommended />}
            {visible === 'Order' && <Orders />}
            {visible === 'Wishlist' && <Wishlist />}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;