import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

const ReviewForm = () => {
    const [rating, setRating] = useState(null);
    const [hover, setHover] = useState(null);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();

        const review = {
            name,
            email,
            message,
            rating,
        };

        try {
            const response = await fetch('https://api-echelon.vercel.app/products/productId/reviews', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`, // Assuming token is stored in localStorage
                },
                body: JSON.stringify(review),
            });

            if (response.ok) {
                alert('Review submitted successfully and is pending admin approval.');
            } else {
                alert('Failed to submit review. Please try again.');
            }
        } catch (error) {
            console.error('Error submitting review:', error);
            alert('An error occurred. Please try again.');
        }
    };

    const renderStars = () => {
        return [...Array(5)].map((star, index) => {
            const ratingValue = index + 1;
            return (
                <label key={index}>
                    <input
                        type="radio"
                        name="rating"
                        value={ratingValue}
                        onClick={() => setRating(ratingValue)}
                        className="hidden"
                    />
                    <FaStar
                        className="star"
                        color={ratingValue <= (hover || rating) ? "#FFC107" : "#808080"}
                        size={26}
                        onMouseEnter={() => setHover(ratingValue)}
                        onMouseLeave={() => setHover(null)}
                    />
                </label>
            );
        });
    };

    return (
        <div className='pt-28 pb-8 px-4 lg:px-0'>
            <div className="max-w-4xl font-body bg-[#ECECEC] mx-auto p-8 border border-gray-300 rounded-lg shadow-lg">
                <form onSubmit={handleSubmit} className="">
                    <h2 className="text-black mb-5 text-3xl font-semibold">Write a Review</h2>
                    <div className="mb-4">
                        <label className="text-lg block mb-1">Rate the Product</label>
                        <div className="flex space-x-2">
                            {renderStars()}
                        </div>
                    </div>
                    <div className='w-full flex space-x-4'>
                        <div className="mb-4 flex-grow">
                            <label htmlFor="name" className="block mb-2">Name:</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                placeholder="Enter your name"
                                className="w-full p-2 rounded border border-primary"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        <div className="mb-4 flex-grow">
                            <label htmlFor="email" className="block mb-2">Email (optional):</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                className="w-full p-2 rounded border border-primary"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="mb-4">
                        <label htmlFor="message" className="block mb-2">Message:</label>
                        <textarea
                            id="message"
                            name="message"
                            required
                            placeholder="Write your review here"
                            className="w-full p-2 rounded border border-primary min-h-[200px]"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        className="w-full p-2 bg-primary text-white text-lg cursor-pointer mb-6"
                    >
                        SUBMIT
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ReviewForm;