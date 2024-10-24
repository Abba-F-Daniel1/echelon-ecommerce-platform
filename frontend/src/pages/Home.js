import React from 'react';
import Seller from '../components/Seller';
import Newsletter from '../components/Newsletter';
import GridImages from '../components/GridImages';
import Carousel from '../components/Carousel/Carousel';
import ExclusiveBrands from '../components/ExclusiveBrands';
import LimitedTimeOffers from '../components/LimitedTimeOffers';
import HandpickedForYou from '../components/HandpickedForYou';

const Home = () => {
  return (
    <div className="font-body flex flex-col w-full">
    
      {/* Sliding Images Section */}
      <Carousel />

      {/* Exclusive Brands Section */}
      <ExclusiveBrands />

      {/* Limited Time Offers Section */}
      <LimitedTimeOffers />

      {/* Handpicked For You Section */}
      <HandpickedForYou />

      {/* Top Section with Two Images */}
      <GridImages />

      {/* Become a Seller Section */}
      <Seller />

      {/* Newsletter Section */}
      <Newsletter />
      
    </div>
  );
};

export default Home;
