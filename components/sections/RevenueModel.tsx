import React from 'react';
import { H2, Paragraph } from '../ui/Typography';

export const RevenueModel: React.FC = () => {
  return (
    <section className="py-24 bg-alchemy-soft">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <H2 className="!text-5xl md:!text-6xl mb-6">
            Proven <span className="text-alchemy-purple">Revenue Models</span>
          </H2>
          <Paragraph>
             Revenue is earned per executed transaction. Independent of market direction. Volume-driven with conservative controls.
          </Paragraph>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Card 01 - Revenue Sources */}
          <div className="bg-white rounded-[3rem] p-10 md:p-12 relative overflow-hidden shadow-card hover:shadow-float transition-all duration-500 group">
            {/* Background Number */}
            <div className="absolute top-0 right-10 text-[180px] font-bold text-[#F3F5FF] leading-none select-none group-hover:text-[#EEF2FF] transition-colors">
              01
            </div>
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="mb-auto">
                 <h3 className="text-4xl font-bold text-alchemy-dark mb-4">Revenue Sources</h3>
                 <p className="text-gray-500 text-lg mb-8 max-w-md">Core income streams derived from operational activity and transaction fees.</p>
                 
                 <ul className="space-y-4 mb-8 bg-gray-50 p-6 rounded-2xl border border-gray-100 w-fit">
                    <li className="flex items-center gap-3 font-semibold text-gray-700">
                        <span className="w-2 h-2 rounded-full bg-alchemy-purple"></span>
                        Execution-based fees
                    </li>
                    <li className="flex items-center gap-3 font-semibold text-gray-700">
                        <span className="w-2 h-2 rounded-full bg-alchemy-purple"></span>
                        Pricing mark-ups
                    </li>
                    <li className="flex items-center gap-3 font-semibold text-gray-700">
                        <span className="w-2 h-2 rounded-full bg-alchemy-purple"></span>
                        Risk controls
                    </li>
                 </ul>
              </div>

              {/* Image Representation */}
              <div className="mt-8 flex justify-center">
                 <img 
                   src="https://alchemymarkets.com/eu/wp-content/themes/bathe-main/assets/images/copier.png" 
                   alt="Revenue Chart" 
                   className="w-full max-w-[300px] transform group-hover:scale-105 transition-transform duration-500 drop-shadow-2xl grayscale-[20%]"
                 />
              </div>
            </div>
          </div>

          {/* Card 02 - Unit Economics */}
          <div className="bg-white rounded-[3rem] p-10 md:p-12 relative overflow-hidden shadow-card hover:shadow-float transition-all duration-500 group">
            {/* Background Number */}
            <div className="absolute top-0 right-10 text-[180px] font-bold text-[#F3F5FF] leading-none select-none group-hover:text-[#EEF2FF] transition-colors">
              02
            </div>
            
            <div className="relative z-10 flex flex-col h-full">
               <div className="mb-auto">
                 <h3 className="text-4xl font-bold text-alchemy-dark mb-4">Unit Economics</h3>
                 <p className="text-gray-500 text-lg mb-8 max-w-md">Illustrative performance based on current projections and market analysis.</p>
                 
                 <div className="bg-gradient-to-br from-[#2c2f48] to-[#0B0F19] rounded-3xl p-6 text-white shadow-2xl mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-alchemy-purple/20 blur-3xl rounded-full"></div>
                    <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
                       <span className="text-gray-400">Daily Trade Units</span>
                       <span className="text-xl font-bold">~1,000</span>
                    </div>
                    <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
                       <span className="text-gray-400">Avg. Revenue / Unit</span>
                       <span className="text-xl font-bold">USD 8–10</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-gray-400">Est. Monthly</span>
                       <span className="text-xl font-bold text-alchemy-green">USD 200k</span>
                    </div>
                 </div>
              </div>

              {/* Image Representation */}
              <div className="mt-8 flex justify-center">
                 <img 
                   src="https://alchemymarkets.com/eu/wp-content/themes/bathe-main/assets/images/strategy-provider.png" 
                   alt="Economics" 
                   className="w-full max-w-[300px] transform group-hover:scale-105 transition-transform duration-500 drop-shadow-2xl grayscale-[20%]"
                 />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};