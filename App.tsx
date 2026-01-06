import React from 'react';
import { Cover } from './components/sections/Cover';
import { ExecSummary } from './components/sections/ExecSummary';
import { VisionGrowth } from './components/sections/VisionGrowth';
import { RevenueModel } from './components/sections/RevenueModel';
import { CapitalRisk } from './components/sections/CapitalRisk';
import { InvestorParticipation } from './components/sections/InvestorParticipation';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-alchemy-purple/30 selection:text-alchemy-purple">
      <main className="w-full overflow-hidden">
        <Cover />
        <ExecSummary />
        <VisionGrowth />
        <RevenueModel />
        <CapitalRisk />
        <InvestorParticipation />
      </main>
    </div>
  );
};

export default App;