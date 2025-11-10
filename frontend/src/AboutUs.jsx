import React from "react";
import image from './assets/image/happy.png'
import image2 from './assets/image/love.png'
import cute from './assets/image/cute.jpg'
import cute1 from './assets/image/cute1.jpg'


export function AboutUs(){
    return(
        <div>
            <div className="relative w-full h-[600px] md:h-[650px] bg-[url('./assets/image/about.png')] bg-cover bg-center">
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#FF586200_20%,#76CABBB0_79%)]"></div>
                <div className="absolute bottom-0 left-0 sm:left-0 md:left-1/6 md:right-1/6 z-10 text-white text-2xl sm:text-4xl md:text-5xl font-bold pb-8 text-center">
                    <h1>About Us</h1>
                    <p className="text-xl sm:text-1xl md:text-2xl font-normal">Our ambassadors help faster genuine connections within their communities. 
                        Join our mission to build a safe, engaging, and respectful dating experience 
                        where relationships thrive with trust, mutual values, and connections. 
                        Lead the way in shaping a new era of dating through events, social impact, 
                        and real engagement.</p>
                </div>
            </div>
            <div className="bg-pink-300 p-6 ">
                <div className=" flex flex-col justify-between items-center gap-6">
                    <h1 className="font-bold text-xl md:text-2xl lg:text-3xl">Real Connections, Real You!</h1>
                    <p className="max-w-md text-sm md:text-lg ">We believe dating should be fun,safe,and Meaningful
                        our app is designed real connections with feature Like </p>
                        <img src={image} alt="romantic image"/>
                </div>
                <div className="relative flex flex-col md:flex-row gap-24 mx-auto pt-12 pb-42 lg:ml-6">
                    <div >
                        <h1 className="font-bold text-xl md:text-2xl lg:text-3xl">
                            Our Mission
                        </h1>
                        <p className="max-w-md text-sm md:text-lg">
                            At valvet we make dating safe, real, and meaningful. Our
                            goal is to help people buildgenuine connections through varified profiles
                            smart matchings, and shared interest no random swiping-just real relationships 
                            that lasts 
                        </p>
                    </div>
                    <div className="p-4 bg-white ">
                        <img src={image2} alt=""  />
                    </div>
                    <div className="absolute z-10 bg-white left-95 bottom-16 rounded-2xl rotate-26">
                        <img src={cute} alt="" className="h-68 w-60 px-4 pt-4" />
                        <p className="font-bold text-center text-sm pb-2">Meaningful Moments</p>
                    </div>
                    <div className="absolute z-10 bg-white left-3/4 bottom-16 rounded-2xl -rotate-26">
                        <img src={cute} alt="" className="h-68 w-60 px-4 pt-4" />
                        <p className="font-bold text-center text-sm pb-2">Meaningful Moments</p>
                    </div>
                </div>

            </div>
        </div>
    )
}