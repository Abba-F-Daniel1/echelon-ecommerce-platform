import React from 'react';

const ErrorMessage404 = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white bg-cover bg-center bg-no-repeat py-20 px-4" style={{ backgroundImage: "url('/images/assets/error404image.svg')" }}>
      <div className="flex-1 flex flex-col items-center justify-center">
        <h1 className="font-montserrat font-normal text-[200px] sm:text-[250px] md:text-[300px] lg:text-[512px] leading-none text-center">
          404
        </h1>
        <p className="font-montserrat font-normal text-xl sm:text-2xl md:text-3xl lg:text-4xl mt-8 text-center">
          Oops, we couldn't find that page!
        </p>
        <p className="font-montserrat font-semibold text-base sm:text-lg md:text-xl lg:text-2xl mt-6 text-center max-w-2xl">
          Looks like you've stepped off the runway, but no worries, you're still in style!
        </p>
        <p className="font-montserrat font-semibold text-base sm:text-lg md:text-xl lg:text-2xl mt-4 text-center max-w-2xl">
          ...Want to head back and explore more fabulous collections?
        </p>
        <button className="mt-12 px-8 py-4 bg-accent font-montserrat font-normal text-lg sm:text-xl md:text-2xl text-primary hover:bg-white hover:text-primary transition-colors duration-300">
          Continue shopping
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage404;