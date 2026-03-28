import React from 'react';
import { RouteStop, ARPanel } from '../ar-components';
import { InteractiveElement } from '../InteractiveElement';
import { ArrowLeft, Shuffle } from 'lucide-react';

interface RoutePlanningProps {
  goToNavigationActive?: () => void;
  goBack?: () => void;
}

export const RoutePlanning: React.FC<RoutePlanningProps> = ({
  goToNavigationActive,
  goBack
}) => {
  return (
    <div className="relative w-full h-full">
      {/* Back Button - Top Left */}
      <div className="absolute top-6 left-6 z-20">
        <InteractiveElement id="route-back" onSelect={() => goBack && goBack()} className="block">
          <button
            className="bg-black/60 backdrop-blur-md border border-white/30 rounded-full p-3 hover:border-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white hover:text-cyan-300 transition-colors" />
          </button>
        </InteractiveElement>
      </div>

      {/* Route Planning Panel - Center Left */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[600px]">
        <ARPanel className="p-8" glow>
          <h2 className="text-white text-3xl mb-6">Plan Your Route</h2>

          {/* Route Timeline */}
          <div className="mb-8">
            <RouteStop
              number={1}
              name="Glühwein Stand"
              walkTime="2 min"
              queueTime="5 min wait"
            />
            <RouteStop
              number={2}
              name="Handcrafted Ornaments"
              walkTime="3 min"
              queueTime="2 min wait"
            />
            <RouteStop
              number={3}
              name="Bratwurst Grill"
              walkTime="4 min"
              queueTime="8 min wait"
              last
            />
          </div>

          {/* Total Summary */}
          <div className="bg-cyan-400/10 border border-cyan-400/50 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-white/80">Total Time</span>
              <span className="text-cyan-300 text-xl">~24 minutes</span>
            </div>
          </div>

          {/* Reorder Suggestion */}
          <div className="bg-white/5 border border-white/20 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-3">
              <Shuffle className="w-5 h-5 text-yellow-400" />
              <div className="flex-1">
                <p className="text-white text-sm">Smart reorder available</p>
                <p className="text-white/60 text-xs">Save 5 minutes by optimizing route</p>
              </div>
              <InteractiveElement id="route-reorder" onSelect={() => { }} className="block">
                <button className="px-4 py-2 bg-yellow-400/20 border border-yellow-400 rounded text-yellow-300 text-sm hover:bg-yellow-400/30 hover:scale-105 transition-all">
                  Apply
                </button>
              </InteractiveElement>
            </div>
          </div>

          {/* Confirm Button */}
          <InteractiveElement id="route-confirm" onSelect={() => goToNavigationActive && goToNavigationActive()} className="block">
            <button
              className="w-full py-4 bg-cyan-400/20 hover:bg-cyan-400/30 border-2 border-cyan-400 rounded-lg text-cyan-300 text-lg transition-all hover:scale-105 shadow-[0_0_20px_rgba(96,165,250,0.4)]"
            >
              Confirm Route
            </button>
          </InteractiveElement>
        </ARPanel>
      </div>

      {/* Center Gaze Reticle (Global) */}

      {/* Wizard Controls Removed */}
    </div>
  );
};