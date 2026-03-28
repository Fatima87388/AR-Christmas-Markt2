import React from 'react';
import { ARPanel } from '../ar-components';
import { InteractiveElement } from '../InteractiveElement';
import { ArrowLeft, Navigation, Clock, Users, Star } from 'lucide-react';

interface StallDetailsProps {
  goToRoutePlanning?: () => void;
  goBack?: () => void;
  activeStall?: string;
}

export const StallDetails: React.FC<StallDetailsProps> = ({
  goToRoutePlanning,
  goBack,
  activeStall = '1'
}) => {
  const stallData = {
    '1': {
      name: "Glühwein Stand",
      category: "Food & Drink",
      distance: "25m",
      waitTime: "~5 min",
      crowd: "Low",
      description: "Traditional hot spiced wine stand featuring classic Glühwein, Feuerzangenbowle, and non-alcoholic alternatives. Popular gathering spot with festive atmosphere.",
      rating: 4,
      reviews: 324,
      recommended: true
    },
    '2': {
      name: "Handcrafted Ornaments",
      category: "Crafts",
      distance: "12m",
      waitTime: "~2 min",
      crowd: "Moderate",
      description: "Beautifully handcrafted glass and wood ornaments from local artisans. Perfect for gifts and decoration.",
      rating: 5,
      reviews: 156,
      recommended: false
    },
    '3': {
      name: "Bratwurst Grill",
      category: "Food",
      distance: "18m",
      waitTime: "~8 min",
      crowd: "High",
      description: "Authentic charcoal-grilled sausages served with fresh rolls and homemade mustard.",
      rating: 4,
      reviews: 892,
      recommended: false
    }
  };

  const stall = stallData[activeStall as keyof typeof stallData] || stallData['1'];

  return (
    <div className="relative w-full h-full">
      {/* Back Button - Top Left */}
      <div className="absolute top-6 left-6 z-20">
        <InteractiveElement id="details-back" onSelect={() => goBack && goBack()} className="block">
          <button
            className="bg-black/60 backdrop-blur-md border border-white/30 rounded-full p-3 hover:border-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white hover:text-cyan-300 transition-colors" />
          </button>
        </InteractiveElement>
      </div>

      {/* Stall Detail Card - Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[600px]">
        <ARPanel className="p-8" glow>
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-start justify-between mb-2">
              <h2 className="text-white text-3xl">{stall.name}</h2>
              {stall.recommended && (
                <span className="px-3 py-1 bg-cyan-400/20 border border-cyan-400 rounded-full text-sm text-cyan-300">
                  Recommended
                </span>
              )}
            </div>
            <p className="text-white/60 text-lg">{stall.category}</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <Navigation className="w-5 h-5 text-cyan-400" />
                <span className="text-white/60 text-sm">Distance</span>
              </div>
              <div className="text-white text-2xl">{stall.distance}</div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-5 h-5 text-cyan-400" />
                <span className="text-white/60 text-sm">Wait Time</span>
              </div>
              <div className="text-white text-2xl">{stall.waitTime}</div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-5 h-5 text-cyan-400" />
                <span className="text-white/60 text-sm">Crowd</span>
              </div>
              <div className="text-white text-2xl">{stall.crowd}</div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <p className="text-white/80 text-base leading-relaxed">
              {stall.description}
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 ${star <= stall.rating ? 'fill-yellow-400 text-yellow-400' : 'text-white/20'}`}
                />
              ))}
            </div>
            <span className="text-white/60 text-sm">({stall.reviews} reviews)</span>
          </div>

          {/* Action Button */}
          <InteractiveElement id="start-route" onSelect={() => goToRoutePlanning && goToRoutePlanning()} className="block">
            <button
              className="w-full py-4 bg-cyan-400/20 hover:bg-cyan-400/30 border-2 border-cyan-400 rounded-lg text-cyan-300 text-lg transition-colors shadow-[0_0_20px_rgba(96,165,250,0.4)]"
            >
              Start Route
            </button>
          </InteractiveElement>
        </ARPanel>
      </div>

      {/* Center Gaze Reticle (Global) */}

      {/* Wizard Controls Removed */}
    </div>
  );
};