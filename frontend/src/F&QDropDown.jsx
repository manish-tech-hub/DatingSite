import React, { useState, useRef } from "react";
import { FaGooglePlay, FaApple } from "react-icons/fa";


const faqs = [
  { question: "What is your return policy?", answer: "Our return policy is 30 days..." },
  { question: "How do I track my order?", answer: "You can track your order using the tracking link..." },
  { question: "Do you offer customer support?", answer: "Yes, 24/7 support is available..." },
];

export const DropDown = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const faqRefs = useRef([]); // array to store refs for each FAQ item

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="w-full max-w-6xl mx-auto">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-blue-100 rounded-2xl m-4 w-[93%] md:w-[97%] px-6 py-4 font-bold"
          >
            <div className="flex justify-between items-center">
              <span className="md:text-2xl">{faq.question}</span>
              <button
                className="border size-10 rounded-full"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-2xl text-center transition-transform duration-300">
                  {openIndex === index ? "↑" : "↓"}
                </span>
              </button>
            </div>
            <div
              ref={(el) => (faqRefs.current[index] = el)}
              className="px-0 overflow-hidden transition-all duration-300 text-gray-700 font-bold md:text-lg"
              style={{
                maxHeight:
                  openIndex === index
                    ? `${faqRefs.current[index]?.scrollHeight}px`
                    : "0px",
              }}
            >
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
