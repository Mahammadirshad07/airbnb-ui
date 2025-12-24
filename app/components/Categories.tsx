'use client';

import { 
  Palmtree, Umbrella, Warehouse, Mountain, 
  Tent, Castle, Snowflake, Ticket, Coffee, 
  Waves, Anchor, LandPlot
} from 'lucide-react';
import { useState } from 'react';

// Define categories with Icons
const categories = [
  { label: 'Beach', icon: Palmtree },
  { label: 'Windmills', icon: Umbrella },
  { label: 'Modern', icon: Warehouse },
  { label: 'Countryside', icon: Mountain },
  { label: 'Pools', icon: Waves },
  { label: 'Islands', icon: Anchor },
  { label: 'Lake', icon: LandPlot },
  { label: 'Camping', icon: Tent },
  { label: 'Castles', icon: Castle },
  { label: 'Skiing', icon: Snowflake },
  { label: 'Iconic', icon: Ticket },
  { label: 'Bed & Breakfast', icon: Coffee },
];

export default function Categories() {
  const [selected, setSelected] = useState('Beach');

  return (
    <div className="pt-3 pb-4 flex items-center justify-between overflow-x-auto w-full sticky top-20 bg-white z-30 shadow-sm no-scrollbar px-4 md:px-10 xl:px-20">
      <div className="flex items-center gap-8 md:gap-12 min-w-max mx-auto">
        {categories.map((item) => (
          <div
            key={item.label}
            onClick={() => setSelected(item.label)}
            className={`
              flex flex-col items-center justify-center gap-2 p-2 border-b-2 hover:text-neutral-800 transition cursor-pointer min-w-[64px]
              ${selected === item.label ? 'border-neutral-800 text-neutral-800' : 'border-transparent text-neutral-500'}
            `}
          >
            <item.icon size={26} strokeWidth={selected === item.label ? 2.5 : 2} />
            <div className="font-medium text-xs whitespace-nowrap">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
