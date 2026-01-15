
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AntigravityBackground from './components/AntigravityBackground';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-white overflow-hidden selection:bg-blue-100 selection:text-blue-900">
      {/* Interactive Background */}
      <AntigravityBackground />
      
      {/* Content Layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Hero />
        </main>
      </div>

      {/* Right Side Controls/Status (as seen in screenshot) */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
        <div className="p-2 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-100 shadow-sm cursor-pointer hover:bg-gray-50">
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"/></svg>
        </div>
        <div className="p-2 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-100 shadow-sm cursor-pointer hover:bg-gray-50">
          <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
        </div>
        <div className="p-2 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-100 shadow-sm cursor-pointer hover:bg-gray-50">
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
        </div>
      </div>
    </div>
  );
};

export default App;
