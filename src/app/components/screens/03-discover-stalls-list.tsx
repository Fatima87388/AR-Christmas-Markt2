import React from 'react';
import { StallCard, ARPanel } from '../ar-components';
import { InteractiveElement } from '../InteractiveElement';
import { ArrowLeft } from 'lucide-react';

interface DiscoverStallsListProps {
  goToStallDetails?: () => void;
  goBack?: () => void;
  setActiveStall?: (id: string) => void;
}

export const DiscoverStallsList: React.FC<DiscoverStallsListProps> = ({
  goToStallDetails,
  goBack,
  setActiveStall
}) => {
  const stalls = [
    {
      id: '1',
      name: 'Glühwein Stand',
      category: 'Food & Drink',
      distance: '25m',
      waitTime: '~5 min',
      recommended: true
    },
    {
      id: '2',
      name: 'Handcrafted Ornaments',
      category: 'Crafts',
      distance: '12m',
      waitTime: '~2 min'
    },
    {
      id: '3',
      name: 'Bratwurst Grill',
      category: 'Food',
      distance: '18m',
      waitTime: '~8 min'
    }
  ];

  const handleStallSelect = (id: string) => {
    if (setActiveStall) setActiveStall(id);
    if (goToStallDetails) goToStallDetails();
  };

  return (
    <div className="relative w-full h-full">
      {/* Back Button - Top Left */}
      <div className="absolute top-6 left-6 z-20">
        <InteractiveElement id="stalls-back" onSelect={() => goBack && goBack()} className="block">
          <button
            className="bg-black/60 backdrop-blur-md border border-white/30 rounded-full p-3 hover:border-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
        </InteractiveElement>
      </div>

      {/* Header - Top Left (offset) */}
      <div className="absolute top-6 left-24 z-20">
        <h2 className="text-white text-3xl font-bold mb-2">Discover Stalls</h2>

        {/* Category Filter Pills */}
        <div className="flex gap-3">
          {['Food', 'Crafts', 'Events'].map((cat) => (
            <InteractiveElement key={cat} id={`filter-${cat}`} onSelect={() => { }} className="block">
              <button
                className={`
                  px-4 py-1.5 rounded-full text-sm border transition-colors
                  ${cat === 'Food' ? 'bg-cyan-400/20 border-cyan-400 text-cyan-300' : 'bg-black/40 border-white/30 text-white/70 hover:border-cyan-400 hover:text-cyan-300'}
                `}
              >
                {cat}
              </button>
            </InteractiveElement>
          ))}
        </div>
      </div>

      {/* Scrollable Stall List - Right Side */}
      <div className="absolute top-0 right-0 w-[500px] h-full bg-gradient-to-l from-black/80 to-transparent p-6 pt-24 overflow-y-auto z-10">
        <div className="space-y-4">
          {stalls.map((stall) => (
            <InteractiveElement
              key={stall.id}
              id={`stall-${stall.id}`}
              onSelect={() => handleStallSelect(stall.id)}
              className="block"
            >
              <StallCard
                name={stall.name}
                category={stall.category}
                distance={stall.distance}
                waitTime={stall.waitTime}
                recommended={stall.recommended}
              />
            </InteractiveElement>
          ))}
        </div>
      </div>

      {/* Initial View Gaze Hint */}
      <div className="absolute bottom-12 left-12 z-10 w-64">
        <ARPanel className="p-4" glow>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-cyan-400/20 flex items-center justify-center text-cyan-400">
              ℹ️
            </div>
            <div>
              <p className="text-white text-sm">Gaze at a stall card to select it. Press Space to view details.</p>
            </div>
          </div>
        </ARPanel>
      </div>

      {/* Center Gaze Reticle (Global) */}
      {/* Wizard Controls Removed */}
    </div>
  );
};