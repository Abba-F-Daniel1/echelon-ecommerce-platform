import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa'


const SearchBar = () => {
  const [query, setQuery] = useState('');

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/search?query=${query}`);
  };

  return (
    <div className="relative flex items-center bg-gray-100 rounded-full pr-3 border-2 border-gray-500">
        <input
        type="text"
        onChange={(e) => setQuery(e.target.value)} 
        className="px-3 py-2 bg-gray-100 rounded-full text-sm w-36 focus:outline-none
            { width: 100%; } .transition-all { transition: all 0.3s ease-in-out; }"
        placeholder="Search products..."
        />
        <FaSearch className="cursor-pointer" onClick={handleSearch}/>
    </div>
    
  );
};

export default SearchBar;
  