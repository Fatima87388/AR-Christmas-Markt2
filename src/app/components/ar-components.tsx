import React from 'react';
import { MapPin, Users, Navigation, Clock, TrendingUp } from 'lucide-react';

// Gaze Reticle - center crosshair
export const GazeReticle: React.FC<{ active?: boolean }> = ({ active = false }) => {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
      <div className={`relative w-12 h-12 ${active ? 'animate-pulse' : ''}`}>
        {/* Outer ring */}
        <div className={`absolute inset-0 rounded-full border-2 ${active ? 'border-cyan-400' : 'border-white/60'} shadow-[0_0_20px_rgba(255,255,255,0.5)]`}></div>
        {/* Center dot */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${active ? 'bg-cyan-400' : 'bg-white'} shadow-[0_0_10px_rgba(255,255,255,0.8)]`}></div>
        {/* Crosshair lines */}
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-3 ${active ? 'bg-cyan-400' : 'bg-white/80'}`}></div>
        <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-3 ${active ? 'bg-cyan-400' : 'bg-white/80'}`}></div>
        <div className={`absolute left-0 top-1/2 -translate-y-1/2 h-0.5 w-3 ${active ? 'bg-cyan-400' : 'bg-white/80'}`}></div>
        <div className={`absolute right-0 top-1/2 -translate-y-1/2 h-0.5 w-3 ${active ? 'bg-cyan-400' : 'bg-white/80'}`}></div>
      </div>
    </div>
  );
};

// AR Panel - translucent glassmorphic panel
export const ARPanel: React.FC<{
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}> = ({ children, className = '', glow = false }) => {
  return (
    <div className={`
      bg-black/40 backdrop-blur-md border border-white/20 rounded-lg
      ${glow ? 'shadow-[0_0_30px_rgba(96,165,250,0.4)]' : 'shadow-lg'}
      ${className}
    `}>
      {children}
    </div>
  );
};

// Floating Stall Marker
export const StallMarker: React.FC<{
  name: string;
  distance: string;
  position: { top?: string; left?: string; right?: string; bottom?: string };
  highlighted?: boolean;
}> = ({ name, distance, position, highlighted = false }) => {
  return (
    <div
      className="absolute z-20"
      style={position}
    >
      <div className={`
        bg-black/50 backdrop-blur-md border ${highlighted ? 'border-cyan-400' : 'border-white/30'} 
        rounded-full px-4 py-2
        ${highlighted ? 'shadow-[0_0_20px_rgba(96,165,250,0.6)]' : 'shadow-lg'}
        transition-all duration-300
      `}>
        <div className="flex items-center gap-2">
          <MapPin className={`w-4 h-4 ${highlighted ? 'text-cyan-400' : 'text-white'}`} />
          <div>
            <div className={`text-sm ${highlighted ? 'text-cyan-300' : 'text-white'}`}>{name}</div>
            <div className="text-xs text-white/70">{distance}</div>
          </div>
        </div>
      </div>
      {/* Pin line */}
      <div className={`w-0.5 h-8 ${highlighted ? 'bg-cyan-400' : 'bg-white/50'} mx-auto`}></div>
    </div>
  );
};

// Radial Menu Button
export const RadialButton: React.FC<{
  icon: React.ReactNode;
  label: string;
  position: { x: number; y: number };
  highlighted?: boolean;
  onClick?: () => void;
}> = ({ icon, label, position, highlighted = false, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        absolute z-30 flex flex-col items-center gap-2
        ${highlighted ? 'scale-110' : 'scale-100 hover:scale-105'}
        transition-transform duration-300 group
      `}
      style={{
        left: `calc(50% + ${position.x}px)`,
        top: `calc(50% + ${position.y}px)`,
        transform: 'translate(-50%, -50%)'
      }}
    >
      <div className={`
        w-20 h-20 rounded-full flex items-center justify-center
        bg-black/60 backdrop-blur-md border-2 
        ${highlighted ? 'border-cyan-400 shadow-[0_0_30px_rgba(96,165,250,0.8)]' : 'border-white/30 group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(96,165,250,0.4)]'}
        transition-all duration-300
      `}>
        {icon}
      </div>
      <span className={`text-sm ${highlighted ? 'text-cyan-300' : 'text-white group-hover:text-cyan-300'} drop-shadow-lg transition-colors`}>
        {label}
      </span>
    </button>
  );
};

