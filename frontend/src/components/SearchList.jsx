
import OfferCard from './common/card/OfferCard'
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

const SearchList = () => {

  const [products, setProducts] = useState([]);
  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      const query = new URLSearchParams(location.search).get('query');

      try {
        const response = await axios.get(`https://api-echelon.vercel.app/products/search?category=${query}&brand=${query}`);
        setProducts(response.data); // Adjust based on the response structure
      } catch (error) {
        console.error("Error fetching data", error);
      }
    };

    if (location.search) { 
      fetchData();
    }
  }, [location.search]);

  return (
    <div>
        <div className='mx-8'> 
        {products.length > 0 ? 
        <div>             
            <p className='mb-2 text-center'>Your Search Appears Now.</p>    
            <h2 className="text-3xl text-primary font-bold ml-4 mb-4">Your Search List</h2>          
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {products.map((item, index) => (
              <OfferCard key={index} offer={item} />           
            ))}
            </div>
         </div> : 
         <div>
          <p className='my-24 text-center'>No Search found.</p>   
          
        </div>
          }
      </div> 
    </div>
  )
}

export default SearchList