import React from 'react';
import { H2, Paragraph, Kicker } from '../ui/Typography';

export const VisionGrowth: React.FC = () => {
  return (
    <section className="py-24 bg-[#0B0F19] text-white relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-alchemy-purple/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-alchemy-blue/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
            
            <div className="flex flex-col lg:flex-row gap-16 items-center">
                
                {/* Left Content */}
                <div className="lg:w-1/2">
                    <Kicker className="!bg-white/10 !text-white">Growth Trajectory</Kicker>
                    <H2 className="!text-white !text-5xl md:!text-6xl mb-8">
                        Exponential <span className="text-transparent bg-clip-text bg-gradient-to-r from-alchemy-purple to-alchemy-blue">Scale</span> & Market Impact
                    </H2>
                    <Paragraph className="!text-gray-400 mb-8">
                        Our strategic roadmap is designed to capture significant market share over the next 36 months, driven by technological superiority and aggressive user acquisition.
                    </Paragraph>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center shrink-0">
                                <span className="text-xl font-bold">01</span>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-2">Phase 1: Foundation (Year 1)</h4>
                                <p className="text-gray-400 text-sm">Establishment of core infrastructure, obtaining key regulatory licenses, and initial liquidity seeding.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-alchemy-purple to-alchemy-purple/50 border border-white/10 flex items-center justify-center shrink-0">
                                <span className="text-xl font-bold">02</span>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-2">Phase 2: Expansion (Year 2)</h4>
                                <p className="text-gray-400 text-sm">Global rollout of institutional products, integration with major custodians, and 300% volume growth.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center shrink-0">
                                <span className="text-xl font-bold">03</span>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-2">Phase 3: Dominance (Year 3)</h4>
                                <p className="text-gray-400 text-sm">Market leadership in 5 key jurisdictions, launch of decentralized exchange protocols, and IPO readiness.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Visual - Abstract Growth Chart */}
                <div className="lg:w-1/2 w-full">
                    <div className="relative bg-gradient-to-b from-[#151a2a] to-[#0B0F19] rounded-[3rem] p-8 md:p-12 border border-white/5 shadow-2xl">
                        {/* Decorative Chart Lines */}
                        <div className="absolute inset-0 overflow-hidden rounded-[3rem]">
                            <svg className="w-full h-full absolute bottom-0 opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <path d="M0 100 L0 80 Q25 70 50 50 T100 0 L100 100 Z" fill="url(#grad1)" />
                                <defs>
                                    <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="#664EFC" stopOpacity="0.8" />
                                        <stop offset="100%" stopColor="#664EFC" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>

                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold mb-8 text-center">Projected Valuation Growth</h3>
                            
                            <div className="flex items-end justify-between h-64 gap-4 px-4">
                                {/* Bar 1 */}
                                <div className="w-full bg-white/5 rounded-t-xl relative group h-[30%]">
                                    <div className="absolute -top-8 w-full text-center text-sm font-bold text-gray-500">$50M</div>
                                    <div className="absolute bottom-0 w-full h-full bg-gradient-to-t from-alchemy-purple/20 to-alchemy-purple/40 rounded-t-xl transition-all duration-1000 group-hover:opacity-100"></div>
                                    <div className="absolute -bottom-8 w-full text-center text-xs text-gray-500">Year 1</div>
                                </div>
                                {/* Bar 2 */}
                                <div className="w-full bg-white/5 rounded-t-xl relative group h-[55%]">
                                    <div className="absolute -top-8 w-full text-center text-sm font-bold text-gray-500">$180M</div>
                                    <div className="absolute bottom-0 w-full h-full bg-gradient-to-t from-alchemy-purple/40 to-alchemy-purple/60 rounded-t-xl transition-all duration-1000"></div>
                                    <div className="absolute -bottom-8 w-full text-center text-xs text-gray-500">Year 2</div>
                                </div>
                                {/* Bar 3 */}
                                <div className="w-full bg-white/5 rounded-t-xl relative group h-[80%]">
                                    <div className="absolute -top-8 w-full text-center text-sm font-bold text-white">$450M</div>
                                    <div className="absolute bottom-0 w-full h-full bg-gradient-to-t from-alchemy-purple to-alchemy-blue rounded-t-xl shadow-[0_0_30px_rgba(102,78,252,0.4)]"></div>
                                    <div className="absolute -bottom-8 w-full text-center text-xs text-gray-400 font-bold">Year 3</div>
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