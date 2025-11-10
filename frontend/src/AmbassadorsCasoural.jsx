import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import image1 from "./assets/image/boygirl1.png";
import image2 from "./assets/image/boygirl2.png";
import image3 from "./assets/image/boygirl3.png";
import FrontCardCarousel from "./CardSlider";

// Custom arrow components
function NextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} !flex !items-center !justify-center 
                 !rounded-full !w-7 !h-7  z-10 cursor-pointer `}
      style={{ ...style }}
      onClick={onClick}
    />
  );
}

function PrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} !flex !items-center !justify-center 
                 !rounded-full !w-7 !h-7  z-10 cursor-pointer `}
      style={{ ...style }}
      onClick={onClick}
    />
  );
}

export default function AmbassadorsCasaural() {
  const [active, setActive] = useState(0);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    centerMode:true,
    centerPadding:"0px",
    beforeChange: (_, next) => setActive(next),
    appendDots: dots => (
      <div>
        <ul className="flex justify-center !-gap-2">{dots}</ul>
      </div>
    ),
    customPaging: i => {
      const isActive = i === active; // ✅ only highlight active dot
      return (
        <div
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "#ef4444",
            opacity: isActive ? 1 : 0.3, // active dot = 1, rest = 0.3
            transition: "opacity 0.3s"
          }}
        />
      );
    },
    responsive: [
    {
      breakpoint: 1024, // <=1024px
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
      }
    },
    {
      breakpoint: 768, // <=768px
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      }
    },
    {
      breakpoint: 480, // <=480px
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      }
    },
  ]
    
  };
  
  return (
    <>
    <div className="w-full mx-auto relative my-11 flex flex-col">
      <h1 className="text-center font-bold text-xl sm:text-1xl md:text-3xl pb-12">
        How Our Ambassadors Create Connections.
      </h1>
      <Slider {...settings}>
        <div className="px-1"><img src={image1} alt="Slide 1" className="w-full" /></div>
        <div className="px-1"><img src={image2} alt="Slide 2" className="w-full" /></div>
        <div className="px-1"><img src={image2} alt="Slide 3" className="w-full" /></div>
        <div className="px-1"><img src={image1} alt="Slide 4" className="w-full" /></div>
        <div className="px-1"><img src={image3} alt="Slide 5" className="w-full" /></div>
      </Slider>
      <div className="flex justify-center gap-4 mt-16">
        <button className="border-2 border-red-500 px-5 py-2 rounded">JOIN NOW</button>
        <button className="border-2 border-red-500 px-5 py-2 rounded">LEARN MORE</button>
      </div>
    </div>
    <FrontCardCarousel/>
    </>
  );
}
