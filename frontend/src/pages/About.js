import React from 'react';

const About = () => {
  return (
    <div>
     <header className="w-full h-auto md:h-[250px] p-4 relative">
  <img src="./images/assets/background.png" alt="Header" className="w-full h-full object-cover" />
</header>



<section className="flex flex-col md:flex-row justify-between items-center p-6">
  {/* About Us Text */}
  <div className="flex-1 px-4">
    <h2 className="text-[#7c3549] text-3xl font-bold mb-4">About Us</h2>
    <p className="mb-4 leading-relaxed">
      Welcome to Echelon, where fashion meets individuality. We believe that style is more than just clothing - it's a reflection of who you are, your personality, and your story. Our mission is to empower individuals to express themselves confidently through fashion that is timeless, modern, and thoughtfully curated.
    </p>
    <p className="leading-relaxed">
      At Echelon, we design with versatility in mind, offering a wide range of pieces that blend comfort, elegance, and functionality. Whether you're dressing for a casual day out or a special occasion, our collection is crafted to complement every moment. We take pride in using high-quality materials, with sustainability at the heart of our production process, ensuring that every piece is made with care for both you and the environment.
    </p>
  </div>

  {/* About Us Image */}
  <div className="flex-1 px-4 mt-4 md:mt-0">
    <img src="./images/assets/couple.png" alt="Couple" className="w-full h-[350px] object-cover rounded-md" />
  </div>
</section>


      <section className="relative p-6">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-[#7c3549]">Our Story</h3>
          <h4 className="text-lg font-bold text-[#7c3549]">Our journey began with a simple vision</h4>
        </div>

        <p className="relative md:absolute md:top-[-20px] md:right-0 mt-4 text-sm md:text-base lg:text-lg text-black p-0 w-full md:w-1/2 bg-white bg-opacity-0">
  To create fashion that inspires confidence and celebrates individuality, we continue to innovate with every collection, providing styles that are not only trend-forward but also meaningful and lasting.
</p>


        <div className="flex">
          <div className="flex-1">
            <img src="./images/assets/large.png" alt="Large" className="w-full h-full object-cover rounded-md" />
          </div>
        </div>
      </section>

      <footer className="bg-[#7c3549] text-white p-10">
        <div className="flex justify-center items-center mb-6 space-x-4">
          <p className="text-lg font-semibold">Follow us on social media</p>

          {/* Social media icons aligned to the right */}
          <div className="flex space-x-6">
            <a href="/"><img src="./images/assets/facebook.png" alt="Facebook" className="w-6 h-6" /></a>
            <a href="/"><img src="./images/assets/instagram.png" alt="Instagram" className="w-6 h-6" /></a>
            <a href="/"><img src="./images/assets/x.png" alt="X (Twitter)" className="w-6 h-6" /></a>
            <a href="/"><img src="./images/assets/whatsapp.png" alt="WhatsApp" className="w-6 h-6" /></a>
          </div>
        </div>

        {/* Footer Image */}
        <div className="flex justify-center">
          <img src="./images/assets/footer.png" alt="Social post 1" className="w-full max-w-2xl rounded-md" />
        </div>
      </footer>
    </div>
  );
};

export default About;