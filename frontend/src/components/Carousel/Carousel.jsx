import React, { useState } from "react"
import { Link } from "react-router-dom";
import { FiExternalLink } from 'react-icons/fi'
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import Slider from "react-slick";
import './Carousel.css'

const Carousel = () => {
  const slides = [
    {
      image: `${process.env.PUBLIC_URL}/images/slides/slide2.jpeg`,
      text: "Global Fashion Meets Local Craft",
      info: "Explore collaborations between globally recognized brands and local designers, blending world-class trends with local craftsmanship for standout fashion pieces.",
      cta: "Explore Collaborations",
      path: "collaborations",
    },
    {
      image: `${process.env.PUBLIC_URL}/images/slides/slide1.jpeg`,
      text: "Connect with Local Designers",
      info: "Discover unique, handcrafted collections from local fashion designers. Support emerging talent while showcasing bold, one-of-a-kind pieces.",
      cta: "Shop Local Designers",
      path: "local-designers",
    },
    {
      image: `${process.env.PUBLIC_URL}/images/slides/slide3.jpeg`,
      text: "Redefining Sustainable Fashion",
      info: "Shop eco-friendly and sustainable collections that combine style and sustainability. Embrace fashion with a conscience by supporting brands that care for the planet.",
      cta: "Shop Sustainable Fashion",
      path: "sustainable-fashion",
    },
  ];
  
    const [currentSlide, setCurrentSlide] = useState(0);
  
    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      beforeChange: (current, next) => setCurrentSlide(next),
      fade: true,
    };
  
    return (
      <div className="relative">
        <Slider {...settings} className="overflow-hidden">
          {slides.map((slide, index) => (
            <div key={index} className="relative">
              <img
                src={slide.image}
                alt={slide.text}
                className="w-full h-[550px] object-cover"
              />
              <div className="absolute inset-0 flex flex-col items-left justify-center space-y-4 lg:pl-20 pl-6 w-full">
                <h2 className="sm:text-4xl text-2xl font-bold text-white">{slide.text}</h2>
                <p className="text-white font-serif text-l max-w-[500px] pr-5">{slide.info}</p>
                <div className="relative group">
                    <Link to={`category/${slide.path}`}>
                        <button
                            className="relative z-10 px-6 py-3 font-semibold text-[#6E3640] bg-[#ECECEC] rounded-md flex items-center gap-3 "
                        >
                            {slide.cta}
                          <FiExternalLink/>
                        </button>
                    </Link>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    );
  };
  
  export default Carousel;