// Wizard Control Panel
export const WizardControls: React.FC = () => {
  return (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 z-50">
      <ARPanel className="p-3 w-48">
        <div className="text-xs text-cyan-400 mb-3 font-mono">WIZARD ONLY</div>
        <div className="space-y-2">
          {[
            'Simulate Gaze Select',
            'Simulate Nod Confirm',
            'Simulate Voice Command',
            'Simulate Crowd Update',
            'Simulate Reroute'
          ].map((label, i) => (
            <button
              key={i}
              className="w-full text-xs text-left px-3 py-2 rounded bg-white/10 hover:bg-white/20 text-white/80 border border-white/20 transition-colors"
            >
              {label}
            </button>
          ))}
        </div>
      </ARPanel>
    </div>
  );
};

// Stall Card
export const StallCard: React.FC<{
  name: string;
  category: string;
  distance: string;
  waitTime: string;
  recommended?: boolean;
  highlighted?: boolean;
  onClick?: () => void;
}> = ({ name, category, distance, waitTime, recommended = false, highlighted = false, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        w-full text-left p-4 rounded-lg
        bg-black/50 backdrop-blur-md border 
        ${highlighted ? 'border-cyan-400 shadow-[0_0_20px_rgba(96,165,250,0.6)]' : 'border-white/20 hover:border-cyan-400'}
        transition-all duration-300
      `}
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="text-white text-lg">{name}</h3>
          <p className="text-white/60 text-sm">{category}</p>
        </div>
        {recommended && (
          <span className="px-2 py-1 bg-cyan-400/20 border border-cyan-400 rounded text-xs text-cyan-300">
            Recommended
          </span>
        )}
      </div>
      <div className="flex gap-4 text-sm">
        <div className="flex items-center gap-1 text-white/80">
          <Navigation className="w-4 h-4" />
          {distance}
        </div>
        <div className="flex items-center gap-1 text-white/80">
          <Clock className="w-4 h-4" />
          {waitTime}
        </div>
      </div>
    </button>
  );
};

// Friend Beacon
export const FriendBeacon: React.FC<{
  name: string;
  distance: string;
  position: { top?: string; left?: string; right?: string; bottom?: string };
  selected?: boolean;
}> = ({ name, distance, position, selected = false }) => {
  return (
    <div
      className="absolute z-20 group cursor-pointer"
      style={position}
    >
      <div className={`
        bg-black/50 backdrop-blur-md border ${selected ? 'border-cyan-400' : 'border-purple-400/60 group-hover:border-cyan-400'} 
        rounded-full px-4 py-2
        ${selected ? 'shadow-[0_0_20px_rgba(96,165,250,0.6)]' : 'shadow-[0_0_20px_rgba(192,132,252,0.4)] group-hover:shadow-[0_0_20px_rgba(96,165,250,0.4)]'}
        transition-all duration-300
      `}>
        <div className="flex items-center gap-2">
          <Users className={`w-4 h-4 ${selected ? 'text-cyan-400' : 'text-purple-300 group-hover:text-cyan-300'}`} />
          <div>
            <div className={`text-sm ${selected ? 'text-cyan-300' : 'text-purple-300 group-hover:text-cyan-300'}`}>{name}</div>
            <div className="text-xs text-white/70">{distance}</div>
          </div>
        </div>
      </div>
      {/* Beacon pulse */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 w-3 h-3 rounded-full ${selected ? 'bg-cyan-400' : 'bg-purple-400 group-hover:bg-cyan-400'} animate-ping`}></div>
    </div>
  );
};

// Navigation Arrow
export const NavigationArrow: React.FC<{ direction?: string; distance?: string }> = ({
  direction = 'ahead',
  distance = '35m'
}) => {
  return (
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 z-30">
      <div className="flex flex-col items-center">
        {/* Glowing arrow */}
        <div className="relative">
          <TrendingUp className="w-20 h-20 text-cyan-400 drop-shadow-[0_0_20px_rgba(96,165,250,0.8)] animate-pulse" />
        </div>
        <ARPanel className="px-4 py-2 mt-4">
          <p className="text-cyan-300 text-lg">{distance} {direction}</p>
        </ARPanel>
      </div>
    </div>
  );
};

// Route Stop Item
export const RouteStop: React.FC<{
  number: number;
  name: string;
  walkTime: string;
  queueTime: string;
  last?: boolean;
}> = ({ number, name, walkTime, queueTime, last = false }) => {
  return (
    <div className="flex items-start gap-4">
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-cyan-400/20 border-2 border-cyan-400 flex items-center justify-center text-cyan-300">
          {number}
        </div>
        {!last && <div className="w-0.5 h-16 bg-cyan-400/50 my-1"></div>}
      </div>
      <div className="flex-1 pt-2">
        <h4 className="text-white text-lg mb-2">{name}</h4>
        <div className="flex gap-4 text-sm text-white/70">
          <span>🚶 {walkTime}</span>
          <span>⏱️ {queueTime}</span>
        </div>
      </div>
    </div>
  );
};
