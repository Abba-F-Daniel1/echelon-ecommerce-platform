import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Seller from './common/seller/Seller';
import DatePicker from 'react-datepicker'; // Importing date picker
import 'react-datepicker/dist/react-datepicker.css'; // Importing date picker CSS
import { motion, AnimatePresence } from 'framer-motion';
import { FaAngleDown, FaAngleLeft, FaAngleRight, FaEye, FaPen, FaTimes, FaTrash } from 'react-icons/fa';
import { BsGrid3X2GapFill } from 'react-icons/bs'
import { FiCornerDownRight, FiExternalLink } from 'react-icons/fi';
import { useSelector } from 'react-redux';

const DashboardProduct = () => {
  const { currentUser } = useSelector((state) => state.user);
  const [allProduct, setAllProduct] = useState([]);
  const [showMore, setShowMore] = useState(true);
  const [productIdToDelete, setProductIdToDelete] = useState('')
  const [selectedDate, setSelectedDate] = useState(null); // For date picker
  const [tab, setTab] = useState(''); // Add this line to fix the error
  const [viewProductModal, setViewProductModal] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null); // Track selected product for viewing
  const location = useLocation();

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get('tab');
    if (tabFromUrl) {
      setTab(tabFromUrl);
    }
  }, [location.search]);

  useEffect(() => {
    const fetchProducts = async () => {
        try {
            const res = await fetch(`/api/product/getproducts?userId=${currentUser._id}`);
            const data = await res.json();

            if (res.ok) {
                setAllProduct(data.products);

                if (data.products.length < 9) {
                    setShowMore(false);
                }
            }

        } catch (error) {
            console.log(error.message);
        }
    };
    if (currentUser.isAdmin) {
        fetchProducts();
    }

// eslint-disable-next-line react-hooks/exhaustive-deps
}, [currentUser._id]);

const handleShowMore = async () => {
    const startIndex = allProduct.length;

    try {
        const res = await fetch(`/api/product/getproducts?userId=${currentUser._id}&startIndex=${startIndex}`);
        const data = await res.json();

        if (res.ok) {
            setAllProduct((prev) => [...prev, ...data.products]);

            if (data.products.length < 9) {
                setShowMore(false);
            }
        }
        
    } catch (error) {
        console.log(error.message);
    }
}

