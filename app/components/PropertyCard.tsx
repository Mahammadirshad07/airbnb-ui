import Image from 'next/image';
import { Star, Heart } from 'lucide-react';
import { Property } from '../data/properties';

interface PropertyCardProps {
  property: Property;
  onClick: () => void;
}

export default function PropertyCard({ property, onClick }: PropertyCardProps) {
  return (
    <div 
      onClick={onClick}
      className="group flex flex-col gap-3 w-full cursor-pointer bg-transparent"
    >
      {/* Image Container with Premium Interaction */}
      <div className="relative aspect-[20/19] w-full overflow-hidden rounded-xl bg-gray-100">
        <Image
          src={property.imageUrl}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          priority={property.id < 4} // Load first 4 images instantly
        />
        
        {/* Gradient Overlay for better icon visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <button className="absolute top-3 right-3 p-2 rounded-full hover:scale-110 transition active:scale-90 z-10">
          <Heart className="w-6 h-6 text-white fill-black/40 hover:fill-[#FF385C] hover:text-[#FF385C] transition-colors" strokeWidth={2} />
        </button>
        
        {/* "Guest Favorite" Badge (Simulated logic) */}
        {property.rating > 4.9 && (
           <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
             <span className="text-xs font-bold text-black">Guest favorite</span>
           </div>
        )}
      </div>

      {/* Info Section with precise typography */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-0.5">
          <h3 className="font-semibold text-[15px] text-[#222222] leading-tight truncate w-[200px]">
            {property.location}
          </h3>
          <p className="text-[#717171] text-[15px] font-normal leading-tight">
            {property.distance}
          </p>
          <p className="text-[#717171] text-[15px] font-normal leading-tight">
            {property.dates}
          </p>
          <div className="mt-1.5 flex items-baseline gap-1">
            <span className="font-semibold text-[#222222] text-[15px]">${property.price}</span>
            <span className="text-[#222222] font-normal text-[15px]">night</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1 text-[15px]">
          <Star className="w-3.5 h-3.5 fill-black text-black" />
          <span className="font-light text-[#222222]">{property.rating}</span>
        </div>
      </div>
    </div>
  );
}
