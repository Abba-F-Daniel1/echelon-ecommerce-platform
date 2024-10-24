import React, { useState } from 'react'
import ReviewCard from "../components/common/card/ReviewCard";
import { useReviews } from "../hooks/useReviews";
import Pagination from './Pagination';
import { FiSliders } from "react-icons/fi";
import { AiOutlineDown } from 'react-icons/ai'
import { useNavigate } from 'react-router-dom';

const Reviews = () => {
  const reviews = useReviews();
  const [currentPage, setCurrentPage] = useState(1);
  const [reviewsPerPage] = useState(6);
  const navigate = useNavigate();

  const handlePageChange = (pageNumber) => {
      setCurrentPage(pageNumber);
  }  

  // Calculate the current blogs to display for pagination
  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = reviews.slice(indexOfFirstReview, indexOfLastReview);


    return (
      <div className="container mx-auto font-body">
        {/* Heading Section */}
        <section className="bg-white pb-12 pt-5">
          <div className="md:flex justify-between">
            <h2 className="text-2xl font-bold text-black">
              All Reviews <span className="text-black/35 text-base">(256)</span>
            </h2>
            <div className="space-y-4 md:space-y-0 md:flex items-center space-x-2">
              <div className='bg-gray-200 text-black p-3 rounded-full'>
                <FiSliders className="text-lg font-bold" />
              </div>
              <div className="flex items-center gap-4 bg-gray-200 text-black font-medium px-8 py-2 rounded-full">
                Latest <span><AiOutlineDown size={12} /></span>
              </div>
              <button
                className="bg-primary text-white px-8 py-2 rounded-full"
                onClick={() => navigate('/reviewform')}
              >
                Write a Review
              </button>
            </div>
          </div>
          <h2 className="text-black font-medium text-lg pt-2 pb-8">
            Verified Customer Feedback
          </h2>
          {/* Reviews Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {currentReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </section>
        {/* Pagination Section */}   
        <Pagination
          onPageChange={handlePageChange}
          data={reviews}
          currentPage={currentPage}
          pageSize={reviewsPerPage} />
      </div>
    );
  };

  
export default Reviews;