const handleDeleteProduct = async () => {
    setShowModal(false);

    try {
        const res = await fetch(`/api/product/deleteproduct/${productIdToDelete}/${currentUser._id}`, {
            method: 'DELETE',
        })

        const data = await res.json();
        if (!res.ok) {
            console.log(data.message);
        } else {
            setAllProduct((prev) => 
            prev.filter((product) => product._id !== productIdToDelete)
            );
        }

    } catch (error) {
        console.log(error);
    }
  } 

  const handleView = (product) => {
    setSelectedProduct(product); // Set the selected product to display
    setViewProductModal(true); // Open the modal
  };

  // const handleDelete = (index) => {
  //   const newProducts = products.filter((_, i) => i !== index);
  //   setProducts(newProducts);
  // };

  // const handleEdit = (index, updatedProduct) => {
  //   const newProducts = [...products];
  //   newProducts[index] = { ...newProducts[index], ...updatedProduct };
  //   setProducts(newProducts);
  // };

  return (
    <div className="pl-56 flex-1 flex flex-col gap-10 min-h-screen">
        <Seller />
      {/* Main Content */}
      <div className="flex flex-col">

        <div className='flex justify-between items-end'>

          {/* Product Title and Breadcrumb */}
          <div className="flex flex-col">
            <h2 className="font-semibold text-2xl">Product</h2>
            <div className="flex items-center gap-3 font-serif">
              <Link 
                to='/Dashboard?tab=collection' 
                className={`hover:underline 
                  ${tab === 'collection' 
                  && 'text-[#6E3640] border-r-4 border-[#6E3640]'
                  }`}
              >Dashboard</Link>
              <FaAngleRight/>
              <Link 
                to="/OrderDetails"
              >
                  <span className="hover:underline text-[#800000]">
                    Product List
                  </span>
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-5">
            {/* Export Button */}
            <button className="flex items-center bg-[#D8BDBC] text-[#5C2F2F] px-4 py-2 rounded-md">
              <img src="./images/assets/export.png" alt="Export" className="w-5 h-5 mr-2" />
              Export
            </button>

            {/* Add Product Button */}
            <Link className="flex items-center bg-[#5C2F2F] text-white px-4 py-2 rounded-md" to={'/Dashboard?tab=addproduct'}>
              <img src="./images/assets/addb.png" alt="Add Product" className="w-5 h-5 mr-2" />
              Add Product
            </Link>
          </div>
        </div>

        <div className="flex justify-end space-x-4 my-3">

          {/* Select Dates Button */}
          <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            placeholderText="Select Dates"
            className="border border-gray-300 text-[#3B4556] px-4 py-2 rounded-md outline-none"
          />

          {/* Filters Button */}
          <button className="flex items-center gap-2 border border-gray-300 text-[#3B4556] px-3 rounded-md">
            <img src="./images/assets/filter.png" alt="Filters" className="w-5 h-4" />
            Filters
          </button> 
        </div>

        {/* Product Table */}
        <div className="overflow-x-auto flex-1 mb-4">
        {currentUser.isAdmin && allProduct.length > 0 ?
            (<>
            <motion.table
             initial={{
                opacity: 0,
                translateY: 200,
              }}
              animate={{
                opacity: 1,
                translateY: 0
              }}
              exit={{
                opacity: 0,
                translateY: 200
              }}
              className='table-auto w-full text-center text-black'
            >
                <thead className=''>
                    <tr className='text-gray-700 tracking-wider'>
                        <th className='p-3 flex items-center justify-between'>
                          <div className='flex items-center gap-2'>
                            <input type="checkbox" name="" id="" />
                            <div>Product</div>
                          </div>
                          <FaAngleDown/>
                        </th>
                        <th className='p-3'>ID</th>
                        <th className='p-3'>Category</th>
                        <th className='p-3'>Stock</th>
                        <th className='p-3'>Price</th>
                        <th className='p-3'>Status</th>
                        <th className='p-3'>
                          Added
                        </th>
                        <th className='p-3'>Actions</th>
                    </tr>
                </thead>
                {allProduct.map((product, i) => (
                    <tbody key={i}>
                        <tr className='border-b bg-white'>
                            <td 
                              data-label="Product image"
                              className='p-3'
                            >
                              <div className='flex items-center gap-3'>
                                <input 
                                  type="checkbox" 
                                  name="" 
                                  id="" 
                                />
                                <div className='flex gap-2'>
                                    <img 
                                      src={product.images[0]} 
                                      alt={product.name} 
                                      className='w-14 h-14 rounded-md'
                                    />
                                    <div>{product.name}</div>
                                </div>
                              </div>
                            </td>
                            <td data-label="Product Id">
                                <div>{product._id}</div>
                            </td>
                            <td data-label="Category">{product.category}</td>
                            <td>{product.stockQuantity}</td>
                            <td>{product.price}</td>
                            <td>
                              <div className={`px-2 py-1 ${product.status === 'Low stock' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>
                                {product.status}
                              </div>
                            </td>
                            <td 
                              data-label="Date updated"
                              className='p-3'
                            >{new Date(product.updatedAt).toLocaleDateString()}</td>
                            <td className='p-3'>
                              <div className='flex items-center gap-3'>
                                <FaEye 
                                  className='cursor-pointer'
                                  onClick={() => handleView(product)}
                                />
                                <FaPen className='cursor-pointer'/>
                                <FaTrash 
                                  onClick={() => {
                                    setShowModal(!showModal)
                                    setProductIdToDelete(product._id)
                                  }}
                                  className='cursor-pointer'
                                />
                              </div>
                            </td>
                        </tr>
                    </tbody>
                ))}
            </motion.table>
            {
                showMore && (
                    <p onClick={handleShowMore} className='see-more'>see more</p>
                )
            }
            </>
            ) : (<p>You have no product yet</p>)
            }
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-4">
          <p>Showing 1-10 from</p>
          <div className="flex space-x-1">
            <button className="p-2 bg-gray-200 rounded" aria-label="Previous Page">
              <FaAngleLeft />
            </button>
            <button className="px-2.5 bg-[#5C2F2F] text-white rounded" aria-label="Page 1">1</button>
            <button className="px-2.5 bg-[#e0caca] rounded" aria-label="Page 2">2</button>
            <button className="px-2.5 bg-[#e0caca] rounded" aria-label="Page 3">3</button>
            <button className="px-2.5 bg-[#e0caca] rounded" aria-label="Page 4">4</button>
            <button className="px-2.5 bg-[#e0caca] rounded" aria-label="Page 5">5</button>
            <button className="px-2.5 bg-[#e0caca] rounded" aria-label="Page 5">...</button>
            <button className="p-2 bg-gray-200 rounded" aria-label="Next page">
              <FaAngleRight/>
            </button>
            {/* Add more pagination buttons as needed */}
          </div>
        </div>
      </div>

      {/* View Product */}
      <AnimatePresence>
      {viewProductModal && (
          <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
          >
            {selectedProduct && (
            <motion.div className="bg-[#ECECEC] rounded-lg relative flex flex-col justify-center items-center gap-1 w-96 max-w-[90%]">
              <div className='w-full flex flex-col'>
                <div className='bg-[#5C2F2F] flex justify-between items-center p-2 w-full rounded-t-lg text-white'>
                  <div className='flex items-center gap-2'>
                    <BsGrid3X2GapFill 
                      className='cursor-grabbing transform rotate-90 text-xl'
                    />
                    <div className='text-lg font-medium'>Product {selectedProduct.Id}</div>
                  </div>
                  <div className='flex items-center gap-3'>
                    <Link 
                      to={{
                        pathname: "/Dashboard",  // base path without query
                        search: `?tab=productdetail`,  // query parameters
                        state: { selectedProduct } // Pass product as a state
                      }}
                    >
                      <FiExternalLink 
                        className='cursor-pointer text-xl'
                      />
                    </Link>
                    <FaTimes 
                      className='cursor-pointer text-lg'
                      onClick={() => setViewProductModal(!viewProductModal)}
                    />
                  </div>
                </div>
                <div className='flex flex-col gap-3 p-3'>
                  <div className='flex justify-between'>
                    <div className='flex gap-2'>
                      <img 
                        src={selectedProduct.images[0]}
                        alt={selectedProduct.name} 
                        className='w-16 h-16 rounded-md'
                      />
                      <div className='flex flex-col font-serif'>
                        <div className='text-sm'>{selectedProduct.name}</div>
                        <div className='text-sm'>{selectedProduct.model}</div>
                        <div className='flex items-center gap-1 text-sm text-gray-500'><FiCornerDownRight/> {selectedProduct.category}</div>
                      </div>
                    </div>
                    <Link  
                     to="/Dashboard?tab=addproduct"
                      className='border border-[#5C2F2F] text-[#5C2F2F] p-1 cursor-pointer flex items-center gap-1 h-fit rounded-md text-sm'>
                      <FaPen/> Edit
                    </Link>
                  </div>
                  <div className='flex gap-1 items-center'>
                    <div className='font-semibold'>Qty: {selectedProduct.quantity}</div>
                    <div className={`
                        ${selectedProduct.status === 'Low stock' 
                        ? 'bg-red-50 text-red-500' 
                        : 'bg-green-50 text-green-500'}  px-2 py-1 text-sm`
                          }
                    >{selectedProduct.status}</div>
                  </div>
                  <div className='font-semibold'>
                    ${selectedProduct.price}
                  </div>
                </div>
              </div>
            </motion.div>
            )}
          </motion.div>
      )}

        {showModal &&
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
              className="relative bg-[#ECECEC] p-5 pt-8 rounded-xl .transition-all { transition: all 0.3s ease-in-out; } w-64 max-w-[90%] flex justify-center items-center flex-col gap-4">
              <FaTimes 
                className="bg-gray-500 p-2 rounded-full text-4xl cursor-pointer text-white absolute -left-2 -top-2"
                onClick={() => setShowModal(false)}
              />
              <p className='font-serif text-lg text-center'>Are you sure you want to delete this product?</p>
              <motion.div className="flex items-center gap-5">
                <button 
                  type="button" 
                  onClick={() => handleDeleteProduct()}
                  className='bg-[#6E3640] py-2 px-4 text-white cursor-pointer rounded-md'
                >Delete</button>
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className='bg-[#6E3640] py-2 px-4 text-white cursor-pointer rounded-md'
                >Cancel</button>
              </motion.div>
            </motion.div>
          </motion.div>
          }
      </AnimatePresence>
    </div>
  );
};

export default DashboardProduct;