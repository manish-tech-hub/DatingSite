import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Heart } from "lucide-react";
import AmbassadorsCasaural from "./AmbassadorsCasoural";
import image1 from './assets/image/boygirl1.png'



export function Ambassadors() {
  const texts =[
  "🚀 Real People. Real Impact.",
    "💖 Join Our Mission to Build Trust.",
    "🌍 Ambassadors Driving Social Change.",
    "🎉 Lead the Way in a New Era of Dating."
]
    const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 7000,            
    autoplay: true,
    autoplaySpeed: 0,    
    cssEase: "linear",      
    slidesToShow: 1,
    slidesToScroll: 1,
    variableWidth: true,  
    pauseOnHover: false,
    swipeToSlide: false
  };
 
  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="relative w-full h-[600px] md:h-[650px] bg-[url('./assets/image/backimage.png')] bg-cover bg-center">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#FF586200_70%,#76CABBB0_89%)]"></div>
        <div className="absolute bottom-0 left-1/5 sm:left-1/3 md:left-1/6 lg:left-1/4 z-10 text-white text-2xl sm:text-4xl md:text-5xl font-bold pb-8 text-center">
          <h1>Real People. Real Impact.</h1>
          <h1>Meet Our Ambassadors</h1>
        </div>
      </div>

      {/* Info Sections */}
      <div className="relative bg-pink-300 flex flex-col gap-8 p-5 sm:p-10">
        {/* Decorative Heart */}
        <div className="absolute z-10 -top-12 -left-2 sm:-top-16 sm:-left-4">
          <Heart className="w-20 h-28 sm:w-24 sm:h-36 text-red-400 fill-red-400 -rotate-45" />
        </div>

        {/* Section 1 */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 sm:gap-12">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-center md:text-left">
            Make Meaningful Moves
          </h1>
          <div className="w-full max-w-[660px] flex flex-col items-center md:items-start">
            <p className="text-center md:text-left text-sm sm:text-base md:text-lg">
              Our ambassadors help faster genuine connections within their communities. 
              Join our mission to build a safe, engaging, and respectful dating experience 
              where relationships thrive with trust, mutual values, and connections. 
              Lead the way in shaping a new era of dating through events, social impact, 
              and real engagement.
            </p>
            <button className="border-2 border-red-500 text-sm px-5 mt-4">
              Apply Now
            </button>
          </div>
        </div>

        {/* Section 2 */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 sm:gap-12">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-center md:text-left">
            What Makes Us Different?
          </h1>
          <div className="w-full max-w-[660px] flex flex-col items-center md:items-start">
            <p className="text-center md:text-left text-sm sm:text-base md:text-lg">
              Our ambassadors help faster genuine connections within their communities. 
              Join our mission to build a safe, engaging, and respectful dating experience 
              where relationships thrive with trust, mutual values, and connections. 
              Lead the way in shaping a new era of dating through events, social impact, 
              and real engagement.
            </p>
            <button className="border-2 border-red-500 text-sm px-5 mt-4">
              Download App
            </button>
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative mt-10">
        <AmbassadorsCasaural />
      </div>
      <div className="w-full overflow-hidden bg-red-500 text-white text-lg font-bold h-16 flex flex-row my-8 md:my-12">
      <Slider {...settings}>
        {texts.map((text, index) => (
          <div key={index}>
            <h1 className="pt-2 text-lg sm:text-xl md:text-2xl">{text}</h1>
          </div>
        ))}
      </Slider>
      </div>
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 sm:gap-12">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-center md:text-left">
            Find Your Match, Join The Journey.
          </h1>
          <div className="w-full max-w-[660px] flex flex-col items-center md:items-start">
            <p className="text-center md:text-left text-sm sm:text-base md:text-lg">
              Our ambassadors help faster genuine connections within their communities. 
              Join our mission to build a safe, engaging, and respectful dating experience 
              where relationships thrive with trust, mutual values, and connections. 
              Lead the way in shaping a new era of dating through events, social impact, 
              and real engagement.
            </p>
            <div className="flex flex-row gap-4 ">
                <button className="border-2 border-red-500 text-sm px-5 mt-4">Apply Now</button>
                <button className="border-2 border-red-500 text-sm px-5 mt-4">FAQ</button>
            </div>
            
          </div>
          </div>
          <div className="grid grid-cols-4 gap-0 overflow-hidden w-full my-5 md:my-10">
            <img src={image1} alt="" className="4" />
            <img src={image1} alt="" className="4" />
            <img src={image1} alt="" className="4" />
            <img src={image1} alt="" className="4" />

          </div>
    </div>
  );
}
