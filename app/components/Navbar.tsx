'use client';

import { Search, Globe, Menu, UserCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white z-40 border-b border-gray-200 h-20 shadow-sm">
      <div className="max-w-[2520px] mx-auto xl:px-20 md:px-10 sm:px-2 px-4 h-full flex items-center justify-between gap-3 md:gap-0">
        
        {/* 1. Logo Section */}
        <Link href="/" className="hidden md:flex items-center gap-1 cursor-pointer">
           {/* Airbnb Logo - Using the official SVG */}
           <div className="relative h-8 w-8 block">
             <Image 
               src="https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg" 
               alt="Airbnb Logo" 
               fill
               className="object-contain"
             />
           </div>
           {/* Brand Name - Explicit color to avoid white text issue */}
           <span className="text-[#FF385C] font-bold text-xl tracking-tight hidden lg:block">
             airbnb
           </span>
        </Link>

        {/* 2. Search Pill - The Core Navigation */}
        <div className="border border-gray-300 w-full md:w-auto py-2.5 rounded-full shadow-sm hover:shadow-md transition cursor-pointer bg-white">
          <div className="flex flex-row items-center justify-between pl-6 pr-2">
            
            {/* 'Anywhere' - Force Black Text */}
            <div className="text-sm font-semibold px-6 border-r border-gray-300 truncate text-[#222222] hidden sm:block">
              Anywhere
            </div>
            
            {/* 'Any week' - Force Black Text */}
            <div className="text-sm font-semibold px-6 border-r border-gray-300 text-[#222222] hidden sm:block">
              Any week
            </div>
            
            {/* 'Add guests' + Search Icon */}
            <div className="text-sm pl-6 pr-2 flex flex-row items-center gap-3">
              <div className="hidden sm:block text-gray-500 font-normal">Add guests</div>
              <div className="p-2.5 bg-[#FF385C] rounded-full text-white">
                <Search size={16} strokeWidth={3} />
              </div>
            </div>

          </div>
        </div>

        {/* 3. User Menu (Right Side) */}
        <div className="relative hidden md:flex flex-row items-center gap-1">
          {/* 'Airbnb your home' Link */}
          <div className="text-sm font-semibold py-3 px-4 rounded-full hover:bg-gray-100 transition cursor-pointer text-[#222222]">
            Airbnb your home
          </div>
          
          {/* Globe Icon */}
          <div className="p-3 hover:bg-gray-100 rounded-full cursor-pointer text-[#222222]">
            <Globe size={18} />
          </div>
          
          {/* User Dropdown Button */}
          <div className="p-4 md:py-1 md:px-2 border border-gray-300 flex flex-row items-center gap-3 rounded-full cursor-pointer hover:shadow-md transition bg-white ml-2">
            <Menu size={18} className="text-[#222222]" />
            <div className="hidden md:block">
              {/* Ensure this icon is visible gray, not white */}
              <UserCircle size={30} className="text-gray-500 fill-gray-500" />
            </div>
          </div>
        </div>

      </div>
    </nav>
  );
}
