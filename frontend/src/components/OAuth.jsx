import React from 'react'
import { FcGoogle } from 'react-icons/fc'
import { GoogleAuthProvider, signInWithPopup, getAuth, FacebookAuthProvider } from 'firebase/auth'
import { app } from '../firebase'
import { useDispatch } from 'react-redux'
import { signInSuccess } from '../redux/user/userSlice'
import { useNavigate } from 'react-router-dom'
import { FaFacebookF } from 'react-icons/fa'

const OAuth = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const auth = getAuth(app);

    const handleGoogleClick = async () => {
        const provider = new GoogleAuthProvider()
        provider.setCustomParameters({ prompt: 'select_account'})
        try {
          const resultsFromGoogle = await signInWithPopup(auth, provider);
          const res = await fetch ('/api/auth/google', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: resultsFromGoogle.user.displayName,
                email: resultsFromGoogle.user.email,
                googlePhotoUrl: resultsFromGoogle.user.photoURL,
            }),
          })

          const data = await res.json()

          if (res.ok) {
            dispatch(signInSuccess(data))
            navigate('/')
          }
        } catch (error) {
            console.log(error);
        };
    }

    const handleFacebookClick = async () => {
      const provider = new FacebookAuthProvider();
      try {
          const resultsFromFacebook = await signInWithPopup(auth, provider);
          const { user } = resultsFromFacebook; // Get user info directly
          
          const res = await fetch('/api/auth/facebook', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                  name: user.displayName,
                  email: user.email,
                  facebookPhotoUrl: user.photoURL,
              }),
          });
  
          const data = await res.json();
          // console.log(data); // Check the response from your backend
  
          if (res.ok) {
              dispatch(signInSuccess(data));
              navigate('/'); // Navigate to the home page
          } else {
              console.error("Error:", data);
          }
      } catch (error) {
          console.error("Facebook login error:", error); // Add error handling
      }
  };

  return (
    <div className='flex items-center gap-5'>
        <button type='button' className="outline-none rounded border border-[#6E3640] p-3 text-3xl cursor-pointer flex justify-center items-center gap-2" onClick={handleGoogleClick}>
            <FcGoogle/>
        </button>
        <button type='button' className="outline-none rounded border border-[#6E3640] p-3 text-3xl cursor-pointer flex justify-center items-center gap-2" onClick={handleFacebookClick}>
            <FaFacebookF className='text-blue-600'/>
        </button>
    </div>
  )
}

export default OAuth;
