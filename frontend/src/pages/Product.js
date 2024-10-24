import React, { useState, useEffect } from 'react'; // Add useEffect here
import { Link } from 'react-router-dom';
import { FaAngleRight, FaFacebookF, FaInstagram, FaMinus, FaPlus, FaWhatsapp } from 'react-icons/fa';
import Button from '../components/common/button/Button';
import Reviews from '../components/Reviews';
import RelatedItemsSection from '../components/RelatedItemsSection';
import FAQs from '../components/Faqs/Faqs';
import axios from 'axios'; // Keep this if you're using axios later
import { motion } from 'framer-motion';
import Allreviews from '../components/Allreviews';

const Product = () => {
  // State to manage loading, error, and product data
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [product, setProduct] = useState(null); // Add this state for the product

  // State to manage the active tab
  const [activeTab, setActiveTab] = useState('All');

  // State to manage quantity
  const [quantity, setQuantity] = useState(1);
  const [lastQuantity, setLastQuantity] = useState(quantity);

  // Function to increase quantity
  const increaseQuantity = () => {
    if (quantity < 10) {
      setLastQuantity(quantity);
      setQuantity(quantity + 1);
    }
  };

  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      console.log("Fetching product data..."); // Test if useEffect is being called
      setLoading(true);
      setError(null); // Reset error state before fetching

      try {
        const response = await fetch('https://api-echelon.vercel.app/products');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        console.log("Product data:", data); // Log the fetched product data
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product data:", error.message);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, []);

  // Function to decrease quantity
  const decreaseQuantity = () => {
    if (quantity > 1) {
      setLastQuantity(quantity);
      setQuantity(quantity - 1);
    }
  };

  // Define animation variants
  const variants = {
    increase: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 400, damping: 30 } },
    decrease: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 400, damping: 30 } },
    initial: { opacity: 0, y: quantity > lastQuantity ? 20 : -20 },
  };

  // Function to change the active tab
  const opentab = (tabname) => {
    setActiveTab(tabname);
  };

  // State to manage active image and active size
  const [mainImage, setMainImage] = useState(`${process.env.PUBLIC_URL}/images/product/shoe1.svg`);
  const [selectedImage, setSelectedImage] = useState('shoe1'); // To track which image is selected
  const [activeSize, setActiveSize] = useState('XS'); // Default active size is 'XS'

  // Function to handle image click
  const handleImageClick = (imageName, imageSrc) => {
    setMainImage(imageSrc); // Set the clicked image as the main image
    setSelectedImage(imageName); // Set the clicked image as selected
  };

  // Function to handle size selection
  const handleSizeClick = (size) => {
    setActiveSize(size); // Set the clicked size as active
  };

  // Render component
  return (
    <div className='w-full px-6 lg:px-20 pt-[10rem] flex flex-col gap-8'>
      <div className='flex items-center self-center lg:self-start'>
        Home <FaAngleRight /> Men <FaAngleRight /> Shoe
      </div>
      <div className='w-full flex lg:flex-row lg:items-start items-center flex-col justify-between lg:gap-28 gap-16'>
        <div className='flex flex-col gap-4 max-w-72 min-w-72 transition-all duration-300 '>
          <div className='bg-[#ECECEC] h-72 w-full rounded-xl relative'>
            <img 
              src={mainImage} 
              alt="Main Product" 
              className='object-cover h-full w-full transition-all duration-300 ' 
            />
            <img 
              src={`${process.env.PUBLIC_URL}/images/product/zoom.svg`} 
              alt="Zoom Icon" 
              className='absolute top-4 right-4 w-4 h-4 cursor-pointer' 
            />
          </div>
          <div className='flex items-center justify-between w-full'>
            <div 
              className={`w-20 h-20 rounded-md bg-[#ECECEC] cursor-pointer ${selectedImage === 'shoe1' ? 'outline outline-2 outline-[#6E3640]' : ''}`}
              onClick={() => handleImageClick('shoe1', `${process.env.PUBLIC_URL}/images/product/shoe1.svg`)}
            >
              <img src={`${process.env.PUBLIC_URL}/images/product/shoe1.svg`} alt="Shoe 1" />
            </div>
            <div 
              className={`w-20 h-20 rounded-md bg-[#ECECEC] cursor-pointer ${selectedImage === 'shoe2' ? 'outline outline-2 outline-[#6E3640]' : ''}`}
              onClick={() => handleImageClick('shoe2', `${process.env.PUBLIC_URL}/images/product/shoe2.svg`)}
            >
              <img src={`${process.env.PUBLIC_URL}/images/product/shoe2.svg`} alt="Shoe 2" />
            </div>
            <div 
              className={`w-20 h-20 rounded-md bg-[#ECECEC] cursor-pointer ${selectedImage === 'shoe3' ? 'outline outline-2 outline-[#6E3640]' : ''}`}
              onClick={() => handleImageClick('shoe3', `${process.env.PUBLIC_URL}/images/product/shoe3.svg`)}
            >
              <img src={`${process.env.PUBLIC_URL}/images/product/shoe3.svg`} alt="Shoe 3" />
            </div>
          </div>
        </div>

        <div className='flex flex-col gap-3 lg:items-start items-center max-w-full'>
          <h1 className='font-normal text-3xl text-center'>Men's Trendy Casual Sneakers</h1>
          <div className='flex items-center gap-2'>
            <img src={`${process.env.PUBLIC_URL}/images/ratings/rating1.svg`} alt="Rating" className='h-4' />
            <div className='text-[10px]'>4.5/5</div>
          </div>
          <div className='flex items-center gap-2'>
            <div className='font-semibold text-xl'>$120</div>
            <div className='text-gray-400 line-through text-xl'>$200</div>
            <div className='text-[10px] text-red-500 bg-red-100 py-0.5 px-2 rounded'>-40%</div>
          </div>
          <div className='flex flex-col gap-1 text-gray-500 font-sans lg:w-fit max-w-full w-[30rem]'>
            <div>In stock</div>
            <div className=' md:w-100px'>
              This sneaker is lightweight, breathable, and designed for comfort with a durable rubber sole, cushioned insole, and a stylish, modern look suitable for both casual and athletic wear.
            </div>
          </div>

          {/* Color and Size Selection */}
          <div className='flex flex-col gap-3 w-[30rem] max-w-full border-2 border-gray-500 border-x-0 border-b-0 pt-2'>
            {/* Select colors */}
            <div className='flex flex-col gap-1'>
              <div className='font-normal'>Select colors</div>
              <div className='flex items-center gap-3'>
                <div className='w-8 h-8 rounded-full bg-[#6E3640] cursor-pointer'></div>
                <div className='w-8 h-8 rounded-full bg-black cursor-pointer'></div>
                <div className='w-8 h-8 rounded-full bg-gray-800 cursor-pointer'></div>
              </div>
            </div>

            {/* Choose size */}
            <div className='flex flex-col gap-1'>
              <div className='font-normal'>Choose size</div>
              <div className='flex items-center gap-3'>
                <div 
                  className={`border-l-[1px] border-[#6E3640] w-10 h-8 flex items-center justify-center cursor-pointer ${activeSize === 'XS' ? 'bg-[#6E3640] text-white' : 'bg-white text-[#6E3640]'}`}
                  onClick={() => handleSizeClick('XS')}
                >XS</div>
                <div 
                  className={`border-l-[1px] border-[#6E3640] w-10 h-8 flex items-center justify-center cursor-pointer ${activeSize === 'S' ? 'bg-[#6E3640] text-white' : 'bg-white text-[#6E3640]'}`}
                  onClick={() => handleSizeClick('S')}
                >S</div>
                <div 
                  className={`border-l-[1px] border-[#6E3640] w-10 h-8 flex items-center justify-center cursor-pointer ${activeSize === 'M' ? 'bg-[#6E3640] text-white' : 'bg-white text-[#6E3640]'}`}
                  onClick={() => handleSizeClick('M')}
                >M</div>
                <div 
                  className={`border-l-[1px] border-[#6E3640] w-10 h-8 flex items-center justify-center cursor-pointer ${activeSize === 'L' ? 'bg-[#6E3640] text-white' : 'bg-white text-[#6E3640]'}`}
                  onClick={() => handleSizeClick('L')}
                >L</div>
                <div 
                  className={`border-l-[1px] border-[#6E3640] w-10 h-8 flex items-center justify-center cursor-pointer ${activeSize === 'XL' ? 'bg-[#6E3640] text-white' : 'bg-white text-[#6E3640]'}`}
                  onClick={() => handleSizeClick('XL')}
                >XL</div>
                <div 
                  className={`border-l-[1px] border-[#6E3640] w-10 h-8 flex items-center justify-center cursor-pointer ${activeSize === 'XXL' ? 'bg-[#6E3640] text-white' : 'bg-white text-[#6E3640]'}`}
                  onClick={() => handleSizeClick('XXL')}
                >XXL</div>
              </div>
            </div>
          </div>
          <div className='flex flex-col sm:flex-row items-center gap-5'>
              <div className='flex items-center rounded-full h-10 w-28 justify-between px-3 shadow-md shadow-black overflow-hidden'>
                  <FaMinus 
                    className='cursor-pointer'
                    onClick={decreaseQuantity}
                  />
                  {/* Animated quantity */}
                  <motion.div
                    key={quantity}  // Re-trigger animation on quantity change
                    initial="initial"
                    animate={quantity > lastQuantity ? "increase" : "decrease"}
                    variants={variants}
                    className='transition-all duration-75 ease-in-out font-semibold'
                  >
                    {quantity}
                  </motion.div>
                  <FaPlus 
                    className='cursor-pointer'
                    onClick={increaseQuantity}
                  />
              </div>
              <Button
                  label={`Add to cart`}
                  className='w-52 rounded-none'
              />
          </div>
          <div className='flex flex-col gap-2 mt-2'>
              <div className='font-normal'>Share this product</div>
              <div className='flex gap-5 items-center'>
                  <Link>
                      <FaFacebookF size={15}/>
                  </Link>
                  <Link>
                      <FaInstagram size={15}/>
                  </Link>
                  <Link>
                    <img src={`${process.env.PUBLIC_URL}/images/assets/twitter.svg`} alt="Twitter icon" className='w-[15px]' />
                  </Link>
                  <Link>
                      <FaWhatsapp size={15}/>
                  </Link>
              </div>
          </div>
        </div>
      </div>
      <div className='w-full flex flex-col lg:gap-5 mt-8'>
          {/* Tab Titles */}
          <div className="w-full border-b border-[#6E3640] flex flex-col sm:flex-row items-center justify-between py-1">
              <p
              className={`w-80 max-w-full py-1 text-[#6E3640] flex items-center justify-center cursor-pointer transition-all duration-300 font-medium ${activeTab === 'All' ? 'bg-[#6E3640] text-white' : ''}`}
              onClick={() => opentab('All')}
              >
              Product Details
              </p>
              <p
              className={`w-80 max-w-full py-1 text-[#6E3640] flex items-center justify-center cursor-pointer transition-all duration-300 font-medium ${activeTab === 'Reviews' ? 'bg-[#6E3640] text-white' : ''}`}
              onClick={() => opentab('Reviews')}
              >
              Rating & Reviews
              </p>
              <p
              className={`w-80 max-w-full py-1 text-[#6E3640] flex items-center justify-center cursor-pointer transition-all duration-300 font-medium ${activeTab === 'FAQ' ? 'bg-[#6E3640] text-white' : ''}`}
              onClick={() => opentab('FAQ')}
              >
              FAQs
              </p>
          </div>

          {/* Tab Contents */}
          {activeTab === 'All' && (
              <Allreviews/>
          )}
          {activeTab === 'Reviews' && (
              <Reviews />
          )}
          {activeTab === 'FAQ' && (
              <FAQs/>
          )}
      </div>

      {/* Related Items Section */}
      <RelatedItemsSection />
    </div>
  );
};

export default Product;