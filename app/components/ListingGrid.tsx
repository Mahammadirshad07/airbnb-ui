'use client'; 

import { useState } from 'react';
import PropertyCard from './PropertyCard';
import PropertyModal from './PropertyModal';
import { Property } from '../data/properties';

export default function ListingGrid({ data }: { data: Property[] }) {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  return (
    <>
      {/* Just map the cards here, the grid layout is handled by the parent page */}
      {data.map((property) => (
        <PropertyCard 
          key={property.id} 
          property={property} 
          onClick={() => setSelectedProperty(property)} 
        />
      ))}

      <PropertyModal 
        property={selectedProperty} 
        isOpen={!!selectedProperty} 
        onClose={() => setSelectedProperty(null)} 
      />
    </>
  );
}
