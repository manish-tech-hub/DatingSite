import React from "react";
import girl from './assets/image/girl.png'
import boy from './assets/image/profile.png'
import emoji from './assets/image/emoji.png'
import { Content } from "./Content";
export function Hero(){
    return(
        <>
        <section className="bg-fuchsia-200 w-full h-95 sm:h-105 md:h-150 lg:h-185 overflow-hidden">
            
            
            <div className=" relative h-auto flex flex-col justify-center items-center mt-15">
                <h1 className="z-20 absolute md:-top-10 -top-5 text-4xl md:text-7xl  text-green-400 text-center  ">Meet The</h1>
                <div className=" 
                    z-10 absolute top-5 w-45 h-45 bg-amber-300 
                    rounded-full sm:w-55 sm:h-55 md:w-80 md:h-80 lg:w-95 lg:h-95">
                </div>
                <h1 className=" absolute z-10 top-3 text-4xl p-2 ml-2 
                    font-bold text-pink-500 sm:text-6xl` sm:top-2 md:text-7xl md:top-8 lg:text-12xl">Choosen One</h1>
                    <img className="absolute z-20 w-20 h-20 ml-80 mb-45 sm:w-30 sm:h-30
                    sm:ml-95 sm:mb-65 md:w-40 md:h-40 md:ml-150 md:mb-75
                    lg:w-60 lg:h-60 lg:mb-100 lg:ml-200"src={emoji}/>
                    
                <img className="
                z-10 h-80 mr-20  object-cover rounded-full md:h-130 
                sm:h-90  md:mt-5 md:mr-30 lg:h-150 lg:mt-5 lg:mr-32 " src={girl}/>
               


                {/* bubble chat */}
                <div class=" z-10  absolute -mt-25 -ml-70 bg-red-500 text-white text-center w-10 h-10 
                rounded-full text-[10px] leading-[40px] font-sans
                sm:w-20 sm:h-20 sm:leading-[80px] sm:mr-50 sm:mb-15 sm:text-[18px]
                lg:mr-130 lg:mb-65 lg:w-30 lg:h-30 lg:leading-[120px] lg:text-[22px]">
                    Hello
                    <div className="absolute top-1/2 -right-3 mt-2 rotate-35
                        w-0 h-0 border-y-[8px] border-y-transparent border-l-[22px] border-l-red-500
                        sm:border-y-[15px] sm:border-l-[25px] sm:mt-3 md:border-y-[12px]
                        lg:border-y-[27px] lg:border-l-[60px]">
                     </div>
                    </div>

                {/* profile card */}
                <div className=" z-10 absolute left-2 top-40 
                rounded-2xl size-25 bg-amber-50 flex flex-col justify-center items-center
                sm:size-35 sm:left-7 sm:rounded-3xl sm:top-45 md:left-8 md:top-75 md:size-45 md:rounded-4xl lg:size-45 lg:left-25 lg:top-78">
                     <div className="absolute -top-6 md:-top-10 ">
                        <img
                        src={boy}
                        alt="Profile"
                        className="w-10 h-10 rounded-full object-cover 
                        border-4 border-fuchsia-200 shadow-8xl bg-pink-400
                        sm:h-14 sm:w-14 md:h-18 md:w-18 "
                        />
                    </div>
                    <p className="font-bold text-gray-500 text-[8px]
                    sm:text-[10px] md:text-[12px]">New York</p>
                    <div className="flex flex-row space-x-2">
                        <p className="font-bold text-pink-500 text-[8px]
                        sm:text-[10px] md:text-[12px]">JOHN</p>
                        <p className="font-bold text-green-500 text-[8px]
                        sm:text-[10px] md:text-[12px]">CARTER</p>
                    </div>
                    <div className="flex flex-row space-x-2">
                        <p className="text-gray-500 text-[8px]
                        sm:text-[10px] md:text-[12px]">Near</p>
                        <p className="text-pink-500 font-bold text-[8px]
                        sm:text-[10px] md:text-[12px]">2.1</p>
                        <p className="text-gray-500 text-[8px]
                        sm:text-[10px] md:text-[12px]">Miles</p>
                    </div>
                    <p className="border rounded-2xl py-1 px-5 mt-2 
                    text-pink-500 border-gray-500 text-[8px]
                     font-bold sm:text-[10px] sm:mt-3 md:text-[12px] md:mt-5">Say Hello</p>
                </div>

                {/* transparent profile */}
                <div className="z-10 mr-7 mt-15 h-15 w-30 
                 bg-black/60 backdrop-blur-[1px]
                absolute right-0 flex flex-row items-center 
                 rounded-2xl p-3 sm:h-22 sm:w-50 sm:mr-15
                 md:h-25 md:w-70 md:mt-30 md:mr-5 lg:h-27 lg:w-85 lg:mr-25 lg:mt-40">
                    <img
                        src={boy}
                        alt="Profile"
                        className="w-8 h-8 rounded-full object-cover bg-pink-400
                        sm:h-14 sm:w-14 md:h-18 md:w-18"
                    />
                    <div className="flex flex-col space-y-2 ml-1 sm:space-y-3 sm:ml-3">
                        <span className="h-2 w-14 bg-gradient-to-l from-[rgba(223,219,219,0.8)] to-[rgba(180,177,177,0.8)] sm:w-24 md:w-40 rounded animate-pulse"></span>
                        <span className="h-2 w-14 bg-gradient-to-l from-[rgba(223,219,219,0.8)] to-[rgba(180,177,177,0.8)] sm:w-24 md:w-40 rounded animate-pulse"></span>
                        <span className="h-2 w-10 bg-gradient-to-l from-[rgba(223,219,219,0.8)] to-[rgba(90,89,89,0.8)] sm:w-15 md:w-25 rounded animate-pulse"></span>
                    </div>
                </div>
                <div class="absolute bottom-0 w-full flex justify-center h-35 
                rounded-t-[55%] bg-red-500 drop-shadow-[0_18px_8px_rgba(90,89,89,0.8)] 
                sm:h-40 md:h-55 lg:h-70"></div>

            </div>
        
            
            

        </section>
        <Content/>
        </>
    )
}