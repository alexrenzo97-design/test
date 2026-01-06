import React from 'react';
import { H1 } from '../ui/Typography';

export const Cover: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[800px] w-full overflow-hidden bg-gradient-to-br from-[#C4D2FF] via-[#B5B5FF] to-[#D6DFFF] flex flex-col items-center justify-center">
      
      {/* Central Blur Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[600px] md:h-[600px] bg-[#7C3AED] rounded-full blur-[100px] md:blur-[140px] opacity-40 mix-blend-multiply pointer-events-none"></div>

      <div className="relative z-10 text-center px-4">
        {/* Main Heading */}
        <h1 className="font-display text-5xl md:text-7xl font-bold text-[#1a1b4b]/90 mb-6 tracking-tight leading-[1.1]">
          Next-Gen Financial Infrastructure.<br/>
          <span className="text-[#1a1b4b]/70">Engineered for Growth.</span>
        </h1>
        
        {/* Proposal Badge */}
        <div className="mb-12 flex justify-center">
           <div className="bg-[#1e1b4b]/5 backdrop-blur-sm border border-[#1e1b4b]/10 text-[#1e1b4b] px-6 py-2 rounded-full text-sm font-medium tracking-wide">
              Strategic Investment <span className="font-bold">PROPOSAL</span>
           </div>
        </div>

        {/* Reliability Badge (Centered, purely informational) */}
        <div className="flex justify-center mt-8">
            <div className="bg-white text-black px-8 py-5 rounded-2xl shadow-xl flex items-center gap-4 select-none backdrop-blur-sm bg-white/90">
                <span className="text-4xl font-bold tracking-tighter text-alchemy-purple">10+</span>
                <span className="text-xs uppercase font-bold text-gray-500 text-left leading-tight">
                  Years of<br/>Market Leadership
                </span>
            </div>
        </div>
      </div>

      {/* Floating Glass Bubbles */}
      {/* VISION */}
      <div className="absolute top-[35%] left-[10%] md:left-[15%] w-24 h-24 md:w-28 md:h-28 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white font-bold text-xs tracking-widest shadow-lg animate-float">
        VISION
      </div>
      
      {/* GLOBAL */}
      <div className="absolute bottom-[25%] left-[15%] md:left-[22%] w-28 h-28 md:w-32 md:h-32 rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center text-white font-bold text-sm tracking-widest shadow-lg animate-float-delayed">
        GLOBAL
      </div>
      
      {/* SCALE */}
      <div className="absolute top-[40%] right-[10%] md:right-[20%] w-32 h-32 md:w-40 md:h-40 rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center text-white font-bold text-sm tracking-widest shadow-lg animate-float">
        SCALE
      </div>
      
      {/* GROWTH */}
      <div className="absolute bottom-[20%] right-[15%] w-24 h-24 md:w-28 md:h-28 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white font-bold text-xs tracking-widest shadow-lg animate-float-delayed">
        GROWTH
      </div>

    </section>
  );
};