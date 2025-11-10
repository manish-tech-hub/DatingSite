import React from "react";
import { NavLink } from "react-router-dom"; 
import { FaTimes,FaBars } from "react-icons/fa";
import Logo from "./assets/image/logo.png";
import { useState } from "react";

export function Navbar() {
        const [isOpen, setIsOpen] = useState(false)
        const NavClass=({isActive})=>
          isActive 
          ? "text-red-500 border-b-2 rounded-b-lg"
          :"hover:text-red-500 hover:border-b-2 rounded-b-lg";

        
  return (
    <nav className="bg-fuchsia-200 pt-4 pb-5">
      <div className="container mx-auto flex flex-row justify-between items-center">
        {/* Left: Logo */}
        <img src={Logo} alt="Logo" className="h-10" />

        {/* Right: NavLinks + Login */}
        <div className="flex items-center gap-3 lg:gap-6">
          <ul className="hidden lg:flex flex-row gap-6  text-black/80 text-lg">
            <NavLink to='/home' className={NavClass}>Home</NavLink>
            <NavLink to ='/features' className={NavClass}>Features</NavLink>
            <NavLink to='/shop' className={NavClass}>The Shop</NavLink>
            <NavLink to='/app' className={NavClass}>The App</NavLink>
            <NavLink to='/ambassadors' className={NavClass}>Ambassadors</NavLink>
            <NavLink to='/event' className={NavClass}>Event</NavLink>
            <NavLink to='/about' className={NavClass}>About</NavLink>
          </ul>
          <button className="bg-red-500 text-white px-3 py-1 md:px-10 md:py-3 rounded-md">
            Login
          </button>
          <div className="lg:hidden text-2xl cursor-pointer pr-5"
              onClick={()=>setIsOpen(true)}>
            <FaBars/>
          </div>
        </div>
      </div>
      <div className={`z-30 bg-gray-500 fixed top-0 left-0 w-[50%] h-screen transform transition-transform duration-200
        ${isOpen? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex justify-between p-6 text-2xl">
           <img src={Logo} alt="Logo" className="h-8" />
          <FaTimes className="hover:text-red-500"
          onClick={()=>{setIsOpen(false)}}/>
        </div>
        <ul className="flex flex-col gap-4 pl-10  [&>*]:hover:text-red-500 select-none ">
          <NavLink to='/home'>Home</NavLink>
            <NavLink>Features</NavLink>
            <NavLink>The Shop</NavLink>
            <NavLink>The App</NavLink>
            <NavLink to='ambassadors'>Ambassadors</NavLink>
            <NavLink to='event'>Event</NavLink>
            <NavLink to='/about'onClick={()=>setIsOpen(false)}>About</NavLink>
        </ul>

      </div>
    </nav>
  );
}
