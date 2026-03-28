import React from 'react';
import { NavigationArrow, ARPanel } from '../ar-components';
import { InteractiveElement } from '../InteractiveElement';
import { Navigation2, Circle, ArrowLeft } from 'lucide-react';

interface NavigationActiveProps {
  goToMainMenu?: () => void;
  goBack?: () => void;
}

export const NavigationActive: React.FC<NavigationActiveProps> = ({ goToMainMenu, goBack }) => {
  return (
    <div className="relative w-full h-full">
      {/* Back Button - Top Left */}
      <div className="absolute top-6 left-6 z-20">
        <InteractiveElement id="nav-active-back" onSelect={() => goBack && goBack()} className="block">
          <button
            className="bg-black/60 backdrop-blur-md border border-white/30 rounded-full p-3 hover:border-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white hover:text-cyan-300 transition-colors" />
          </button>
        </InteractiveElement>
      </div>

      {/* AR Navigation Active Banner - Top Center */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20">
        <ARPanel className="px-6 py-3 border-2 border-cyan-400" glow>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
            <span className="text-cyan-300 text-lg">AR Navigation Active</span>
          </div>
        </ARPanel>
      </div>

      {/* Navigation Arrow with Distance */}
      <NavigationArrow direction="ahead" distance="35m" />

      {/* Illuminated Path Indicator - Ground Level */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-10 w-32">
        <div className="h-64 bg-gradient-to-b from-cyan-400/40 to-cyan-400/0 rounded-t-full blur-xl"></div>
      </div>

      {/* Route Status Card - Bottom Left */}
      <div className="absolute bottom-6 left-6 z-20 w-[320px]">
        <ARPanel className="p-4 border-cyan-400/50" glow>
          <div className="flex items-start gap-3">
            <Navigation2 className="w-6 h-6 text-cyan-400 mt-1" />
            <div className="flex-1">
              <h3 className="text-white text-lg mb-1">Guiding you to</h3>
              <p className="text-cyan-300 text-xl">Glühwein Stand</p>
              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full w-1/4 bg-cyan-400 rounded-full"></div>
                </div>
                <span className="text-white/60 text-sm">35m</span>
              </div>
            </div>
          </div>
        </ARPanel>
      </div>

      {/* Crowd Legend - Bottom Right */}
      <div className="absolute bottom-6 right-6 z-20">
        <ARPanel className="p-4 w-[240px]">
          <h4 className="text-white text-sm mb-3">Crowd Levels</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <Circle className="w-4 h-4 fill-green-400 text-green-400" />
              <span className="text-white/80 text-sm">Clear</span>
            </div>
            <div className="flex items-center gap-3">
              <Circle className="w-4 h-4 fill-orange-400 text-orange-400" />
              <span className="text-white/80 text-sm">Moderate</span>
            </div>
            <div className="flex items-center gap-3">
              <Circle className="w-4 h-4 fill-red-400 text-red-400" />
              <span className="text-white/80 text-sm">Crowded</span>
            </div>
          </div>
        </ARPanel>
      </div>

      {/* Center Gaze Reticle (Global) */}

      {/* Wizard Controls Removed */}
    </div>
  );
};