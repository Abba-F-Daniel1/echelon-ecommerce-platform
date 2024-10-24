import React, { useState } from 'react';

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(0); // Set default open index to 0

  const faqs = [
    {
      question: "What sizes are available for your clothing?",
      answer: "We offer a wide range of sizes from XS to XXL, and specific size charts are available for each item to help you choose the right fit."
    },
    {
      question: "How do I care for delicate fabrics like silk or wool?",
      answer: "Care instructions are provided for each item on the label. Delicate fabrics like silk or wool should be handled with care."
    },
    {
      question: "Can I return or exchange an item if it doesn't fit?",
      answer: "Yes, you can return or exchange an item within 30 days of purchase."
    },
    {
      question: "Are the colors of the clothing items accurate to the photos online?",
      answer: "We strive to display the colors as accurately as possible, but variations in lighting and display settings may cause slight differences."
    },
    {
      question: "Do you offer sustainable or eco-friendly fashion options?",
      answer: "Yes, we offer a range of sustainable and eco-friendly fashion choices made from organic and recycled materials."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col md:flex-row justify-center items-start py-5 px-4 gap-8">
      <div className="flex justify-center items-center">
        <img src={"./images/assets/image1.png"} alt="Person using a laptop" className="max-w-full md:relative h-auto rounded-md" />
      </div>

      <div className="flex-1 flex flex-col">
        <h2 className="text-2xl font-bold mb-2">
          Frequently Asked Questions
        </h2>
        <p className="text-base mb-4">Questions you might ask about our products and services.</p>

        {faqs.map((faq, index) => (
          <div className={`border border-gray-300 rounded-md mb-4 p-4 ${openIndex === index ? 'bg-#742c2c' : 'bg-#ECECEC'}`} key={index}>
            <button className="flex justify-between items-center w-full text-left font-bold text-lg focus:outline-none" onClick={() => toggleFAQ(index)}>
              {faq.question}
              <span className={`transition-transform transform ${openIndex === index ? 'rotate-45' : ''} w-2 h-2 border-r-2 border-b-2 border-maroon bg-red-900`}></span>
            </button>
            {openIndex === index && (
              <div className="pt-2">
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}

        <div className="mt-4 p-2 border border-gray-300 rounded-md bg-white">
          <h3 className="font-bold text-lg mb-2">Still have questions?</h3>
          <p className="text-base mb-4">Can't find the answer you're looking for? Please contact our Customer Service.</p>
          <button className="bg-red-900 text-white py-2 px-4 rounded-md hover:bg-maroon-700 transition-colors">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQs;
