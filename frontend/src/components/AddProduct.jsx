import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaAngleDown, FaAngleRight, FaCamera, FaPlus, FaTimes } from 'react-icons/fa';
import { AiOutlineSave } from 'react-icons/ai';
import Seller from './common/seller/Seller';
import { getDownloadURL, getStorage, ref, uploadBytesResumable } from 'firebase/storage';
import { app } from '../firebase';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';

const AddProduct = () => {
  const { currentUser } = useSelector(state => state.user);
  const [statusDropdown, setStatusDropdown] = useState(false);
  const [tagDropdown, setTagDropdown] = useState(false);
  const [discountDropdown, setDiscountDropdown] = useState(false);
  const [categoryDropdown, setCategoryDropdown] = useState(false);
  const [imageFileUploadError1, setImageFileUploadError1] = useState(null);
  const [imageFileUploadError2, setImageFileUploadError2] = useState(null);
  const [imageFileUploadError3, setImageFileUploadError3] = useState(null);
  const [imageFileUploading1, setImageFileUploading1] = useState(false);
  const [imageFileUploading2, setImageFileUploading2] = useState(false);
  const [imageFileUploading3, setImageFileUploading3] = useState(false);
  const [imageFileUploadProgress1, setImageFileUploadProgress1] = useState(null);
  const [imageFileUploadProgress2, setImageFileUploadProgress2] = useState(null);
  const [imageFileUploadProgress3, setImageFileUploadProgress3] = useState(null);
  const dispatch = useDispatch();
  const [imageFileUrl1, setImageFileUrl1] = useState();
  const [imageFileUrl2, setImageFileUrl2] = useState();
  const [imageFileUrl3, setImageFileUrl3] = useState();
  const [imageFile1, setImageFile1] = useState(null);
  const [imageFile2, setImageFile2] = useState(null);
  const [imageFile3, setImageFile3] = useState(null);
  const [tags, setTags] = useState(['Shoes', 'Sneakers']); // initial tags
  const [newTag, setNewTag] = useState(''); // state for the new tag input
  const [addModal, setAddModal] = useState(false); // to toggle the input field
  const [showModal, setShowModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const location = useLocation();
  const filePickerRef1 = useRef();
  const filePickerRef2 = useRef();
  const filePickerRef3 = useRef();
  const navigate = useNavigate();

  const handleImageChange = (e, imageIndex) => {
    const file = e.target.files[0];

    if (file && file.type.startsWith('image/')) {
      // Depending on the index, set the appropriate image file
      switch (imageIndex) {
        case 1:
          setImageFile1(file);
          setImageFileUrl1(URL.createObjectURL(file));
          break;
        case 2:
          setImageFile2(file);
          setImageFileUrl2(URL.createObjectURL(file));
          break;
        case 3:
          setImageFile3(file);
          setImageFileUrl3(URL.createObjectURL(file));
          break;
        default:
          break;
      }

    } else {
      // setImageFileUploadError1('Only image files are allowed');

      if (imageIndex === 1) {
        setImageFileUploadError1('Only images are allowed');

      } else if (imageIndex === 2) {
        setImageFileUploadError2('Only images are allowed');

      } else if (imageIndex === 3) {
        setImageFileUploadError3('Only images are allowed');
      }
    }
  };

  useEffect(() => {
    if (imageFile1) {
      uploadImage1();
    }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageFile1]);

  const uploadImage1 = async () => {
    setImageFileUploading1(true);
    const storage = getStorage(app);
    const fileName = new Date().getTime() + imageFile1.name;
    const storageRef = ref(storage, fileName);
    const uploadTask = uploadBytesResumable(storageRef, imageFile1);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setImageFileUploadProgress1(progress.toFixed(0));
      },
      (error) => {
        setImageFileUploadError1('Could not upload image');
        setImageFileUploading1(false);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          setImageFileUrl1(downloadURL);
          setImageFileUploadProgress1(null);
          setImageFileUploading1(false);
        });
      }
    );
  };

  useEffect(() => {
    if (imageFile2) {
      uploadImage2();
    }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageFile2]);

  const uploadImage2 = async () => {
    setImageFileUploading2(true);
    const storage = getStorage(app);
    const fileName = new Date().getTime() + imageFile2.name;
    const storageRef = ref(storage, fileName);
    const uploadTask = uploadBytesResumable(storageRef, imageFile2);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setImageFileUploadProgress2(progress.toFixed(0));
      },
      (error) => {
        setImageFileUploadError2('Could not upload image');
        setImageFileUploading2(false);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          setImageFileUrl2(downloadURL);
          setImageFileUploading2(false);
          setImageFileUploadProgress2(null);
        });
      }
    );
  };

  useEffect(() => {
    if (imageFile3) {
      uploadImage3();
    }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageFile3]);

  const uploadImage3 = async () => {
    setImageFileUploading3(true);
    const storage = getStorage(app);
    const fileName = new Date().getTime() + imageFile3.name;
    const storageRef = ref(storage, fileName);
    const uploadTask = uploadBytesResumable(storageRef, imageFile3);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setImageFileUploadProgress3(progress.toFixed(0));
      },
      (error) => {
        setImageFileUploadError3('Could not upload image');
        setImageFileUploading3(false);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          setImageFileUrl3(downloadURL);
          setImageFileUploadProgress3(null);
          setImageFileUploading3(false);
        });
      }
    );
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!productInfo.category 
        || !productInfo.basePrice
        || !productInfo.description
        || !productInfo.discountPercentage
        || !productInfo.discountType
        || !productInfo.feature
        || !productInfo.name
        || !productInfo.quantity
        || !productInfo.status
        || !productInfo.tag
    ) {
        setErrorMessage('Kindly fill out all fields.');
        setShowModal(true);
        return;
    }

    if (!imageFileUrl1 || !imageFileUrl2 || !imageFileUrl3) {
        setErrorMessage('Kindly add the required images');
        setShowModal(true);
        return;
    }

    try {
      const res = await fetch('/api/product/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: productInfo.name,
          price: productInfo.basePrice,
          description: productInfo.description,
          category: productInfo.category,
          color: productInfo.color,
          size: productInfo.size,
          tag: productInfo.tag,
          status: productInfo.status,
          stockQuantity: productInfo.quantity,
          brand: currentUser.businessName,
          discount: productInfo.discountType,
          discountPercentage: productInfo.discountPercentage,
          feature: productInfo.feature,
          images: [ imageFileUrl1, imageFileUrl2, imageFileUrl3 ],
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.message);
        setShowModal(true);  // Show the modal when there's an error
        return;

      } else {
        setErrorMessage(null);
        navigate(`/Dashboard?tab=products`);
      }

    } catch (error) {
      setErrorMessage(error.message);
      console.log(error)
      setShowModal(true);
    }

  }

  const toggleDropdown = (type) => {
    if (type === 'category') {
        setCategoryDropdown(!categoryDropdown);

        // Close the other drop down
        setDiscountDropdown(false); 
        setStatusDropdown(false);
        setTagDropdown(false);

    } else if (type === 'discount') {
        setDiscountDropdown(!discountDropdown);

        // Close the other drop down
        setCategoryDropdown(false); 
        setStatusDropdown(false);
        setTagDropdown(false);

    } else if (type === 'tag') {
      setTagDropdown(!tagDropdown);

      // Close the other drop down
      setDiscountDropdown(false);
      setCategoryDropdown(false);
      setStatusDropdown(false);

    } else if (type === 'status') {
      setStatusDropdown(!statusDropdown);

      // Close the other drop down
      setDiscountDropdown(false);
      setCategoryDropdown(false);
      setTagDropdown(false);
    }
}

  const selectOption = (type, value) => {
    if (type === 'category') {
      setProductInfo({ ...productInfo, category: value });
      setCategoryDropdown(false);

    } else if (type === 'tag') {
      setProductInfo({ ...productInfo, tag: value });
      setTagDropdown(false);

    } else if (type === 'status') {
      setProductInfo({ ...productInfo, status: value });
      setStatusDropdown(false);

    } else if (type === 'discount') {
      setProductInfo({ ...productInfo, discount: value });
      setDiscountDropdown(false);
    }
  }

  const categoryRef = useRef()
  const tagRef = useRef();
  const statusRef = useRef();
  const discountRef = useRef();

  useEffect(() => {
    const closeDropdown = (event) => {
      if (tagRef.current && !tagRef.current.contains(event.target)) {
        setTagDropdown(false);
    }

    if ( categoryRef.current && !categoryRef.current.contains(event.target)) {
        setCategoryDropdown(false);
    }

    if (statusRef.current && !statusRef.current.contains(event.target)) {
        setStatusDropdown(false);
    }

    if (discountRef.current && !discountRef.current.contains(event.target)) {
        setDiscountDropdown(false);
    }
    };

    document.addEventListener('mousedown', closeDropdown);

    return () => {
        document.removeEventListener('mousedown', closeDropdown);
    };
  });

  useEffect(() => {
    if (imageFileUploadError1 || imageFileUploadError2 || imageFileUploadError3 || showModal) {
      const timer = setTimeout(() => {

        setImageFileUploadError1(null);
        setImageFileUploadError2(null);
        setImageFileUploadError3(null);
        setShowModal(false);
        // Optionally reset error if you also want it to disappear after 5 seconds
        // dispatch(updateFailure(null)); 
      }, 2000); // 3 seconds
  
      // Cleanup the timer if the component unmounts or the state changes before 5 seconds
      return () => clearTimeout(timer);
    }
  }, [imageFileUploadError1, imageFileUploadError2, imageFileUploadError3, showModal]);

  const [tab, setTab] = useState('');

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get('tab');

    if (tabFromUrl) {
      setTab(tabFromUrl);
    }

  }, [location.search]);

  // Function to handle adding a tag
  const handleAddTag = () => {
    if (newTag.trim()) {
      setTags((prevTags) => [...prevTags, newTag.trim()]); // Add new tag
      setNewTag(''); // Clear input
      setAddModal(false); // Close input field
    }
  };

  // Function to handle deleting a tag
  const handleDeleteTag = (index) => {
    setTags((prevTags) => prevTags.filter((_, i) => i !== index)); // Remove tag by index
  };

  const [productInfo, setProductInfo] = useState({
    name: '',
    description: '',
    quantity: '',
    category: '',
    color: '',
    size: '',
    tag: '',
    status: '',
    basePrice: '',
    discountType:'',
    feature: '',
    discountPercentage: '',
  });

  const [completionPercentage, setCompletionPercentage] = useState(0);

  // Required fields for product completion
  const requiredFields = ['name', 'description', 'category', 'tag', 'status', 'basePrice', 'color', 'discountType', 'quantity', 'discountPercentage', 'feature'];

  // Function to calculate percentage
  const calculateCompletion = () => {
    const filledFields = requiredFields.filter(field => productInfo[field]);
    const percentage = (filledFields.length / requiredFields.length) * 100;
    setCompletionPercentage(percentage);
  };

  // Update the completion percentage whenever product info changes
  useEffect(() => {
    calculateCompletion();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productInfo]);

  // Handle input change for the product details
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductInfo((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const cancelAddProduct = () => {
    setProductInfo({
    name: '',
    description: '',
    productId: '',
    quantity: '',
    category: '',
    tag: '',
    status: '',
    photo: '',
    basePrice: '',
    discountType:'',
    feature: '',
    discountPercentage: '',
    });
    
    setImageFileUrl1(null);
    setImageFileUrl2(null);
    setImageFileUrl3(null);
  }

  return (
    <div className='flex flex-col gap-10 relative xl:pl-56'>
        <Seller/>

         <div className='flex flex-col gap-5'>
            <div className='flex justify-between xl:items-end xl:gap-0 gap-4 xl:flex-row flex-col'>
              <div className='flex flex-col'>
                <div className='font-semibold text-2xl'>Add Product</div>
                <div className='flex items-center gap-3 font-serif'>
                  <Link 
                    to={'/Dashboard?tab=collection'} 
                    className={`hover:underline transition-all duration-300`}
                  >
                    Dashboard
                  </Link> 
                  <FaAngleRight/> 
                  <Link 
                    to={'/Dashboard?tab=products'}  
                    className='hover:underline transition-all duration-300'
                  >
                    Product List
                  </Link> 
                  <FaAngleRight/> 
                  <div className='text-[#5C2F2F] cursor-pointer'>Add Product</div>
                </div>
              </div>
              <div className='flex items-center gap-5'>
                <button 
                  type="button"
                  className='px-3 py-2 border border-black flex gap-1 items-center justify-center cursor-pointer rounded-md'
                  onClick={() => cancelAddProduct()}
                >
                  <FaTimes/>
                  Cancel
                </button>
                  <button 
                    type="submit"
                    className='px-3 py-2 bg-[#6E3640] border border-[#6E3640] cursor-pointer text-white rounded-md flex items-center gap-1 outline-none'
                    onClick={handleSubmit}
                  >
                    <AiOutlineSave/>
                    Save Product
                  </button>
              </div>
            </div>
            <form className='flex flex-col gap-10' onSubmit={handleSubmit}>

              {/* General Information */}
              <div className='flex xl:flex-row flex-col gap-10'>
                <div className='flex flex-col gap-2 bg-white px-4 py-8 rounded-lg max-w-50'>
                  <div className='font-medium text-lg'>General information</div>
                  <div className='flex flex-col gap-1'>
                    <div className='font-medium'>Product name</div>
                    <input 
                    type="text" 
                    name='name'
                    onChange={handleInputChange}
                    autoComplete='off'
                    value={productInfo.name}
                    placeholder='Name of product'
                    className='bg-[#ECECEC] p-2 rounded-lg font-serif outline-none'
                  />
                  </div>
                  <div className='flex flex-col gap-1'>
                    <div className='font-medium'>Description</div>
                    <textarea 
                      name="description" 
                      rows="5"
                      value={productInfo.description}
                      autoComplete='off'
                      onChange={handleInputChange}
                      placeholder='Product description'
                      className='resize-none bg-[#ECECEC] p-3 rounded-lg font-serif outline-none w-[45rem] max-w-full'
                    ></textarea>
                  </div>
                </div>
                <div className='flex flex-col gap-5'>
                  <div className='bg-white p-4 rounded-lg flex flex-col gap-2 w-fit'>
                    <div className='font-medium text-lg'>Category</div>
                    <div className='flex flex-col gap-1'>
                      <div className='font-medium'>Product category</div>
                      <div className='w-52 relative font-serif' ref={categoryRef}>
                        <div 
                          className='w-full bg-[#ECECEC] flex justify-between items-center rounded-md relative'
                        >
                          <input 
                            type="text" 
                            placeholder='Select a category'
                            value={productInfo.category}
                            name='category'
                            onFocus={() => toggleDropdown('category')}
                            autoComplete='off'
                            onChange={handleInputChange}
                            className={`rounded-md h-full w-full py-2 px-3 bg-transparent outline-none`}
                          />
                          <FaAngleDown 
                            className='absolute right-3 cursor-pointer'
                            onClick={() => toggleDropdown('category')}
                          />
                        </div>
                        <ul 
                          className={`list-none absolute top-10 w-full bg-[#ECECEC] p-2 z-50 rounded-md transition-all duration-700 ease-in-out transform overflow-hidden
                            ${categoryDropdown 
                              ? 'translate-y-0 opacity-1' 
                              : '-translate-y-2 opacity-0 pointer-events-none'
                            }`
                            }
                        >
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('category', 'category1')}
                            >
                            category1
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('category', 'category2')}
                            >
                            category2
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('category', 'category3')}
                            >
                            category3
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('category', 'category4')}
                            >
                            category4
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('category', 'category5')}
                            >
                            category5
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className='flex flex-col gap-1 w-fit'>
                      <div className='font-medium'>Product tags</div>
                      <div className='w-52 relative font-serif' ref={tagRef}>
                        <div 
                          className='w-full bg-[#ECECEC] flex justify-between items-center rounded-md relative'
                        >
                          <input 
                            type="text" 
                            name='tag'
                            placeholder='Select a tag'
                            value={productInfo.tag}
                            autoComplete='off'
                            onFocus={() => toggleDropdown('tag')}
                            onChange={handleInputChange}
                            className='rounded-md h-full w-full py-2 px-3 bg-transparent outline-none'
                          />
                          <FaAngleDown 
                            className='cursor-pointer absolute right-3'
                            onClick={() => toggleDropdown('tag')}
                          />
                        </div>
                        <ul 
                          className={`list-none absolute top-10 w-full bg-[#ECECEC] p-2 z-50 rounded-md transition-all duration-700 ease-in-out transform overflow-hidden
                            ${tagDropdown 
                              ? 'translate-y-0 opacity-1' 
                              : '-translate-y-2 opacity-0 pointer-events-none'
                            }`
                            }
                        >
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('tag', 'tag1')}
                            >
                            tag1
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('tag', 'tag2')}
                            >
                            tag2
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('tag', 'tag3')}
                            >
                            tag3
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('tag', 'tag4')}
                            >
                            tag4
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('tag', 'tag5')}
                            >
                            tag5
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className='bg-white p-4 rounded-lg flex flex-col gap-2 w-fit'>
                    <div className='font-medium text-lg flex justify-between'>
                      Status
                      <div className='bg-[#ECECEC] px-2 py-1 rounded-md font-normal text-sm'>Draft</div>
                    </div>
                    <div className='flex flex-col gap-1'>
                      <div className='font-medium'>Product status</div>
                      <div className='w-52 relative font-serif' ref={statusRef}>
                        <div 
                          className='w-full bg-[#ECECEC] flex justify-between items-center rounded-md relative'
                        >
                          <input 
                            type="text" 
                            name='status'
                            placeholder='Draft'
                            value={productInfo.status}
                            autoComplete='off'
                            onFocus={() => toggleDropdown('status')}
                            onChange={handleInputChange}
                            className='rounded-md h-full w-full py-2 px-3 bg-transparent outline-none'
                          />
                          <FaAngleDown 
                            className='cursor-pointer absolute right-3'
                            onClick={() => toggleDropdown('status')}
                          />
                        </div>
                        <ul 
                          className={`list-none absolute top-10 w-full bg-[#ECECEC] p-2 z-50 rounded-md transition-all duration-700 ease-in-out transform overflow-hidden
                            ${statusDropdown 
                              ? 'translate-y-0 opacity-1' 
                              : '-translate-y-2 opacity-0 pointer-events-none'
                            }`
                            }
                        >
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('status', 'status')}
                            >
                            status
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('status', 'status2')}
                            >
                            status2
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('status', 'status3')}
                            >
                            status3
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('status', 'status4')}
                            >
                            status4
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('status', 'status5')}
                            >
                            status5
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Media */}
              <div className='xl:w-full p-4 bg-white flex flex-col gap-4 rounded-md w-fit'>
                <div className='pt-2 font-semibold text-lg'>Media</div>
                <div className='flex xl:flex-row flex-col xl:gap-0 gap-5 justify-between'>
                  <div className='flex flex-col gap-2 relative'>
                    <div className='font-serif'>Photo</div>
                    {imageFileUrl1 ? (
                      <img
                        src={imageFileUrl1}
                        id='photo'
                        alt="Selected"
                        className="w-80 h-52 bg-[#ECECEC] rounded-xl cursor-pointer"
                        onClick={() => filePickerRef1.current.click()}
                      />
                    ) : (
                      <div 
                        className="w-80 h-52 bg-red-100 text-red-600 text-3xl rounded-xl flex items-center justify-center"
                        onClick={() => filePickerRef1.current.click()}
                        >
                        <FaCamera className="cursor-pointer" />
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageChange(e, 1)}
                      ref={filePickerRef1}
                      className="hidden"
                      required
                    />

                    {imageFileUploading1 && (
                      <div className='absolute transform top-1/2 left-1/2 text-white -translate-x-1/2 -translate-y-1/2 text-center'>
                        <p>Uploading: {imageFileUploadProgress1}%</p>
                      </div>
                    )}

                    {imageFileUploadError1 && 
                    <div className='absolute transform top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center'>
                        <p className="text-red-500">{imageFileUploadError1}</p>
                    </div>
                    }
                  </div>
                  <div className='flex flex-col gap-2 relative'>
                    <div className='font-serif'>Photo</div>
                    {imageFileUrl2 ? (
                      <img
                        src={imageFileUrl2}
                        alt="Selected"
                        className="w-80 h-52 bg-[#ECECEC] rounded-xl cursor-pointer"
                        onClick={() => filePickerRef2.current.click()}
                      />
                    ) : (
                      <div
                        className="w-80 h-52 bg-red-100 text-red-600 text-3xl rounded-xl flex items-center justify-center"
                        onClick={() => filePickerRef2.current.click()}
                      >
                        <FaCamera className="cursor-pointer" />
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageChange(e, 2)}
                      ref={filePickerRef2}
                      className="hidden"
                      required
                    />

                    {imageFileUploading2 && (
                      <div className='absolute transform top-1/2 left-1/2 text-white -translate-x-1/2 -translate-y-1/2'>
                        <p>Uploading: {imageFileUploadProgress2}%</p>
                      </div>
                    )}

                    {imageFileUploadError2 && 
                    <div className='absolute transform top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center'>
                        <p className="text-red-500">{imageFileUploadError2}</p>
                    </div>
                    }
                  </div>
                  <div className='flex flex-col gap-2 relative'>
                    <div className='font-serif'>Photo</div>
                    {imageFileUrl3 ? (
                      <img
                        src={imageFileUrl3}
                        alt="Selected"
                        className="w-80 h-52 bg-[#ECECEC] rounded-xl cursor-pointer"
                        onClick={() => filePickerRef3.current.click()}
                      />
                    ) : (
                      <div
                        className="w-80 h-52 bg-red-100 text-red-600 text-3xl rounded-xl flex items-center justify-center"
                        onClick={() => filePickerRef3.current.click()}
                      >
                        <FaCamera className="cursor-pointer" />
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageChange(e, 3)}
                      ref={filePickerRef3}
                      className="hidden"
                      required
                    />

                    {imageFileUploading3 && (
                      <div className='absolute transform top-1/2 left-1/2 text-white -translate-x-1/2 -translate-y-1/2'>
                        <p>Uploading: {imageFileUploadProgress3}%</p>
                      </div>
                    )}

                    {imageFileUploadError3 && 
                    <div className='absolute transform top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center'>
                        <p className="font-serif">{imageFileUploadError3}</p>
                    </div>
                    }
                  </div>
                </div>
              </div>

              {/* Pricing & Inventory */}
              <div className='flex xl:flex-row flex-col gap-10 xl:w-full w-fit'>
                <div className='flex flex-col gap-2 bg-white px-4 py-8 rounded-lg flex-1'>
                  <div className='font-medium text-lg'>Pricing</div>
                  <div className='flex flex-col gap-1'>
                    <div className='font-medium'>Base price</div>
                    {/* <div className='bg-[#ECECEC] p-3 rounded-lg font-serif'>$ fixed price</div> */}
                    <input 
                      type="number" 
                      name='basePrice'
                      placeholder='$ Fixed price'
                      value={productInfo.basePrice}
                      autoComplete='off'
                      onChange={handleInputChange}
                      className='bg-[#ECECEC] pl-3 p-1 rounded-lg font-serif outline-none'
                    />
                  </div>
                  <div className='flex flex-col gap-1'>
                    <div className='font-medium'>Discount</div>
                    <div className='w-52 relative font-serif' ref={discountRef}>
                        <div 
                          className='w-full bg-[#ECECEC] flex justify-between items-center rounded-md relative'
                        >
                          <input 
                            type="text" 
                            name='discountType'
                            placeholder='Enter a discount'
                            value={productInfo.discount}
                            onFocus={() => toggleDropdown('discount')}
                            autoComplete='off'
                            onChange={handleInputChange}
                            className='rounded-md h-full w-full py-2 px-3 bg-transparent outline-none'
                          />
                          <FaAngleDown 
                            className='cursor-pointer absolute right-3'
                            onClick={() => toggleDropdown('discount')}
                          />
                        </div>
                        <ul 
                          className={`list-none absolute top-10 w-full bg-[#ECECEC] p-2 z-50 rounded-md transition-all duration-700 ease-in-out transform overflow-hidden
                            ${discountDropdown 
                              ? 'translate-y-0 opacity-1' 
                              : '-translate-y-2 opacity-0 pointer-events-none'
                            }`
                            }
                        >
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('discount', '10')}
                            >
                            10
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('discount', '20')}
                            >
                            20
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('discount', '40')}
                            >
                            40
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('discount', '80')}
                            >
                            80
                          </li>
                          <li 
                            className='p-2 cursor-pointer hover:bg-white rounded-md transition-all duration-300 ease-in-out'
                            onClick={() => selectOption('discount', '100')}
                            >
                            100
                          </li>
                        </ul>
                      </div>
                  </div>
                  <div className='flex flex-col gap-1'>
                    <div className='font-medium'>Discount percentage [%]</div>
                    <input 
                      type="text" 
                      name='discountPercentage'
                      value={productInfo.discountPercentage}
                      autoComplete='off'
                      placeholder='Type discount percentage'
                      onChange={handleInputChange}
                      className='bg-[#ECECEC] p-2 rounded-lg font-serif outline-none'
                    />
                  </div>
                </div>
                <div className='bg-white p-4 rounded-lg flex flex-col gap-2 w-fit h-fit'>
                  <div className='font-medium text-lg'>Inventory</div>
                  <div className='flex flex-col gap-1'>
                    <div className='font-medium'>Quantity</div>
                    <input 
                      type="number" 
                      name="quantity" 
                      placeholder='Quantity'
                      value={productInfo.quantity}
                      autoComplete='off'
                      onChange={handleInputChange}
                      className='bg-[#ECECEC] p-2 flex justify-between items-center rounded-md font-serif outline-none'
                    />
                  </div>
                  <div className='flex flex-col gap-1'>
                    <div className='font-medium'>Size</div>
                    <input 
                      type="text" 
                      name="size" 
                      placeholder='Size'
                      value={productInfo.size}
                      autoComplete='off'
                      onChange={handleInputChange}
                      className='bg-[#ECECEC] p-2 flex justify-between items-center rounded-md font-serif outline-none'
                    />
                  </div>
                  <div className='flex flex-col gap-1'>
                    <div className='font-medium'>Color</div>
                    <input 
                      type="text" 
                      name="color" 
                      placeholder='Color'
                      value={productInfo.color}
                      autoComplete='off'
                      onChange={handleInputChange}
                      className='bg-[#ECECEC] p-2 flex justify-between items-center rounded-md font-serif outline-none'
                    />
                  </div>
                </div>
              </div>

              {/* Modal Type */}
              <div className='bg-white w-fit rounded-md p-4 flex flex-col gap-2'>
                <div className='font-medium text-lg'>Tags</div>
                <div className='flex flex-col gap-1'>
                  <div className='font-medium'>Modal Types</div>
                  <div className='flex items-center gap-3 flex-wrap'>
                    {tags.map((tag, index) => (
                      <div
                        key={index}
                        className='flex items-center gap-1 rounded-md bg-red-200 text-red-600 font-serif px-2 py-1'
                      >
                        <div>{tag}</div>
                        <FaTimes
                          className='cursor-pointer'
                          onClick={() => handleDeleteTag(index)} // Delete tag on click
                        />
                      </div>
                    ))}

                    {/* Input field to add new tags */}
                    {addModal && (
                      <input
                        type="text"
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)} // Update input state
                        onKeyDown={(e) => e.key === 'Enter' && handleAddTag()} // Add tag on Enter
                        className='border-2 border-black outline-none w-28 px-2 rounded-md font-serif'
                        placeholder="Add Tag"
                      />
                    )}

                    {/* Button to toggle add tag input */}
                    <div
                      className='flex items-center rounded-md bg-red-200 text-red-600 font-serif px-2 py-2'
                      onClick={() => setAddModal(!addModal)} // Toggle input visibility
                    >
                      <FaPlus className='cursor-pointer' />
                    </div>
                  </div>
                </div>
              </div>

              {/* What's In The Box */}
              <div className='w-96 bg-white rounded-md p-4 flex flex-col gap-2'>
                <div className='font-medium text-lg'>What's in the box</div>
                <textarea 
                  name="feature" 
                  cols="30" 
                  rows="7"
                  placeholder='Product feature'
                  value={productInfo.feature}
                  autoComplete='off'
                  onChange={handleInputChange}
                  className='bg-[#ECECEC] p-4 rounded-md font-serif outline-none'
                ></textarea>
              </div>

              {/* Product completion */}
              <div className='p-3 rounded-md flex justify-between items-center fixed bottom-5 z-50 xl:left-60 xl:right-4 bg-white sidebar-shadow'>
                <div className='font-serif text-lg'>Product completion</div>
                <div 
                  className={`px-2 py-1 rounded-md 
                    ${completionPercentage <= 33 ? 'bg-red-100 text-red-600' : 
                      completionPercentage <= 66 ? 'bg-yellow-100 text-yellow-600' : 
                      'bg-green-100 text-green-600'}
                  `}
                >
                  {completionPercentage.toFixed(0)}%
                </div>
              </div>
            </form>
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
                    className="fixed left-0 right-0 top-0 bottom-0 z-[100] bg-black/25 flex items-center justify-center"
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
  )
}

export default AddProduct