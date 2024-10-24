import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInSuccess, signInFailure, signInStart } from '../redux/user/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaEye, FaEyeSlash } from 'react-icons/fa';
import OAuth from '../components/OAuth';

function Login() {
  const [formData, setFormData] = useState({});
  const { loading, error: errorMessage } = useSelector(state => state.user);
  const [showModal, setShowModal] = useState(false);  // Modal visibility state
  const [passwordVisible, SetPasswordVisible] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value.trim() });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      dispatch(signInFailure('Kindly fill out all fields.'));
      setShowModal(true);  // Show the modal when there's an error
      return;
    }

    try {
      dispatch(signInStart());

      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success === false) {
        dispatch(signInFailure(data.message));
        setShowModal(true);  // Show the modal when there's an error
        return;
      };

      if (res.ok) {
        dispatch(signInSuccess(data));
        navigate('/');
      }

    } catch (error) {
      dispatch(signInFailure(error.message));
      setShowModal(true);  // Show the modal when there's an error
      console.log(error)
    }
  }

  // Automatically hide modal after 3 seconds
  useEffect(() => {
    if (showModal) {
      const timer = setTimeout(() => {
        setShowModal(false);
        // Optionally reset error if you also want it to disappear after 5 seconds
        // dispatch(updateFailure(null)); 
      }, 3000); // 3 seconds
  
      // Cleanup the timer if the component unmounts or the state changes before 5 seconds
      return () => clearTimeout(timer);
    }

  }, [showModal]);

  return (
    <div className="flex justify-center items-center h-screen foont-body bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url(./images/assets/backgroundabout.png)' }}>
      <div className="bg-white bg-opacity-70 p-10 rounded-lg text-center w-full h-auto pt-32 pb-20"> {/* Added more padding top and bottom */}
        <h1 className="font-medium text-2xl text-primary mb-5">Log In</h1>
        <form onSubmit={handleSubmit}>
          <input 
            type="email" 
            id="email" 
            name="email" 
            placeholder="Email Address" 
            className="w-full p-3 my-3 border border-gray-300 rounded-md"
            onChange={handleChange}
          />
          <div className="w-full relative rounded-md">
              <input 
                type={passwordVisible ? 'text' : 'password'} 
                id="password" 
                name="password" 
                onChange={handleChange}
                placeholder="Password"
                className="w-full p-3 my-3 border border-gray-300 rounded-md" />
                <span 
                    className='absolute right-3 top-1/2 transform -translate-y-1/2 text-xl cursor-pointer' 
                    onClick={() => SetPasswordVisible(!passwordVisible)}>
                    {passwordVisible ? <FaEyeSlash/> : <FaEye/>}
                </span>
          </div>
          <button 
            className="bg-primary text-white py-3 px-6 rounded-md cursor-pointer w-32 mx-auto mt-5 hover:bg-[#570a26] transition-all"
            type="submit"
          >
            Log In →
          </button>
        </form>

        <div className="flex justify-center items-center my-8">
          <OAuth/>
        </div>

        <div className="text-center font-bold">
          <p>Don’t have an account? <Link to="/signup" className="text-primary hover:underline">Sign up</Link></p>
        </div>
        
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
    </div>
  );
}

export default Login;