import React from "react";
import { FaBoxOpen, FaCog, FaReceipt, FaStore, FaUsers } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { signOutSuccess } from "../redux/user/userSlice";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { MdLogout, MdDashboard, MdCategory } from "react-icons/md";
import { fetchBookmarks } from "../redux/bookmark/bookmarkSlice";
import { FiCornerLeftUp, FiCornerUpLeft } from "react-icons/fi";

const DashboardSidebar = () => {
  const [tab, setTab] = useState("collection");
  const [sideBar, setSideBar] = useState(false);
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useSelector((state) => state.user);
  // const totalBookmarks = useSelector((state) => state.bookmarks.totalBookmarks);

  const sidebarRef = useRef();

  useEffect(() => {
    const closeSidebar = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setSideBar(false);
      }
    };

    document.addEventListener("mousedown", closeSidebar);

    return () => {
      document.removeEventListener("mousedown", closeSidebar);
    };
  });

  useEffect(() => {
    if (currentUser) {
      dispatch(fetchBookmarks(currentUser._id));
    }
  }, [currentUser, dispatch]);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get("tab");

    if (!tabFromUrl && location.pathname === "/dashboard") {
      navigate("/dashboard?tab=collection", { replace: true });
      setTab("collection");
    } else if (tabFromUrl) {
      setTab(tabFromUrl);
    }
  }, [location.search, location.pathname, navigate]);

  const handleSignOut = async () => {
    try {
      const res = await fetch("/api/user/signout", {
        method: "POST",
      });

      const data = await res.json();

      if (!res.ok) {
        console.log(data.message);
      } else {
        dispatch(signOutSuccess());
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div 
      className="relative"
      ref={sidebarRef}
    >
      <FiCornerUpLeft 
        className={`bg-white z-50 xl:hidden rounded-md p-2 text-4xl cursor-pointer absolute top-20 left-10 transition-all duration-500 ease-in-out ${sideBar ? 'opacity-0 pointer-events-none' : 'opacity-1 pointer-events-auto'}`}
        onClick={() => setSideBar(!sideBar)}
      />
      <div
        className={`fixed z-50 flex flex-col items-center bg-white font-serif sidebar-shadow bottom-5 top-5 transition-all duration-500 ease-in-out ${sideBar ? 'translate-x-0 opacity-1 pointer-events-auto' : '-translate-x-full pointer-events-none xl:translate-x-0 xl:pointer-events-auto xl:flex'}`}
      >
        <div className="p-5 border-b-2 border-gray-400">
          <img src="/images/gridImages/Logo.svg" alt="Logo" className="w-40" />
        </div>
        <div
          className={`relative flex flex-col justify-center py-4 w-full pl-10
            ${sideBar ? "active" : "inactive"}`}
        >
          <Link
            to={"/Dashboard?tab=collection"}
            onClick={() => setSideBar(false)}
            className={`flex items-center gap-2 py-4 transition-all duration-300  
                  ${
                    tab === "collection"
                      ? "text-[#6E3640] border-r-4 border-[#6E3640]"
                      : "text-gray-400"
                  }`}
          >
            <MdDashboard size={25} />
            <p>Dashboard</p>
          </Link>
          <Link
            to="/Dashboard?tab=products"
            onClick={() => setSideBar(false)}
            className={`flex items-center gap-2 py-4 transition-all duration-300 
                ${
                  tab === "products" || tab === "addproduct" || tab === "productdetail"
                    ? "text-[#6E3640] border-r-4 border-[#6E3640]"
                    : "text-gray-400"
                } 
                `}
          >
            <FaBoxOpen size={25} />
            <p>Product</p>
          </Link>
          <Link
            to={"/Dashboard?tab=category"}
            onClick={() => setSideBar(false)}
            className={`flex items-center gap-2 py-4 transition-all duration-300 
                ${
                  tab === "category"
                    ? "text-[#6E3640] border-r-4 border-[#6E3640]"
                    : "text-gray-400"
                }`}
          >
            <MdCategory size={25} />
            <p>Category</p>
          </Link>
          {/* {currentUser && 
            (<> */}
          <Link
            to={"/Dashboard?tab=orders"}
            onClick={() => setSideBar(false)}
            className={`flex items-center gap-2 py-4 transition-all duration-300 relative
                    ${
                      tab === "orders"
                        ? "text-[#6E3640] border-r-4 border-[#6E3640]"
                        : "text-gray-400"
                    }`}
          >
            <FaReceipt size={25} />
            Order
            <span className="px-2 py-1 rounded-full bg-[#ECECEC] text-[#6E3640] absolute right-3">
              10
            </span>
          </Link>
          <Link
            to={"/Dashboard?tab=customers"}
            onClick={() => setSideBar(false)}
            className={`flex items-center gap-2 py-4 transition-all duration-300 
                    ${
                      tab === "customers"
                        ? "text-[#6E3640] border-r-4 border-[#6E3640]"
                        : "text-gray-400"
                    }`}
          >
            <FaUsers size={25} />
            Customer
          </Link>
          <Link
            to={"/Dashboard?tab=sellers"}
            onClick={() => setSideBar(false)}
            className={`flex items-center gap-2 py-4 transition-all duration-300 
                    ${
                      tab === "sellers"
                        ? "text-[#6E3640] border-r-4 border-[#6E3640]"
                        : "text-gray-400"
                    }`}
          >
            <FaStore size={25} />
            Seller
          </Link>
          {/* </>
            )} */}
          <Link
            to={"/Dashboard?tab=settings"}
            onClick={() => setSideBar(false)}
            className={`flex items-center gap-2 py-4 transition-all duration-300 
                ${
                  tab === "settings"
                    ? "text-[#6E3640] border-r-4 border-[#6E3640]"
                    : "text-gray-400"
                }`}
          >
            <FaCog size={25} />
            <p>Settings</p>
          </Link>
          <div
            className="flex items-center gap-1 text-red-500 cursor-pointer py-4"
            onClick={() => {
              handleSignOut();
              setSideBar(false);
            }}
          >
            <MdLogout size={20} />
            <p>Log out</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardSidebar;