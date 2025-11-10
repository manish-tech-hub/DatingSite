import React from "react";
import { FaInstagram, FaTwitter, FaFacebook,FaYoutube,FaTiktok, FaGooglePlay, FaApple } from "react-icons/fa";
import handshake from "./assets/image/handshake.png";

export function Footer(){
    return(
        <>
        <div
                className="relative w-full h-[320px] bg-center bg-cover pb-25"
                style={{ backgroundImage: `url(${handshake})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-red-50/10 to-red-600/50"></div>
        
                <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6 w-full max-w-5xl">
                    <div className="flex flex-col sm:flex-row sm:space-x-4 w-full sm:w-auto">
                      <input
                        className="rounded-[8px] bg-amber-50 px-4 py-2 text-black w-full sm:w-[250px] mb-3 mt-15 sm:mt-0 sm:mb-0"
                        type="text"
                        placeholder="Search..."
                      />
                      <button className="rounded-[8px] bg-red-600 text-white px-6 py-2">
                        Sign In
                      </button>
                    </div>
        
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <a
                        href="#"
                        className="flex items-center gap-2 bg-black px-3 py-2 rounded-lg"
                      >
                        <FaGooglePlay className="text-2xl" />
                        <div className="flex flex-col text-left leading-tight">
                          <span className="text-[10px]">GET IT ON</span>
                          <span className="text-sm font-semibold">Google Play</span>
                        </div>
                      </a>
                      <a
                        href="#"
                        className="flex items-center gap-2 bg-black px-3 py-2 rounded-lg"
                      >
                        <FaApple className="text-2xl" />
                        <div className="flex flex-col text-left leading-tight">
                          <span className="text-[10px]">Download on the</span>
                          <span className="text-sm font-semibold">App Store</span>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
        <div className=" mx-12 my-12 ">
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-16">
                <div className=" flex flex-col justify-center items-center">
                    <h1 className="font-bold text-2xl">
                        LOGO Here
                    </h1>
                    <p>
                        We offer a complete suit of dating app development
                        services design to bring your versions to life. from intuative
                        UI/UX design and Ai driven matchmaking to secure backend devlopment and post-launch
                        support our team has the skills and experiance to create an app
                        that connect hearts and drive the success.
                     </p>
                </div>
                <div className="flex flex-col gap-2">
                    <h1 className="text-red-500 font-bold text-2xl">Other Pages</h1>
                    <a>Privacy</a>
                    <a>Policy</a>
                    <a>Consumer Health Data Privacy</a>
                    <a>Provision</a>
                    <a>Cookie Policy</a>
                    <a>Inactual Property</a>
                </div>
                <div className="flex flex-col gap-2">
                    <h1 className="text-red-500 font-bold text-2xl">Quick Links</h1>
                    <a>Carrer Portal</a>
                    <a>Technology Blog</a>
                    <a>Provision</a>
                    <a>Cookie Policy</a>
                    <a>Inactual Property</a>
                </div>
                <div className="flex flex-col gap-2">
                    <h1 className="text-red-500 font-bold text-2xl">Social</h1>
                    <div className="flex flex-row gap-3 text-3xl">
                        <FaInstagram/>
                        <FaTwitter/>
                        <FaFacebook/>
                        <FaYoutube/>
                        <FaTiktok/>
                    </div>
                </div>
                <div>
                    <p>FAQ</p>
                    <p>Events</p>
                    <p>Contact Us</p>
                    <p>Guidelines</p>
                    <p>Promo Code</p>
                </div>
                <div className="col-span-1 md:col-span-full justify-start text-center font-bold">
                        © 2025 Your Company. All rights reserved.
                </div>
            </div>

        </div>
        </>
    )
}
