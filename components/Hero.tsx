
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-8 md:px-24 select-none text-center">
      <div className="max-w-5xl animate-in fade-in zoom-in-95 duration-1000">
        {/* Top Logo Badge */}
        <div className="flex items-center justify-center gap-2 mb-12 opacity-80">
           <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 20H22L12 2Z" fill="#4285F4"/>
           </svg>
           <span className="font-bold text-lg tracking-tight">Google <span className="font-medium text-gray-500">Antigravity</span></span>
        </div>

        <h1 className="text-5xl md:text-8xl font-medium text-gray-900 mb-12 leading-[1.1] tracking-tight max-w-4xl mx-auto">
          Experience liftoff with the next-generation <span className="bg-[#4285F4] text-white px-4 py-1 inline-block">on IDE</span>
        </h1>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="flex items-center gap-3 px-8 py-4 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-all shadow-lg text-sm">
             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M0 3.449L9.75 2.1v9.451H0V3.449zM0 12.451h9.75v9.451L0 20.551v-8.1zM10.712 1.972L24 0v11.551h-13.288V1.972zM10.712 12.451H24V24l-13.288-1.972V12.451z"/></svg>
            <span>Download for Windows</span>
          </button>
          <button className="px-8 py-4 bg-gray-100 text-gray-700 border border-transparent hover:border-gray-300 rounded-full font-bold transition-all text-sm">
            Explore use cases
          </button>
        </div>
      </div>
      
      {/* Decorative dots in corners */}
      <div className="absolute top-1/4 left-10 w-1 h-1 bg-blue-500 rounded-full"></div>
      <div className="absolute top-1/3 right-20 w-1.5 h-1.5 bg-red-400 rounded-full"></div>
      <div className="absolute bottom-1/4 left-1/4 w-1 h-1 bg-yellow-400 rounded-full"></div>
    </div>
  );
};

export default Hero;
