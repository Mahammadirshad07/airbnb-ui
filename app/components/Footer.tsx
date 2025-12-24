import { Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-12">
      <div className="max-w-[2520px] mx-auto xl:px-20 md:px-10 sm:px-2 px-4">
        
        {/* Links Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-y-10 px-4 py-12 text-sm text-gray-600">
          <div className="space-y-4">
            <h5 className="font-bold text-gray-900">Support</h5>
            <div className="flex flex-col space-y-3">
               <a href="#" className="hover:underline">Help Center</a>
               <a href="#" className="hover:underline">AirCover</a>
               <a href="#" className="hover:underline">Anti-discrimination</a>
               <a href="#" className="hover:underline">Disability support</a>
            </div>
          </div>
          <div className="space-y-4">
            <h5 className="font-bold text-gray-900">Hosting</h5>
            <div className="flex flex-col space-y-3">
               <a href="#" className="hover:underline">Airbnb your home</a>
               <a href="#" className="hover:underline">AirCover for Hosts</a>
               <a href="#" className="hover:underline">Hosting resources</a>
               <a href="#" className="hover:underline">Community forum</a>
            </div>
          </div>
          <div className="space-y-4">
            <h5 className="font-bold text-gray-900">Airbnb</h5>
            <div className="flex flex-col space-y-3">
               <a href="#" className="hover:underline">Newsroom</a>
               <a href="#" className="hover:underline">New features</a>
               <a href="#" className="hover:underline">Careers</a>
               <a href="#" className="hover:underline">Investors</a>
            </div>
          </div>
          <div className="space-y-4">
            <h5 className="font-bold text-gray-900">Community</h5>
             <div className="flex flex-col space-y-3">
               <a href="#" className="hover:underline">Airbnb.org: disaster relief</a>
               <a href="#" className="hover:underline">Combating discrimination</a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4">
           <div className="flex flex-wrap justify-center gap-2">
             <span>© 2025 Airbnb, Inc.</span>
             <span className="hidden md:inline">·</span>
             <a href="#" className="hover:underline">Privacy</a>
             <span className="hidden md:inline">·</span>
             <a href="#" className="hover:underline">Terms</a>
             <span className="hidden md:inline">·</span>
             <a href="#" className="hover:underline">Sitemap</a>
           </div>
           
           <div className="flex items-center gap-6 font-semibold text-gray-800">
             <div className="flex items-center gap-2 cursor-pointer hover:underline">
               <Globe size={16} />
               <span>English (US)</span>
             </div>
             <div className="cursor-pointer hover:underline">
               $ USD
             </div>
           </div>
        </div>
      </div>
    </footer>
  );
}
