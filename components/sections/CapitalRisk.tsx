import React from 'react';
import { H2, Paragraph, H3 } from '../ui/Typography';

export const CapitalRisk: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          {/* Left Text Content */}
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-3 bg-[#F3F5FF] px-4 py-2 rounded-xl mb-6">
                 <div className="w-5 h-5 bg-alchemy-dark rounded-full flex items-center justify-center text-white text-[10px]">T</div>
                 <span className="font-bold text-alchemy-dark">Technology & Infrastructure</span>
            </div>
            
            <H2 className="!text-5xl md:!text-6xl leading-tight mb-8">
              Institutional-Grade<br />
              <span className="text-alchemy-dark">Execution Platforms.</span>
            </H2>
            
            <Paragraph className="mb-10 text-gray-500">
              Access global markets through our proprietary trading ecosystem. Engineered for high-frequency low-latency execution with built-in risk management protocols.
            </Paragraph>

            <div className="space-y-8">
               <div className="group">
                  <div className="flex items-center gap-3 mb-2">
                     <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                     <H3 className="!text-xl !mb-0 !font-bold">Multi-Asset Coverage</H3>
                  </div>
                  <p className="pl-8 text-gray-500 text-sm">Seamless access to Forex, Indices, Commodities, and Crypto assets from a single unified interface.</p>
               </div>

               <div className="w-full h-px bg-gray-100"></div>

               <div className="group">
                  <div className="flex items-center gap-3 mb-2">
                     <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                     <H3 className="!text-xl !mb-0 !font-bold">Real-Time Analytics</H3>
                  </div>
                  <p className="pl-8 text-gray-500 text-sm">Advanced charting packages and automated technical analysis tools integrated directly into the dashboard.</p>
               </div>
            </div>
          </div>

          {/* Right Graphic Content (Purple Gradient Card) */}
          <div className="lg:w-1/2 relative w-full">
              <div className="relative bg-gradient-to-b from-[#7F66FF] to-[#5438FF] rounded-[3rem] p-8 md:p-10 min-h-[600px] flex flex-col items-center justify-center text-center overflow-hidden shadow-2xl group">
                  {/* Background Glows */}
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-white/10 to-transparent opacity-30 mix-blend-overlay"></div>
                  
                  <div className="relative z-10 w-full flex flex-col items-center">
                      <div className="text-white mb-10">
                          <h3 className="text-3xl font-bold mb-2">Advanced Interface</h3>
                          <p className="text-white/80">Desktop & Mobile Sync</p>
                      </div>

                      {/* Platform Images Composition */}
                      <div className="relative w-full h-[350px] md:h-[400px] flex items-center justify-center">
                          
                          {/* 1. Desktop Grid (FixAPI) - Back Layer */}
                          <img 
                            src="https://alchemymarkets.com/eu/wp-content/themes/bathe-main/assets/images/platforms-section/fixapi.png" 
                            alt="Institutional Desktop Interface" 
                            className="absolute top-0 left-1/2 -translate-x-[60%] w-[70%] rounded-lg shadow-2xl opacity-60 scale-90 border border-white/20 transition-all duration-700 group-hover:opacity-80 group-hover:scale-95 group-hover:-translate-x-[65%] blur-[1px] group-hover:blur-0"
                            style={{ transformStyle: 'preserve-3d', transform: 'translateX(-60%) rotateY(5deg) scale(0.9)' }}
                          />

                          {/* 2. Main Group Image (Platforms) - Middle Layer */}
                          <img 
                            src="https://alchemymarkets.com/eu/wp-content/themes/bathe-main/assets/images/platforms-section/platforms.png" 
                            alt="Trading Platforms Ecosystem" 
                            className="absolute z-20 w-[90%] md:w-[80%] max-w-[450px] object-contain drop-shadow-2xl transform transition-transform duration-700 group-hover:scale-105 group-hover:-translate-y-2"
                          />

                          {/* 3. Mobile App (TradingView) - Front Layer */}
                          <img 
                            src="https://alchemymarkets.com/eu/wp-content/themes/bathe-main/assets/images/platforms-section/tradingview.png" 
                            alt="Mobile Trading App" 
                            className="absolute z-30 -bottom-5 -right-5 md:right-0 w-[35%] md:w-[30%] rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-[6px] border-[#1a1b4b] transform rotate-[-5deg] transition-all duration-700 group-hover:rotate-0 group-hover:scale-110 group-hover:translate-x-2"
                          />

                      </div>
                      
                      {/* Floating Badge (Execution Speed) */}
                       <div className="bg-white rounded-xl p-4 flex items-center gap-4 shadow-xl absolute -bottom-4 left-4 md:left-10 animate-float z-40">
                          <div className="w-10 h-10 rounded-full bg-alchemy-green/10 flex items-center justify-center text-alchemy-green">
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                          </div>
                          <div className="text-left">
                              <div className="text-xs text-gray-400">Execution</div>
                              <div className="font-bold text-alchemy-dark text-sm">&lt; 10ms</div>
                          </div>
                       </div>
                  </div>
              </div>
          </div>

        </div>
      </div>
    </section>
  );
};