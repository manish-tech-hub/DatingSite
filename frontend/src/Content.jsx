import React from "react";
import girl from'./assets/image/girl2.png'
import image1 from "./assets/image/boygirl1.png"
import image2 from "./assets/image/boygirl2.png"
import image3 from "./assets/image/boygirl3.png"
import girl3 from "./assets/image/girl3.png"
import iphone from "./assets/image/iphone.png"
import { DropDown } from "./F&QDropDown";
import FrontCardCarousel from "./CardSlider";

export function Content(){
    return (
        <div className="overflow-hidden">
            <div className="h-75 lg:h-90  bg-pink-200 flex flex-row  mx-auto">
                <div className=" w-[60%] sm:w-[70%] ">
                    <h1 className=" text-sm m-4 sm:text-2xl l lg:text-3xl lg:m-6 font-bold text-black/80">Rise Your Standards Date With Confidence Because you Deserve Better</h1>
                    <p className="ml-4 text-[12px] m-2 sm:text-md md:text-lg lg:m-5 lg:text-xl text-black/80">💬 no fake profile no random messeges ust meaningful connection
                        with verified people discover a smarter way to meet like minded
                        singles today!
                    </p>
                    <button className="ml-4 p-2 mt-5 sm:mt-2 md:mt-5 lg:ml-5 bg-red-500 text-white rounded-xl lg:p-3 lg:mt-7">DISCOVER MORE</button>
                </div>
                <div className="w-[60%] sm:w-[30%] ">
                    <img className="w-[90%] h-[90%] object-cover pt-5"src={girl}/>
                </div>
            
            </div>
            <div className="px-5 md:px-10 lg:px-20">
                <div className=" grid grid-cols-1 sm:grid-cols-3 gap-3 h-auto w-full   ">
                    <div class="col-span-1 sm:col-span-3 text-2xl md:text-4xl font-bold text-center pt-5 text-black/80">MORE THAN JUST MATCH</div>
                        <div className="flex flex-col  justify-start items-center text-center font-bold text-black/80 text-[14px] sm:text-sm">
                            <img className=" w-65"src={image3}/>
                            <h1 className=" pt-3 pb-2 text-[22px] font-bold text-black/80 text-sm sm:text-xl">Find Love With</h1>
                            <p>Connect with like-minded</p>
                            <p>people and building meaningful</p>   
                            <p>Relationship. No fake profile </p>    
                            <p className="pb-5">only real connection.</p>    
                            
                        </div>

                    <div className="flex flex-col  justify-start items-center text-center font-bold text-black/80 text-[14px] sm:text-sm">
                            <img className=" w-65" src={image1}/>
                            <h1 className=" pt-3 pb-2 text-[22px] font-bold text-black/80 text-sm sm:text-xl " >MEET NEW FRIENDS</h1>
                            <p>Looking for  friend? Match</p> 
                            <p>with people who share your</p>     
                            <p>interests and make</p>     
                            <p className="pb-5"> friendships that last</p>   
                            
                    </div>
                    <div className="flex flex-col  justify-start items-center text-center font-bold text-black/80 text-[14px] sm:text-sm">
                        <img className="w-65" src={image2}/>
                        <h1 className="pt-3 pb-2 text-[22px] font-bold text-black/80 text-sm sm:text-xl">NETWORK & GROW</h1>
                        <p>expand your circle, find</p> 
                        <p>mentors, and connect with </p>    
                        <p>professions in your industry</p>    

                    </div>

                </div>
            </div>

            {/* anothe--------- */}
            <div className="h-75 lg:h-90  bg-pink-200 flex flex-row  mt-8">
                <div className="w-[60%] sm:w-[30%] ">
                <img className="w-[90%] h-[90%] object-cover pt-5 ml-5  "src={girl3}/>
            </div>
            <div className=" w-[60%] sm:w-[70%]  ">
                <h1 className="text-sm p-4 sm:text-2xl l lg:text-3xl lg:m-6 font-bold text-black/80">Rise Your Standards Date With Confidence Because you Deserve Better</h1>
                <p className="ml-4 text-[12px] m-2 sm:text-md md:text-lg lg:pl-6 lg:text-xl text-black/80">No fake profile no random messeges just meaningful 
                    connection and real relationships
                    with verified people discover a smarter way to meet like minded
                    singles today!
                </p>
                <button className="ml-4 p-2 mt- sm:mt-2 md:mt-5 lg:ml-5 bg-red-500 text-white rounded-xl lg:p-3 lg:mt-7">GET STARTED</button>
            </div>  
        </div>
            <div className=" relative px-5 md:px-10 lg:px-20">
                <div className="grid grid-cols-1 sm:grid-cols-3 h-auto w-full sm:gap-12 lg:gap-3">
                    <div className=" font-bold text-center text-4xl p-10 col-span-1 sm:col-span-3">HOW IT WORKS</div>
                    <div className="flex flex-col justify-start items-center text-center font-bold text-black/80 text-[14px] sm:text-[15px]">
                        <div className="relative bg-red-500 h-60 w-60 rounded-tr-[4rem] rounded-bl-[4rem] ">
                            <img className="absolute -top-13 left-17  " src={iphone}/>
                        </div>
                        <h1 className="font-bold pt-5 text-[22px] text-black/80 text-sm sm:text-xl">CREATE AN ACCOUNT </h1>
                        <p>Sing up to face  </p>
                        <p>verification & admin  </p>
                        <p>approval to ensure  </p>
                        <p className=" pb-10 ">real users </p>
                    </div>
                    <div className="flex flex-col justify-start items-center text-center font-bold text-black/80 text-[14px] sm:text-[15px]">
                        <div className=" relative bg-red-500 h-60 w-60 rounded-tr-[4rem] rounded-bl-[4rem]">
                            <img className="absolute -top-13 left-17  " src={iphone}/>
                        </div>
                        <h1 className="font-bold pt-5 text-[22px] text-black/80 text-sm sm:text-xl">FINd MATCHES BASED ON INTEREST </h1>
                        <p>Like profile and see </p>
                        <p>your shared interest</p>
                        <p>percentage before </p>
                        <p className="pb-10"> connecting </p>
                    </div>
                    <div className="flex flex-col justify-start items-center text-center font-bold text-black/80 text-[14px] sm:text-[15px]">
                        <div className="relative bg-red-500 h-60 w-60 rounded-tr-[4rem] rounded-bl-[4rem]">
                            <img className="absolute -top-13 left-17  " src={iphone}/>
                        </div>
                        <h1 className="font-bold pt-5 text-[22px] text-black/80 text-sm sm:text-xl">CONNECT AND BUILDS REAL BOND </h1>
                        <p>No random DMs! only </p>
                        <p>mutual matches can</p>    
                        <p>interact for safer </p>  
                        <p className="pb-10">experiance</p>     
                    </div>
                </div>
            </div>
            <FrontCardCarousel/>
            <DropDown/>

        </div>
    )
}