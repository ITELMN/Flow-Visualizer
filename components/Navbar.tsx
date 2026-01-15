
import React from 'react';
import { Download, ChevronDown } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 text-gray-800 bg-white/70 backdrop-blur-md">
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-2 group cursor-pointer">
           <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 20H22L12 2Z" fill="#4285F4" fillOpacity="0.8"/>
           </svg>
           <div className="flex items-center font-medium text-[15px] tracking-tight">
             <span className="text-gray-900 font-bold mr-1">Google</span>
             <span className="text-gray-600">Antigravity</span>
           </div>
        </div>
        
        <div className="hidden md:flex items-center gap-6 text-[13px] font-medium text-gray-600">
          <a href="#" className="hover:text-black transition-colors">Product</a>
          <div className="flex items-center gap-1 cursor-pointer hover:text-black transition-colors">
            <span>Use Cases</span>
            <ChevronDown size={14} strokeWidth={3} />
          </div>
          <a href="#" className="hover:text-black transition-colors">Pricing</a>
          <a href="#" className="hover:text-black transition-colors">Blog</a>
          <div className="flex items-center gap-1 cursor-pointer hover:text-black transition-colors">
            <span>Resources</span>
            <ChevronDown size={14} strokeWidth={3} />
          </div>
        </div>
      </div>

      <button className="flex items-center gap-2 px-5 py-2 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-all text-xs">
        <span>Download</span>
        <Download size={14} />
      </button>
    </nav>
  );
};

export default Navbar;
