import React from 'react';
import { StallMarker, ARPanel } from '../ar-components';
import { InteractiveElement } from '../InteractiveElement';
import { Users } from 'lucide-react';

interface IdleViewProps {
  goToMainMenu?: () => void;
}

export const IdleView: React.FC<IdleViewProps> = ({ goToMainMenu }) => {
  return (
    <div className="relative w-full h-full">
      {/* Time - Top Left */}
      <div className="absolute top-6 left-6 z-20">
        <ARPanel className="px-4 py-2">
          <div className="text-white text-2xl">14:23</div>
          <div className="text-white/60 text-sm">Mon, Jan 5</div>
        </ARPanel>
      </div>

      {/* Crowd Badge - Top Right */}
      <div className="absolute top-6 right-6 z-20">
        <ARPanel className="px-4 py-3 flex items-center gap-2">
          <Users className="w-5 h-5 text-orange-400" />
          <div>
            <div className="text-white text-sm">Moderate</div>
            <div className="text-white/60 text-xs">Crowd Level</div>
          </div>
        </ARPanel>
      </div>

      {/* Floating Stall Markers */}
      <StallMarker
        name="Glühwein Stand"
        distance="25m"
        position={{ top: '30%', left: '25%' }}
      />
      <StallMarker
        name="Handcrafts"
        distance="12m"
        position={{ top: '45%', right: '30%' }}
      />
      <StallMarker
        name="Food Court"
        distance="8m"
        position={{ bottom: '35%', left: '40%' }}
      />

      {/* Center Gaze Reticle - Interactive */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
        <InteractiveElement
          id="idle-start"
          onSelect={() => goToMainMenu && goToMainMenu()}
          className="cursor-pointer w-20 h-20 flex items-center justify-center"
        >
          <div className="w-full h-full" />
        </InteractiveElement>
      </div>

      {/* Hint - Bottom Center - Interactive */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <InteractiveElement
          id="idle-hint"
          onSelect={() => goToMainMenu && goToMainMenu()}
        >
          <ARPanel
            className="px-6 py-3 cursor-pointer hover:bg-white/10 hover:border-cyan-400 transition-colors group"
          >
            <p className="text-white/80 text-sm group-hover:text-cyan-300 transition-colors">Gaze to select • Nod to confirm</p>
          </ARPanel>
        </InteractiveElement>
      </div>

      {/* Wizard Controls Removed */}
    </div>
  );
};