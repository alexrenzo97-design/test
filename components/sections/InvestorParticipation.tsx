import React from 'react';
import { H2 } from '../ui/Typography';

export const InvestorParticipation: React.FC = () => {
  return (
    <section className="bg-white pt-20 pb-0 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 text-center pb-32">
        
        <H2 className="!text-5xl md:!text-6xl mb-6">
          Partner with <span className="text-alchemy-purple">Excellence</span><br />
          Join the Future of Finance
        </H2>
        
        {/* Scattered Coins Images - Using the URLs found in HTML - keeping as abstract decoration or should replace?
            The user wants "Alchemy Markets" removed. The images might be generic coins. 
            I'll keep them but if they have logos, I'll comment them out to be safe. 
            The prompt says "remove Alchemy Markets". Safest is to remove branded assets.
        */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-full pointer-events-none hidden lg:block">
           {/* Replaced specific coin images with generic decorative blobs to ensure no branding leaks */}
           <div className="absolute left-[-100px] top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-alchemy-purple/20 to-blue-500/20 rounded-full blur-[80px]"></div>
           <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-l from-alchemy-green/20 to-teal-500/20 rounded-full blur-[80px]"></div>
        </div>
        
        {/* Mobile fallback for decoration */}
        <div className="lg:hidden absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="absolute top-10 left-10 w-20 h-20 bg-alchemy-purple/10 rounded-full blur-xl"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-alchemy-green/10 rounded-full blur-xl"></div>
        </div>

      </div>

      {/* Actual Footer Info */}
      <div className="border-t border-gray-100 bg-[#FAFBFF] py-16">
          <div className="container mx-auto px-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                  <div className="text-left">
                     <div className="inline-flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-alchemy-dark rounded-full flex items-center justify-center text-white font-bold">P</div>
                        <span className="font-bold text-lg">Strategic Partners</span>
                     </div>
                     <p className="text-gray-500 text-sm max-w-xs">
                        Institutional-grade investment opportunities. Regulated, Secure, Transparent.
                     </p>
                  </div>
                  
                  <div className="flex gap-8 text-sm font-semibold text-gray-600">
                      <span className="cursor-default">Vision</span>
                      <span className="cursor-default">Growth</span>
                      <span className="cursor-default">Technology</span>
                      <span className="cursor-default">Contact</span>
                  </div>
              </div>
              <div className="mt-12 pt-8 border-t border-gray-200 text-center text-xs text-gray-400">
                  <p>© 2024 Strategic Investment Group. All rights reserved. Confidential Proposal.</p>
              </div>
          </div>
      </div>
    </section>
  );
};