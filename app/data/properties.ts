export interface Property {
  id: number;
  location: string;
  title: string;
  distance: string;
  dates: string;
  price: number;
  rating: number;
  imageUrl: string;
  images: string[];
  host: string;
}

export const properties: Property[] = [

  {
    id: 2,
    location: "Santorini, Greece",
    title: "Cycladic Cave House",
    distance: "2,500 kilometers away",
    dates: "Feb 10 - 15",
    price: 450,
    rating: 4.85,
    imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80"],
    host: "Nikos"
  },
  {
    id: 3,
    location: "Bali, Indonesia",
    title: "Bamboo Eco Cottage in Rice Fields",
    distance: "8,000 kilometers away",
    dates: "Mar 05 - 10",
    price: 120,
    rating: 4.92,
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1512918760532-3edbed7174ce?auto=format&fit=crop&w=800&q=80"],
    host: "Wayan"
  },
  {
    id: 4,
    location: "Kyoto, Japan",
    title: "Traditional Machiya House",
    distance: "5,400 kilometers away",
    dates: "Apr 01 - 06",
    price: 300,
    rating: 4.95,
    imageUrl: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80"],
    host: "Sakura"
  },
  {
    id: 5,
    location: "Lake Como, Italy",
    title: "Lakeside Villa with Private Dock",
    distance: "6,000 kilometers away",
    dates: "May 15 - 20",
    price: 950,
    rating: 4.99,
    imageUrl: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80"],
    host: "Marco"
  },
  

 
  
  {
    id: 10,
    location: "Queenstown, New Zealand",
    title: "Lakeview Alpine Lodge",
    distance: "11,000 kilometers away",
    dates: "Jul 01 - 08",
    price: 550,
    rating: 4.96,
    imageUrl: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80"],
    host: "Liam"
  },
  {
    id: 11,
    location: "Marrakech, Morocco",
    title: "Traditional Riad with Pool",
    distance: "6,500 kilometers away",
    dates: "Nov 05 - 10",
    price: 180,
    rating: 4.80,
    imageUrl: "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=800&q=80"],
    host: "Ahmed"
  },
  {
    id: 12,
    location: "Tulum, Mexico",
    title: "Jungle Villa with Private Cenote",
    distance: "3,000 kilometers away",
    dates: "Dec 01 - 06",
    price: 600,
    rating: 4.89,
    imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"],
    host: "Sofia"
  },
 
  {
    id: 14,
    location: "Bora Bora, French Polynesia",
    title: "Overwater Bungalow",
    distance: "9,500 kilometers away",
    dates: "Aug 01 - 07",
    price: 1200,
    rating: 4.99,
    imageUrl: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=800&q=80"],
    host: "Moana"
  },
  {
    id: 15,
    location: "Amalfi Coast, Italy",
    title: "Cliffside Villa with Lemon Grove",
    distance: "6,100 kilometers away",
    dates: "May 25 - 30",
    price: 850,
    rating: 4.91,
    imageUrl: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"],
    host: "Giovanni"
  },
  


  {
    id: 19,
    location: "Barcelona, Spain",
    title: "Modern Apartment in Eixample",
    distance: "5,700 kilometers away",
    dates: "Apr 10 - 15",
    price: 220,
    rating: 4.78,
    imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80"],
    host: "Maria"
  },
  {
    id: 20,
    location: "Reykjavik, Iceland",
    title: "Glass Cabin under Northern Lights",
    distance: "4,500 kilometers away",
    dates: "Dec 05 - 10",
    price: 350,
    rating: 4.88,
    imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"],
    host: "Bjorn"
  },
  {
    id: 21,
    location: "Vancouver, Canada",
    title: "Downtown Penthouse with Mountain View",
    distance: "1,200 kilometers away",
    dates: "Aug 15 - 20",
    price: 450,
    rating: 4.82,
    imageUrl: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80"],
    host: "Emily"
  },
  {
    id: 22,
    location: "Costa Rica",
    title: "Rainforest Treehouse",
    distance: "3,200 kilometers away",
    dates: "Jan 20 - 27",
    price: 180,
    rating: 4.95,
    imageUrl: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80"],
    host: "Carlos"
  },
  {
    id: 23,
    location: "Maldives",
    title: "Private Island Resort",
    distance: "8,100 kilometers away",
    dates: "Mar 10 - 17",
    price: 2500,
    rating: 4.99,
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"],
    host: "Amina"
  },
  {
    id: 24,
    location: "Seychelles",
    title: "Beachfront Villa with Granite Rocks",
    distance: "9,200 kilometers away",
    dates: "Oct 20 - 27",
    price: 900,
    rating: 4.92,
    imageUrl: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80"],
    host: "Jean"
  },
 
  {
    id: 26,
    location: "Tuscany, Italy",
    title: "Historic Farmhouse with Vineyard",
    distance: "6,200 kilometers away",
    dates: "Sep 20 - 25",
    price: 400,
    rating: 4.88,
    imageUrl: "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=800&q=80"],
    host: "Luca"
  },
  {
    id: 27,
    location: "Kyoto, Japan",
    title: "Modern Minimalist Home",
    distance: "5,400 kilometers away",
    dates: "May 10 - 15",
    price: 280,
    rating: 4.85,
    imageUrl: "https://images.unsplash.com/photo-1475855581690-80accde3ae2b?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1475855581690-80accde3ae2b?auto=format&fit=crop&w=800&q=80"],
    host: "Kenji"
  },

  {
    id: 29,
    location: "Cornwall, UK",
    title: "Seaside Cottage",
    distance: "5,500 kilometers away",
    dates: "Jul 15 - 20",
    price: 200,
    rating: 4.79,
    imageUrl: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=80"],
    host: "Oliver"
  },
  {
    id: 30,
    location: "Lisbon, Portugal",
    title: "Colorful Apartment in Alfama",
    distance: "5,300 kilometers away",
    dates: "Aug 20 - 25",
    price: 160,
    rating: 4.72,
    imageUrl: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80"],
    host: "Ines"
  }
];
