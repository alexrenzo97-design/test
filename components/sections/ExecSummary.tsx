import React from 'react';
import { H2, Paragraph, Kicker, H3 } from '../ui/Typography';
import { Card } from '../ui/Card';

interface AssetCardProps {
  title: string;
  subtitle?: string;
  description: string;
  gradient: string;
  delay?: boolean;
}

const AssetCard: React.FC<AssetCardProps> = ({ title, subtitle, description, gradient, delay }) => (
  <Card className="relative overflow-hidden min-h-[280px] flex flex-col justify-start group !p-8 !rounded-[2rem] border-none shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] bg-white h-full transition-transform hover:-translate-y-1 duration-300">
    <div className="relative z-10 w-full pr-4 md:pr-10">
      <H3 className="!text-xl md:!text-2xl !font-bold mb-1 text-gray-900">{title}</H3>
      {subtitle && <div className="text-alchemy-purple font-semibold text-sm mb-4 uppercase tracking-wider">{subtitle}</div>}
      <p className="text-gray-500 text-sm font-medium leading-relaxed">{description}</p>
    </div>
    
    {/* 3D Coin Representation */}
    <div className={`absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-gradient-to-br ${gradient} shadow-2xl opacity-90 transform rotate-12 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center border-4 border-white/20`}>
        <div className="w-28 h-28 rounded-full border border-white/30 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm"></div>
        </div>
    </div>
  </Card>
);

export const ExecSummary: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <Kicker>Executive Summary</Kicker>
          <H2 className="!text-4xl md:!text-5xl mb-6">
            A regulated, <span className="text-alchemy-purple">transaction‑based</span> brokerage business
          </H2>
          <Paragraph>
             Structured to be stable and investable through recurring transaction economics, conservative governance, and risk containment principles.
          </Paragraph>
        </div>

        <div className="mb-12 text-center">
            <h3 className="text-2xl font-bold text-alchemy-dark relative inline-block">
              What the business is
              <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-alchemy-purple rounded-full"></span>
            </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AssetCard 
            title="Gold Workshop"
            subtitle="Al Sarab, Sharjah"
            description="Physical gold handling and processing unit supporting bullion-related activities. Operates under local commercial permissions with clear separation from financial services. Provides operational credibility, commodity exposure experience, and disciplined inventory controls."
            gradient="from-amber-300 to-yellow-500"
          />
          <AssetCard 
            title="Jewellery Operations"
            subtitle="Nexus Gold & Diamonds, Sharjah & RAK"
            description="Established jewellery trading and manufacturing activities across Sharjah and RAK. Focused on physical product sourcing, processing, and distribution. Fully independent from brokerage operations, maintained for diversification and group-level cash-flow stability."
            gradient="from-pink-300 to-rose-500"
            delay
          />
          <AssetCard 
            title="Financial Services License"
            subtitle="Coinioc (UAE)"
            description="UAE-registered financial services entity with brokerage-related licensing framework in place. Early-stage operational setup underway, including compliance structuring, governance design, and regulatory alignment for transaction-based financial activity."
            gradient="from-blue-300 to-blue-600"
          />
          <AssetCard 
            title="International Project"
            subtitle='Uganda ("Illusion" Project)'
            description="International commercial initiative located in Kasanda, Uganda. Structurally, operationally, and financially segregated from UAE-regulated activities. Disclosed solely for transparency and group-level visibility."
            gradient="from-emerald-300 to-green-600"
            delay
          />
        </div>
      </div>
    </section>
  );
};