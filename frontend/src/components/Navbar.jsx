import React, { useState, useEffect, useRef, useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { MdArrowRight, MdOutlineShoppingCart } from "react-icons/md";
import { FaBars, FaCompass, FaChild } from "react-icons/fa";
import { AiOutlineDown, AiOutlineHeart } from "react-icons/ai";
import { GiClothes, GiDress } from "react-icons/gi";
import { RiFireFill } from "react-icons/ri";
import { WishlistContext } from "../context/WishlistContext";
import Logo from "./Logo";
import Searchbar from "./Searchbar";
import { useSelector, useDispatch } from 'react-redux'
import { signOutSuccess } from '../redux/user/userSlice'

const Navbar = () => {
  const { currentUser } = useSelector(state => state.user);
  const profileRef = useRef();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [men, setMen] = useState(false);
  const [women, setWomen] = useState(false);
  const [kids, setKids] = useState(false);
  const [clothing, setClothing] = useState(false);
  const [shoes, setShoes] = useState(false);
  const [menShoes, setMenShoes] = useState(false);
  const [menClothing, setMenClothing] = useState(false);
  const [menAccessories, setMenAccessories] = useState(false);
  const [accessories, setAccessories] = useState(false);
  const [girls, setGirls] = useState(false);
  const [boys, setBoys] = useState(false);
  const sidebarRef = useRef(null);
  const menRef = useRef(null);
  const womenRef = useRef(null);
  const kidsRef = useRef(null);
  const dispatch = useDispatch();
  const { wishlistCount } = useContext(WishlistContext);
  const [profile, setProfile] = useState(false)

  // Function to toggle the hamburger menu on mobile
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleProfile = () => {
    setProfile(!profile);
  }

  const toggleDropdown = (type) => {
    if (type === 'men' ) {
      setMen(!men);
      setWomen(false);
      setKids(false);
      setBoys(false);
      setGirls(false);
      setClothing(false);
      setAccessories(false);
      setShoes(false);
      setMenAccessories(false);
      setMenClothing(false);
      setMenShoes(false);

    } else if (type === 'women') {
      setWomen(!women);
      setMen(false);
      setKids(false);
      setBoys(false);
      setGirls(false);
      setClothing(false);
      setAccessories(false);
      setShoes(false);
      setMenAccessories(false);
      setMenClothing(false);
      setMenShoes(false);

    } else if (type === 'kids') {
      setKids(!kids);
      setMen(false);
      setWomen(false);
      setBoys(false);
      setGirls(false);
      setClothing(false);
      setAccessories(false);
      setShoes(false);
      setMenAccessories(false);
      setMenClothing(false);
      setMenShoes(false);
    }
  }

  const toggleWomenDropdown = (type) => {
    if (type === 'clothing') {
      setClothing(!clothing);
      setAccessories(false);
      setShoes(false);

    } else if (type === 'shoes') {
      setShoes(!shoes);
      setClothing(false);
      setAccessories(false);

    } else if (type === 'accessories') {
      setAccessories(!accessories);
      setClothing(false);
      setShoes(false);
    }
  }

  const toggleMenDropdown = (type) => {
    if (type === 'clothing') {
      setMenClothing(!menClothing);
      setMenAccessories(false);
      setMenShoes(false);

    } else if (type === 'shoes') {
      setMenShoes(!menShoes);
      setMenClothing(false);
      setMenAccessories(false);

    } else if (type === 'accessories') {
      setMenAccessories(!menAccessories);
      setMenClothing(false);
      setMenShoes(false);
    }
  }

  const toggleKidsDropDown = (type) => {
    if (type === 'girls') {
      setGirls(!girls);
      setBoys(false);

    } else if (type === 'boys') {
      setBoys(!boys);
      setGirls(false);
    }
  }

  useEffect(() => {
    const closeSidebar = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsOpen(false);
      }

      if (menRef.current && !menRef.current.contains(event.target)) {
        setMen(false);
        setMenAccessories(false);
        setMenClothing(false);
        setMenShoes(false);
      }

      if (womenRef.current && !womenRef.current.contains(event.target)) {
        setWomen(false);
        setClothing(false);
        setAccessories(false);
        setShoes(false);
      }

      if (kidsRef.current && !kidsRef.current.contains(event.target)) {
        setKids(false);
        setGirls(false);
        setBoys(false);
      }

      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfile(false);
      }
    };

    document.addEventListener("mousedown", closeSidebar);

    return () => {
      document.removeEventListener("mousedown", closeSidebar);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // For the scroll effect for the headline section

  const handleSignOut = async () => {
    try {
      const res = await fetch('/api/user/signout', {
        method: 'POST',
      });

      const  data = await res.json();

      if (!res.ok) {
        console.log(data.message);
      } else {
        dispatch(signOutSuccess())
      }
    } catch (error) {
      console.log(error.message);
    }
}

  return (
    <nav className="w-full absolute z-50 flex flex-col" ref={sidebarRef}>
      {/* Headline section */}
      <div className="bg-[#6E3640] text-white px-4 sm:px-6 lg:px-20 justify-between items-center h-[50px] flex">
        <div className="flex items-center sm:gap-2 md:gap-3 gap-2 text-[12px] sm:text-md lg:text-[15px] text-nowrap">
          Luxury fashion marketplace{" "}
          <Link className="font-semibold underline text-[12px] sm:text-md lg:text-[15px]">
            SHOP NOW
          </Link>
        </div>
        <div className="flex items-center sm:gap-5 md:gap-10">
          <div className="cursor-pointer text-[12px] sm:text-md lg:text-[15px]">
            Need help?
          </div>
          <div className="hidden sm:flex items-center gap-1 cursor-pointer">
            <img
              src={`${process.env.PUBLIC_URL}/images/flags/usa_flag.png`}
              alt=""
              className="h-[20px] w-[20px] rounded-full"
            />
            <div>USD</div>
            <AiOutlineDown size={12} />
          </div>
          <div className="hidden sm:flex items-center gap-1 cursor-pointer">
            English <AiOutlineDown size={12} />
          </div>
        </div>
      </div>

      {/* NavBar */}
      <div
        className={`bg-[#ECECEC] w-full mx-auto px-4 sm:px-6 lg:px-20 py-4 z-50  ${
          isScrolled ? "fixed top-0" : ""
        }`}
      >
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" onClick={() => setIsOpen(false)}>
              <Logo />
            </Link>
          </div>
          <div className="hidden xl:block">
            <div className="ml-10 flex items-baseline space-x-10 text-lg font-serif">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `${
                    isActive ? "text-[#6E3640]" : "text-gray-800"
                  } transition-colors duration-300 hover:text-[#6E3640]`
                }
              >
                New
              </NavLink>
              <div className="flex items-center gap-1 relative" ref={menRef}>
                <NavLink
                  to="/men"
                  className={({ isActive }) =>
                    `${
                      isActive ? "text-[#6E3640]" : "text-gray-800"
                    } transition-colors duration-300 hover:text-[#6E3640]`
                  }
                >
                  Men
                </NavLink>
                <AiOutlineDown 
                      className="w-[12px] cursor-pointer" 
                      onClick={() => toggleDropdown('men')}
                />
                  <div 
                    className={`flex flex-col gap-1 absolute top-[2rem] bg-[#ECECEC] px-2 py-2 w-fit text-nowrap rounded-md shadow-lg transition-all duration-700 ease-in-out transform 
                    ${men ? 'translate-y-0 opacity-1' : '-translate-y-2 opacity-0 pointer-events-none'}`}
                  >
                    <Link 
                      to='/men' 
                      onClick={() => setMen(false)}
                      className="font-serif hover:text-[#6E3640]"
                    >
                        All 
                    </Link>
                    <Link 
                      onClick={() => toggleMenDropdown('clothing')}
                      className="flex justify-between items-center relative"
                    >
                        Clothing <MdArrowRight/>
                        <div className={`bg-[#ECECEC] flex flex-col gap-1 text-black rounded-md p-2 absolute left-48 top-0 transition-all duration-700 ease-in-out transform ${menClothing ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                          <Link className="hover:text-[#6E3640]">Tops & Shirts</Link>
                          <Link>Pants & Trousers</Link>
                          <Link>Shorts</Link>
                          <Link>Sweats & Hoodies</Link>
                          <Link>Coats & Jackets</Link>
                          <Link>Jeans</Link>
                        </div>
                    </Link>
                    <Link 
                      onClick={() => toggleMenDropdown('shoes')}
                      className="flex justify-between items-center relative"
                    >
                        Shoes <MdArrowRight/>
                        <div className={`bg-[#ECECEC] text-black flex flex-col gap-1 rounded-md p-3 absolute left-48 top-0 transition-all duration-700 ease-in-out transform ${menShoes ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                          <Link>Sneakers</Link>
                          <Link>Slippers & Slides</Link>
                          <Link>Sandals</Link>
                          <Link>Formal shoes</Link>
                        </div>
                    </Link>
                    <Link 
                      to='/men' 
                      onClick={() => setMen(false)}
                    >
                        Perfumes & Colognes 
                    </Link>
                    <Link 
                      onClick={() => toggleMenDropdown('accessories')}
                      className="flex justify-between items-center relative"
                    >
                        Accessories <MdArrowRight/>
                        <div className={`bg-[#ECECEC] flex flex-col gap-1 text-black rounded-md p-3 absolute left-48 top-0 transition-all duration-700 ease-in-out transform ${menAccessories ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                          <Link>Sunglasses</Link>
                          <Link>Watches & Bracelets</Link>
                          <Link>Hats, Beanies, & Caps</Link>
                          <Link>Belts</Link>
                          <Link>Tes & Pocket Squares</Link>
                        </div>
                    </Link>
                  </div>
              </div>
              <div className="flex items-center gap-1 relative" ref={womenRef}>
                <NavLink
                  to="/women"
                  className={({ isActive }) =>
                    `${
                      isActive ? "text-[#6E3640]" : "text-gray-800"
                    } transition-colors duration-300 hover:text-[#6E3640]`
                  }
                >
                  Women
                </NavLink>
                <AiOutlineDown 
                      className="w-[12px] cursor-pointer" 
                      onClick={() => toggleDropdown('women')}
                />
                  <div 
                    className={`flex flex-col gap-1 absolute top-[2rem] bg-[#ECECEC] px-2 py-2 w-fit text-nowrap rounded-md shadow-lg transition-all duration-700 ease-in-out transform 
                    ${women ? 'translate-y-0 opacity-1' : '-translate-y-2 opacity-0 pointer-events-none'}`}
                  >
                    <Link 
                      to='/women' 
                      onClick={() => setWomen(false)}
                    >
                        All 
                    </Link>
                    <Link 
                      onClick={() => toggleWomenDropdown('clothing')}
                      className="flex justify-between items-center relative"
                    >
                        Clothing <MdArrowRight/>
                        <div className={`bg-[#ECECEC] flex flex-col gap-1 text-black rounded-md p-2 absolute left-48 top-0 transition-all duration-700 ease-in-out transform ${clothing ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                          <Link>Tops & Shirts</Link>
                          <Link>Pants & Trousers</Link>
                          <Link>Shorts & Skirts</Link>
                          <Link>Dresses</Link>
                          <Link>Coats & Jackets</Link>
                        </div>
                    </Link>
                    <Link 
                      onClick={() => toggleWomenDropdown('shoes')}
                      className="flex justify-between items-center relative"
                    >
                        Shoes <MdArrowRight/>
                        <div className={`bg-[#ECECEC] text-black flex flex-col gap-1 rounded-md p-3 absolute left-48 top-0 transition-all duration-700 ease-in-out transform ${shoes ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                          <Link>Heels</Link>
                          <Link>Sneakers</Link>
                          <Link>Slippers & Slides</Link>
                          <Link>Sandals</Link>
                        </div>
                    </Link>
                    <Link 
                      to='/women' 
                      onClick={() => setWomen(false)}
                    >
                        Perfumes & Colognes 
                    </Link>
                    <Link 
                      onClick={() => toggleWomenDropdown('accessories')}
                      className="flex justify-between items-center relative"
                    >
                        Accessories <MdArrowRight/>
                        <div className={`bg-[#ECECEC] flex flex-col gap-1 text-black rounded-md p-3 absolute left-48 top-0 transition-all duration-700 ease-in-out transform ${accessories ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                          <Link>Sunglasses</Link>
                          <Link>Watches & Jewelries</Link>
                          <Link>Home Textile</Link>
                          <Link>Belts</Link>
                          <Link>Scarves</Link>
                        </div>
                    </Link>
                  </div>
              </div>
              <div className="flex items-center gap-1 relative" ref={kidsRef}>
                <NavLink
                  to="/kids"
                  className={({ isActive }) =>
                    `${
                      isActive ? "text-[#6E3640]" : "text-gray-800"
                    } transition-colors duration-300 hover:text-[#6E3640]`
                  }
                >
                  Kids
                </NavLink>
                <AiOutlineDown 
                      className="w-[12px] cursor-pointer" 
                      onClick={() => toggleDropdown('kids')}
                />
                  <div 
                    className={`flex flex-col gap-1 absolute top-[2rem] bg-[#ECECEC] px-2 py-2 w-48 text-nowrap rounded-md shadow-lg transition-all duration-700 ease-in-out transform 
                    ${kids ? 'translate-y-0 opacity-1' : '-translate-y-2 opacity-0 pointer-events-none'}`}
                  >
                    <Link 
                      to='/kids' 
                      onClick={() => setKids(false)}
                    >
                        All 
                    </Link>
                    <Link 
                      to='/kids' 
                      onClick={() => setKids(false)}
                    >
                        Baby 
                    </Link>
                    <Link 
                      onClick={() => toggleKidsDropDown('girls')}
                      className="flex justify-between relative items-center"
                    >
                        Girls <MdArrowRight/>
                        <div className={`bg-[#ECECEC] flex flex-col gap-1 text-black rounded-md p-2 absolute left-[12.3rem] top-0 transition-all duration-700 ease-in-out transform ${girls ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                          <Link>All</Link>
                          <Link>Clothing</Link>
                          <Link>Shoes</Link>
                          <Link>Bags & Backpack</Link>
                          <Link>Perfumes & Colognes</Link>
                          <Link>Soft Accessories</Link>
                        </div>
                    </Link>
                    <Link 
                      onClick={() => toggleKidsDropDown('boys')}
                      className="flex justify-between items-center relative"
                    >
                        Boys <MdArrowRight/>
                        <div className={`bg-[#ECECEC] text-black flex flex-col gap-1 rounded-md p-3 absolute left-[12.3rem] top-0 transition-all duration-700 ease-in-out transform ${boys ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                          <Link>All</Link>
                          <Link>Clothing</Link>
                          <Link>Shoes</Link>
                          <Link>Bags & Backpack</Link>
                          <Link>Perfumes & Colognes</Link>
                          <Link>Soft Accessories</Link>
                        </div>
                    </Link>
                    <Link 
                      to='/kids' 
                      onClick={() => setWomen(false)}
                    >
                        Gifts
                    </Link>
                  </div>
              </div>
              <NavLink
                to="/brands"
                className={({ isActive }) =>
                  `${
                    isActive ? "text-[#6E3640]" : "text-gray-800"
                  } transition-colors duration-300 hover:text-[#6E3640]`
                }
              >
                Discover
              </NavLink>
            </div>
          </div>
          <div className="hidden xl:flex items-center space-x-8">
            {/* Search bar */}
            <div>
              <Searchbar />
            </div>
              {currentUser 
               ? <div className='relative' ref={profileRef}>
                    <div className='w-10 h-10 rounded-full cursor-pointer' style={{ backgroundImage: 'https://cdn-icons-png.flaticon.com/128/149/149071.png' }}>
                      <img 
                        src="https://cdn-icons-png.flaticon.com/128/149/149071.png"
                        alt="" 
                        className='w-10 cursor-pointer rounded-full' 
                        onClick={toggleProfile} 
                      />
                    </div>
                    <div className={`absolute bg-white text-black rounded p-3 font-serif left-1/2 transform -translate-x-1/2 top-12 flex flex-col gap-2 transition-all duration-300 ease-in-out ${profile ? 'opacity-1 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
                      <div className="">{currentUser.username}</div>
                      <p className="">{currentUser.email}</p>
                      <Link 
                        onClick={() => setProfile(false)}
                        to='/profile'
                      >Profile</Link>
                      {currentUser.isAdmin &&
                      <Link 
                        onClick={() => setProfile(false)}
                        to='/Dashboard?tab=collection'
                      >Dashboard</Link>
                      }
                      <button 
                        className='bg-[#6E3640] font-serif rounded-3xl py-1.5 px-5 cursor-pointer text-white'
                        onClick={() => handleSignOut()}
                      >Sign out</button>
                    </div>
                </div>
               : <Link to="/signup" className="text-white">
                  <button type="button" className='bg-[#6E3640] font-serif rounded-3xl py-1.5 px-5 cursor-pointer'>Sign up</button>
                </Link>
              }
            <Link to="/cart" className="text-gray-800 relative">
              <MdOutlineShoppingCart size={30} />
              <span className="absolute -top-2 -right-1 py-0.2 px-1.5 bg-[#6E3640] rounded-full text-white">
                0
              </span>
            </Link>
            <Link to="/wishlist" className="text-gray-800 relative">
              <AiOutlineHeart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#6E3640] text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">
                  {wishlistCount}
                </span>
              )}
            </Link>
          </div>
          <div className="xl:hidden">
            <button
              //   onClick={toggleMenu}
              className="text-gray-900 focus:outline-none"
              onClick={toggleMenu}
            >
              <FaBars />
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <aside
        id="sidebar"
        className={`fixed top-[2rem] bottom-0 left-0 ${
          isScrolled ? "pt-[4rem]" : "pt-[7rem]"
        } -z-10 w-64 h-[100vh] bg-[#ECECEC]  text-black lgx:hidden transition-all duration-700 ease-in-out transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav className="flex flex-col space-y-8 mt-4 p-4 justify-center items-center">
          <Link
            to="/signup"
            className="text-white"
            onClick={() => setIsOpen(false)}
          >
            <button
              type="button"
              className="bg-[#6E3640] font-serif rounded-3xl py-1.5 px-5 cursor-pointer"
            >
              Sign up
            </button>
          </Link>
          <Link
            to="/cart"
            className="relative"
            onClick={() => setIsOpen(false)}
          >
            Cart
            <span> (0)</span>
          </Link>
          <Link to="/wishlist" className="text-gray-800 relative">
            <AiOutlineHeart size={20} />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#6E3640] text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">
                {wishlistCount}
              </span>
            )}
          </Link>
          <div className="flex flex-col space-y-8 mt-4 p-4 border border-x-0 border-y-gray-400 w-[100%]">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${
                  isActive ? "text-[#6E3640]" : "text-black"
                } transition-colors duration-300 hover:text-[#6E3640] font-serif flex items-center gap-2`
              }
              onClick={() => setIsOpen(false)}
            >
              <RiFireFill className="text-gray-800" /> New
            </NavLink>
            <div className="flex items-center gap-1 relative">
                <NavLink
                  to="/men"
                  className={({ isActive }) =>
                    `${
                      isActive ? "text-[#6E3640]" : "text-black"
                    } transition-colors duration-300 hover:text-[#6E3640] font-serif flex items-center gap-2`
                  }
                  onClick={() => setIsOpen(false)}
                >
                  <GiClothes className="text-gray-800" /> Men
                </NavLink>
                <MdArrowRight 
                      className="w-[12px] cursor-pointer" 
                      // onClick={() => toggleDropdown('men')}
                />
                  {/* <div 
                    className={`flex flex-col z-50 gap-1 absolute top-[2rem] bg-[#ECECEC] px-2 py-2 w-fit text-nowrap rounded-md shadow-lg transition-all duration-700 ease-in-out transform 
                    ${men ? 'translate-y-0 opacity-1' : '-translate-y-2 opacity-0 pointer-events-none'}`}
                  >
                    <Link 
                      to='/men' 
                      onClick={() => setMen(false)}
                    >
                        All 
                    </Link>
                    <Link 
                      onClick={() => toggleMenDropdown('clothing')}
                      className="flex justify-between relative"
                    >
                        Clothing <MdArrowRight/>
                        <div className={`bg-[#ECECEC] flex flex-col z-50 gap-1 text-black shadow-lg rounded-md p-2 absolute left-[9.5rem] top-0 transition-all duration-700 ease-in-out transform ${menClothing ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                          <Link>Tops & Shirts</Link>
                          <Link>Pants & Trousers</Link>
                          <Link>Shorts</Link>
                          <Link>Sweats & Hoodies</Link>
                          <Link>Coats & Jackets</Link>
                          <Link>Jeans</Link>
                        </div>
                    </Link>
                    <Link 
                      onClick={() => toggleMenDropdown('shoes')}
                      className="flex justify-between items-center relative"
                    >
                        Shoes <MdArrowRight/>
                        <div className={`bg-[#ECECEC] text-black flex flex-col gap-1 rounded-md p-3 absolute left-48 top-0 transition-all duration-700 ease-in-out transform ${menShoes ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                          <Link>Sneakers</Link>
                          <Link>Slippers & Slides</Link>
                          <Link>Sandals</Link>
                          <Link>Formal shoes</Link>
                        </div>
                    </Link>
                    <Link 
                      to='/men' 
                      onClick={() => setMen(false)}
                    >
                        Perfumes & Colognes 
                    </Link>
                    <Link 
                      onClick={() => toggleMenDropdown('accessories')}
                      className="flex justify-between items-center relative"
                    >
                        Accessories <MdArrowRight/>
                        <div className={`bg-[#ECECEC] flex flex-col gap-1 text-black rounded-md p-3 absolute left-48 top-0 transition-all duration-700 ease-in-out transform ${menAccessories ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                          <Link>Sunglasses</Link>
                          <Link>Watches & Bracelets</Link>
                          <Link>Hats, Beanies, & Caps</Link>
                          <Link>Belts</Link>
                          <Link>Tes & Pocket Squares</Link>
                        </div>
                    </Link>
                  </div> */}
            </div>
            <div className="flex items-center gap-1 relative">
              <NavLink
                to="/women"
                className={({ isActive }) =>
                  `${
                    isActive ? "text-[#6E3640]" : "text-black"
                  } transition-colors duration-300 hover:text-[#6E3640] font-serif flex items-center gap-2`
                }
                onClick={() => setIsOpen(false)}
              >
                <GiDress className="text-gray-800" /> Women
              </NavLink>
              <MdArrowRight 
                    className="w-[12px] cursor-pointer" 
                    // onClick={() => toggleDropdown('women')}
              />
                {/* <div 
                  className={`flex flex-col gap-1 absolute top-[2rem] bg-[#ECECEC] px-2 py-2 w-fit text-nowrap rounded-md shadow-lg transition-all duration-700 ease-in-out transform 
                  ${women ? 'translate-y-0 opacity-1' : '-translate-y-2 opacity-0 pointer-events-none'}`}
                >
                  <Link 
                    to='/women' 
                    onClick={() => setWomen(false)}
                  >
                      All 
                  </Link>
                  <Link 
                    onClick={() => toggleWomenDropdown('clothing')}
                    className="flex justify-between relative"
                  >
                      Clothing <MdArrowRight/>
                      <div className={`bg-[#ECECEC] flex flex-col gap-1 text-black rounded-md p-2 absolute left-48 top-0 transition-all duration-700 ease-in-out transform ${clothing ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                        <Link>Tops & Shirts</Link>
                        <Link>Pants & Trousers</Link>
                        <Link>Shorts & Skirts</Link>
                        <Link>Dresses</Link>
                        <Link>Coats & Jackets</Link>
                      </div>
                  </Link>
                  <Link 
                    onClick={() => toggleWomenDropdown('shoes')}
                    className="flex justify-between items-center relative"
                  >
                      Shoes <MdArrowRight/>
                      <div className={`bg-[#ECECEC] text-black flex flex-col gap-1 rounded-md p-3 absolute left-48 top-0 transition-all duration-700 ease-in-out transform ${shoes ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                        <Link>Heels</Link>
                        <Link>Sneakers</Link>
                        <Link>Slippers & Slides</Link>
                        <Link>Sandals</Link>
                      </div>
                  </Link>
                  <Link 
                    to='/women' 
                    onClick={() => setWomen(false)}
                  >
                      Perfumes & Colognes 
                  </Link>
                  <Link 
                    onClick={() => toggleWomenDropdown('accessories')}
                    className="flex justify-between items-center relative"
                  >
                      Accessories <MdArrowRight/>
                      <div className={`bg-[#ECECEC] flex flex-col gap-1 text-black rounded-md p-3 absolute left-48 top-0 transition-all duration-700 ease-in-out transform ${accessories ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                        <Link>Sunglasses</Link>
                        <Link>Watches & Jewelries</Link>
                        <Link>Home Textile</Link>
                        <Link>Belts</Link>
                        <Link>Scarves</Link>
                      </div>
                  </Link>
                </div> */}
            </div>
            <div className="flex items-center gap-1 relative">
              <NavLink
                to="/kids"
                className={({ isActive }) =>
                  `${
                    isActive ? "text-[#6E3640]" : "text-black"
                  } transition-colors duration-300 hover:text-[#6E3640] font-serif flex items-center gap-2`
                }
                onClick={() => setIsOpen(false)}
              >
                <FaChild className="text-gray-800" /> Kids
              </NavLink>
              <MdArrowRight 
                    className="w-[12px] cursor-pointer" 
                    // onClick={() => toggleDropdown('kids')}
              />
                {/* <div 
                  className={`flex flex-col gap-1 absolute top-[2rem] bg-[#ECECEC] px-2 py-2 w-48 text-nowrap rounded-md shadow-lg transition-all duration-700 ease-in-out transform 
                  ${kids ? 'translate-y-0 opacity-1' : '-translate-y-2 opacity-0 pointer-events-none'}`}
                >
                  <Link 
                    to='/kids' 
                    onClick={() => setKids(false)}
                  >
                      All 
                  </Link>
                  <Link 
                    to='/kids' 
                    onClick={() => setKids(false)}
                  >
                      Baby 
                  </Link>
                  <Link 
                    onClick={() => toggleKidsDropDown('girls')}
                    className="flex justify-between relative items-center"
                  >
                      Girls <MdArrowRight/>
                      <div className={`bg-[#ECECEC] flex flex-col gap-1 text-black rounded-md p-2 absolute left-[12.3rem] top-0 transition-all duration-700 ease-in-out transform ${girls ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                        <Link>All</Link>
                        <Link>Clothing</Link>
                        <Link>Shoes</Link>
                        <Link>Bags & Backpack</Link>
                        <Link>Perfumes & Colognes</Link>
                        <Link>Soft Accessories</Link>
                      </div>
                  </Link>
                  <Link 
                    onClick={() => toggleKidsDropDown('boys')}
                    className="flex justify-between items-center relative"
                  >
                      Boys <MdArrowRight/>
                      <div className={`bg-[#ECECEC] text-black flex flex-col gap-1 rounded-md p-3 absolute left-[12.3rem] top-0 transition-all duration-700 ease-in-out transform ${boys ? 'translate-x-0 opacity-1' : '-translate-x-2 opacity-0 pointer-events-none'}`}>
                        <Link>All</Link>
                        <Link>Clothing</Link>
                        <Link>Shoes</Link>
                        <Link>Bags & Backpack</Link>
                        <Link>Perfumes & Colognes</Link>
                        <Link>Soft Accessories</Link>
                      </div>
                  </Link>
                  <Link 
                    to='/kids' 
                    onClick={() => setWomen(false)}
                  >
                      Gifts
                  </Link>
                </div> */}
            </div>
            <NavLink
              to="/brands"
              className={({ isActive }) =>
                `${
                  isActive ? "text-[#6E3640]" : "text-black"
                } transition-colors duration-300 hover:text-[#6E3640] font-serif flex items-center gap-2`
              }
              onClick={() => setIsOpen(false)}
            >
              <FaCompass className="text-gray-800" /> Discover
            </NavLink>
          </div>
          <Searchbar onClick={toggleMenu}/>
        </nav>
      </aside>
    </nav>
  );
};

export default Navbar;