'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { X, Star, Share, Heart, ShieldCheck, CheckCircle2, Grip } from 'lucide-react';
import { Property } from '../data/properties';

interface PropertyModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function PropertyModal({ property, isOpen, onClose }: PropertyModalProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [content, setContent] = useState<Property | null>(null);
  
  // Sync Content
  useEffect(() => {
    if (isOpen && property) {
      setContent(property);
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
    } else {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setContent(null);
      }, 300);
      document.body.style.overflow = 'auto';
      return () => clearTimeout(timer);
    }
  }, [isOpen, property]);

  // Handle Escape Key
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleKeyDown]);

  if (!isVisible && !isOpen) return null;
  if (!content) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
        isOpen ? 'bg-black/40 backdrop-blur-sm opacity-100' : 'bg-transparent opacity-0 pointer-events-none'
      }`}
      onClick={onClose}
    >
      <div 
        className={`
          bg-white w-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl relative flex flex-col overflow-hidden 
          transition-all duration-300 ease-out transform
          ${isOpen ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-8 opacity-0'}
        `}
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Sticky Header */}
        <div className="flex justify-between items-center px-5 py-3 border-b border-gray-100 bg-white sticky top-0 z-20">
          <button 
            onClick={onClose} 
            className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-800" />
          </button>
          <div className="flex gap-2">
             <button className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg text-sm font-semibold underline decoration-1 underline-offset-2">
               <Share className="w-4 h-4" /> Share
             </button>
             <button className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg text-sm font-semibold underline decoration-1 underline-offset-2">
               <Heart className="w-4 h-4" /> Save
             </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-white custom-scrollbar">
          <div className="max-w-5xl mx-auto p-6">
            
            {/* Title Block - Compact */}
            <div className="mb-5">
              <h1 className="text-2xl font-bold text-[#222222] mb-1 leading-tight">
                {content.title}
              </h1>
              <div className="flex items-center gap-2 text-sm text-[#222222]">
                 <span className="flex items-center gap-1 font-medium">
                   <Star className="w-4 h-4 fill-black" /> {content.rating}
                 </span>
                 <span className="text-gray-400">·</span>
                 <span className="font-medium underline cursor-pointer hover:text-gray-600">
                   {content.location}
                 </span>
              </div>
            </div>

            {/* Compact Image Grid (Fixed Height) */}
            <div className="relative rounded-xl overflow-hidden mb-8 h-[250px] sm:h-[320px] md:h-[380px]">
                <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-2 h-full">
                    {/* Main Image - Takes half width */}
                    <div className="md:col-span-2 md:row-span-2 relative h-full bg-gray-200">
                        <Image src={content.imageUrl} alt="Main" fill className="object-cover hover:opacity-95 transition" priority />
                    </div>
                    
                    {/* Smaller Images */}
                    <div className="hidden md:block relative h-full bg-gray-200">
                        <Image src={content.images[0] || content.imageUrl} alt="2" fill className="object-cover hover:opacity-95 transition" />
                    </div>
                    <div className="hidden md:block relative h-full bg-gray-200">
                        <Image src={content.images[1] || content.imageUrl} alt="3" fill className="object-cover hover:opacity-95 transition" />
                    </div>
                    <div className="hidden md:block relative h-full bg-gray-200">
                        <Image src={content.images[2] || content.imageUrl} alt="4" fill className="object-cover hover:opacity-95 transition" />
                    </div>
                    <div className="hidden md:block relative h-full bg-gray-200">
                        <Image src={content.images[3] || content.imageUrl} alt="5" fill className="object-cover hover:opacity-95 transition" />
                    </div>
                </div>

                {/* "Show All Photos" Button - High Contrast */}
                <button className="absolute bottom-4 right-4 bg-white border border-gray-800 text-black px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-gray-100 transition shadow-sm flex items-center gap-2">
                    <Grip className="w-4 h-4" /> Show all photos
                </button>
            </div>

            {/* Split Layout: Details & Booking */}
            <div className="grid grid-cols-1 md:grid-cols-[1.8fr_1fr] gap-10 md:gap-16 relative">
              
              {/* Left Column: Info */}
              <div className="space-y-6">
                 {/* Host Row */}
                 <div className="flex justify-between items-center border-b border-gray-200 pb-6">
                    <div>
                      <h2 className="text-lg font-semibold text-[#222222]">Hosted by {content.host}</h2>
                      <p className="text-gray-500 text-sm">Superhost · 4 years hosting</p>
                    </div>
                    {/* <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gray-200">
                      <Image 
                        src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${content.host}`} 
                        alt={content.host} 
                        fill 
                        className="object-cover"
                      />
                    </div> */}
                 </div>
                 
                 {/* Features - Compact */}
                 <div className="space-y-4 border-b border-gray-200 pb-6">
                    <div className="flex gap-4 items-start">
                      <ShieldCheck className="w-5 h-5 text-[#222222] mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-[#222222] text-[15px]">Self check-in</h3>
                        <p className="text-gray-500 text-sm">Check yourself in with the keypad.</p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start">
                      <CheckCircle2 className="w-5 h-5 text-[#222222] mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-[#222222] text-[15px]">Great location</h3>
                        <p className="text-gray-500 text-sm">95% of guests rated this location 5 stars.</p>
                      </div>
                    </div>
                 </div>

                 {/* Description */}
                 <div className="pb-6">
                   <p className="text-[#222222] leading-7 text-[15px]">
                     Escape to this stunning property in <span className="font-semibold">{content.location}</span>. 
                     Featuring modern amenities, breathtaking views, and a prime location, 
                     it is the perfect destination for your next getaway. 
                   </p>
                   <button className="mt-3 font-semibold underline flex items-center gap-1 text-[#222222] hover:text-black">
                     Show more <span className="text-lg">›</span>
                   </button>
                 </div>
              </div>

              {/* Right Column: Booking Widget */}
              <div className="relative">
                <div className="sticky top-10 border border-gray-200 rounded-xl p-5 shadow-[0_6px_16px_rgba(0,0,0,0.12)] bg-white">
                  <div className="flex justify-between items-end mb-5">
                     <div>
                       <span className="text-xl font-bold text-[#222222]">${content.price}</span>
                       <span className="text-gray-600 font-normal text-sm"> night</span>
                     </div>
                  </div>

                  {/* Date/Guest Picker Simulation */}
                  <div className="border border-gray-400 rounded-lg overflow-hidden flex flex-col mb-4">
                    <div className="flex border-b border-gray-400">
                       <div className="flex-1 p-2.5 border-r border-gray-400">
                         <div className="text-[10px] font-bold uppercase text-gray-800">Check-in</div>
                         <div className="text-xs text-gray-600">{content.dates.split('-')[0]}</div>
                       </div>
                       <div className="flex-1 p-2.5">
                         <div className="text-[10px] font-bold uppercase text-gray-800">Check-out</div>
                         <div className="text-xs text-gray-600">{content.dates.split('-')[1]}</div>
                       </div>
                    </div>
                    <div className="p-2.5">
                      <div className="text-[10px] font-bold uppercase text-gray-800">Guests</div>
                      <div className="text-xs text-gray-600">1 guest</div>
                    </div>
                  </div>

                  {/* RESERVE BUTTON - FIXED VISIBILITY */}
                  <button className="w-full bg-[#FF385C] hover:bg-[#D90B3E] text-white text-[16px] font-bold py-3.5 rounded-lg transition active:scale-[0.98]">
                    Reserve
                  </button>
                  
                  <p className="text-center text-gray-500 text-xs mt-3">You won't be charged yet</p>
                  
                  <div className="mt-4 pt-3 border-t flex justify-between text-gray-600 text-sm">
                     <span className="underline">Total before taxes</span>
                     <span className="font-semibold text-black">${content.price * 5}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
