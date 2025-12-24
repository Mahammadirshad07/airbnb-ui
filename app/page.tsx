import Categories from './components/Categories';
import ListingGrid from './components/ListingGrid';
import { properties } from './data/properties';

export default function Home() {
  return (
    <main className="max-w-[2520px] mx-auto xl:px-20 md:px-10 sm:px-2 px-4">
      {/* 1. Category Bar (Sticky below Navbar) */}
      <Categories />
      
      {/* 2. Main Listing Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-8">
        {/* We pass the data here. In a real app, this would be fetched from an API */}
        <ListingGrid data={properties} />
      </div>
      
      {/* 3. Load More Trigger (Optional UI element) */}
      <div className="flex justify-center mt-12 mb-20">
        <div className="text-center">
          <h3 className="font-semibold text-lg mb-2 text-black">Continue exploring homes</h3>
          <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-neutral-800 transition">
            Show more
          </button>
        </div>
      </div>
    </main>
  );
}
