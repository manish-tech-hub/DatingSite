import React, { useState, useEffect } from "react";
import casaural from "./assets/image/casaural.png";
import casaural1 from "./assets/image/casaural1.png";
const cards = [
  {
    name: "James K.",
    role: "traveler",
    rating: "⭐⭐⭐⭐",
    content:
      "I never thought I'd find someone so perfect but here we are engaged and happier than ever!",
    image: casaural,
    bg: "bg-amber-50",
  },
  {
    name: "Anna L.",
    role: "photographer",
    rating: "⭐⭐⭐⭐⭐",
    content:
      "I never thought i'd find someone so perfect but here we are engaged and happier than ever! kjhgdkfxg kjdfhgkjldg",
    image: casaural1,
    bg: "bg-amber-50",
  },
  {
    name: "Mark T.",
    role: "adventurer",
    rating: "⭐⭐⭐⭐",
    content:
      "I never thought i'd find someone so perfect but here we are engaged and happier than ever! trkjhgkjfdhg ",
    image: casaural,
    bg: "bg-amber-50",
  },
];

const FrontCardCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [direction, setDirection] = useState("next");

  const prevCard = () => {
    setDirection("prev");
    setActiveIndex((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  const nextCard = () => {
    setDirection("next");
    setActiveIndex((prev) => (prev === cards.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextCard();
    }, 3000);

    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isMobile = windowWidth <= 768;

  return (
    <>
      <div className="bg-pink-200 text-xl md:text-4xl text-black/80 font-bold text-center pt-4 pb-4">
        Swipe Right To Your Happily Ever After!
      </div>
      <div
        className={`relative bg-pink-200 py-10 h-[430px] flex items-center justify-center ${
          isMobile ? "px-4 pt-0" : "px-24 md:px-28 lg:px-20"
        } overflow-hidden`}
      >
        {cards.map((card, index) => {
          const isActive = index === activeIndex;
          const isPrev = index === (activeIndex - 1 + cards.length) % cards.length;
          const isNext = index === (activeIndex + 1) % cards.length;

          let zIndex = 0;
          let translateX = 0;
          let translateY = 0;
          let scale = 0.9;
          let width = isMobile ? "95%" : "900px";
          let height = isMobile ? "280px" : "250px";
          let opacity = 1;

          if (isMobile) {
            // 👉 Mobile: only show active card, hide others
            if (isActive) {
              zIndex = 10;
              scale = 1;
              width = "90%";
              height = "auto";
              translateX = direction === "next" ? 300 : -300; // starting point
              opacity = 1;
            } else {
              opacity = 0; // hide other cards
              zIndex = -1;
              translateY = 0;
            }
          } else {
            // 👉 Desktop: stacked layout
            if (isActive) {
              zIndex = 10;
              scale = 1;
              width = "675px";
              height = "300px";
            } else if (isPrev) {
              zIndex = 5;
              translateX = -180;
              translateY = 30;
            } else if (isNext) {
              zIndex = 5;
              translateX = 150;
              translateY = 30;
            } else {
              opacity = 0; // keep hidden if not in view
            }
          }

          return (
            <div
              key={index}
              className={`absolute top-0 transition-all duration-500 rounded-lg shadow-lg ${card.bg}`}
              style={{
                zIndex,
                width,
                height,
                opacity,
                left: isMobile ? "5%" : undefined,
                transformOrigin: "center",
                transform: isMobile
                  ? `translateX(${isActive ? 0 : translateX}px) scale(${scale})`
                  : `translate(${translateX}px, ${translateY}px) scale(${scale})`,
                transition: "transform 0.5s ease, opacity 0.5s ease",
              }}
            >
              <div className="flex flex-row items-center justify-center p-4">
                <img
                  src={card.image}
                  className="h-[130px] w-[130px] -mt-22 ml-5 mr-5 sm:-mt-8 md:h-[180px] md:w-[180px] md:mr-5 md:ml-15 md:mt-3 shadow-[-15px_15px_0px_rgba(0,0,0,0.6)]"
                />
                <div className="flex flex-col">
                  <p className="pb-4 text-[14px] md:text-[18px]">{card.content}</p>
                  <p>{card.rating}</p>
                  <div className="h-[2px] w-full sm:w-42 bg-black/50 my-4"></div>
                  <h1 className="text-2xl font-bold">James K.</h1>
                  <p>traveler</p>
                </div>
              </div>
            </div>
          );
        })}
        <div className="absolute bottom-10 left-[49%]">
          <button
            onClick={nextCard}
            className="bg-amber-50 size-16 text-center rounded-full text-2xl hover:bg-gray-400"
          >
            &gt;
          </button>
        </div>
        <div className="absolute bottom-10 right-[53%]">
          <button
            onClick={prevCard}
            className="bg-amber-50 size-16 text-center rounded-full text-2xl hover:bg-gray-400"
          >
            &lt;
          </button>
        </div>
      </div>
    </>
  );
};

export default FrontCardCarousel;
