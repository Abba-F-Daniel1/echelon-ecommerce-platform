import { LogOut } from 'lucide-react';
import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
   const sidebarItems = [
    { name: 'Dashboard', icon: "./images/assets/dashboard.png" },
    { name: 'Product', icon: "./images/assets/produt.png" },
    { name: 'Category', icon: "./images/assets/cart.png" },
    { name: 'Order', icon: "./images/assets/order.png" },
    { name: 'Customer', icon: "./images/assets/customer.png" },
    { name: 'Seller', icon: "./images/assets/seller.png" },
    { name: 'Setting', icon: "./images/assets/setting.png" },
  ];

  return (
    <div>
      <aside className="w-64 bg-white text-black   flex flex-col justify-between shadow-md">
        <div>
          <div className="mb-12">
            <img src="/images/gridImages/Logo.svg" alt="Logo" className="p-6" />
            <div className='border border-1 border-[#6C6C6C]'>               
            </div>
          </div>
          <nav className='px-6'>
            <ul>
              {sidebarItems.map((item, index) => (
                <li key={index} className="mb-8">
                  <Link to="/" className="flex items-center text-lg">
                    <img src={item.icon} alt={item.name} className="w-5 h-5 mr-2" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div>
          
        <Link to="/logout" className="text-red-500 text-lg flex items-center gap-2 my-8 px-6 font-bold">
   <LogOut /> <span>Logout</span>
</Link>

        </div>
      </aside>
      </div>
  )
}

export default Sidebar