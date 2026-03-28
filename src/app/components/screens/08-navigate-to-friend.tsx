import React from 'react';
import { NavigationArrow, FriendBeacon, ARPanel } from '../ar-components';
import { InteractiveElement } from '../InteractiveElement';
import { MapPin, Navigation2, ArrowLeft } from 'lucide-react';

interface NavigateToFriendProps {
  goBack?: () => void;
  activeFriend?: string;
}

export const NavigateToFriend: React.FC<NavigateToFriendProps> = ({ goBack, activeFriend = 'Sarah' }) => {
  const [meetingPointSet, setMeetingPointSet] = React.useState(false);
  return (
    <div className="relative w-full h-full">
      {/* Back Button - Top Left */}
      <div className="absolute top-6 left-6 z-20">
        <InteractiveElement id="nav-friend-back" onSelect={() => goBack && goBack()} className="block">
          <button
            className="bg-black/60 backdrop-blur-md border border-white/30 rounded-full p-3 hover:border-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white hover:text-cyan-300 transition-colors" />
          </button>
        </InteractiveElement>
      </div>

      {/* Friend Beacon - Target */}
      <FriendBeacon
        name={activeFriend}
        distance="40m"
        position={{ top: '30%', left: '35%' }}
        selected
      />

      {/* Navigation Arrow */}
      <NavigationArrow direction="ahead" distance="40m" />

      {/* Illuminated Path */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-10 w-32">
        <div className="h-64 bg-gradient-to-b from-purple-400/40 to-purple-400/0 rounded-t-full blur-xl"></div>
      </div>

      {/* Route Status Card - Bottom Left */}
      <div className="absolute bottom-6 left-6 z-20 w-[340px]">
        <ARPanel className="p-4 border-purple-400/50 shadow-[0_0_30px_rgba(192,132,252,0.4)]">
          <div className="flex items-start gap-3">
            <Navigation2 className="w-6 h-6 text-purple-400 mt-1" />
            <div className="flex-1">
              <h3 className="text-white text-lg mb-1">
                {meetingPointSet ? 'Navigating to Meeting Point' : 'Navigating to'}
              </h3>
              <p className="text-purple-300 text-xl mb-2">
                {meetingPointSet ? 'Central Fountain' : activeFriend}
              </p>
              <div className="bg-white/10 border border-white/20 rounded px-3 py-2">
                <p className="text-white/80 text-sm">Route: 40m, updating...</p>
              </div>
            </div>
          </div>
        </ARPanel>
      </div>

      {/* Meeting Point Options - Bottom Right */}
      <div className="absolute bottom-6 right-6 z-20 w-[320px]">
        <ARPanel className="p-5">
          <h4 className="text-white text-lg mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-cyan-400" />
            Meeting Points
          </h4>

          {!meetingPointSet ? (
            <div className="space-y-3">
              <InteractiveElement id="meet-fountain" onSelect={() => { }} className="block">
                <button className="w-full p-3 bg-white/10 hover:bg-white/20 border border-white/30 hover:border-cyan-400 rounded-lg text-left transition-colors group">
                  <div className="text-white group-hover:text-cyan-300">Main Fountain</div>
                  <div className="text-white/60 text-sm">Central location • 25m</div>
                </button>
              </InteractiveElement>

              <InteractiveElement id="meet-tree" onSelect={() => { }} className="block">
                <button className="w-full p-3 bg-white/10 hover:bg-white/20 border border-white/30 hover:border-cyan-400 rounded-lg text-left transition-colors group">
                  <div className="text-white group-hover:text-cyan-300">Christmas Tree</div>
                  <div className="text-white/60 text-sm">Iconic landmark • 35m</div>
                </button>
              </InteractiveElement>

              <InteractiveElement id="meet-set" onSelect={() => setMeetingPointSet(true)} className="block">
                <button className="w-full py-3 bg-cyan-400/20 hover:bg-cyan-400/30 border-2 border-cyan-400 rounded-lg text-cyan-300 hover:scale-105 text-center transition-all mt-4">
                  Set Common Meeting Point
                </button>
              </InteractiveElement>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="p-3 bg-cyan-400/10 border border-cyan-400/50 rounded-lg">
                <p className="text-cyan-300 text-center">Meeting Point Set!</p>
                <p className="text-white/60 text-center text-sm mt-1">Notification sent to {activeFriend}</p>
              </div>
              <InteractiveElement id="cancel-meet" onSelect={() => setMeetingPointSet(false)} className="block">
                <button className="w-full py-2 bg-white/10 hover:bg-white/20 border border-white/30 hover:border-cyan-400 rounded text-white/80 hover:text-cyan-300 text-sm transition-colors">
                  Change
                </button>
              </InteractiveElement>
            </div>
          )}
        </ARPanel>
      </div>

      {/* Center Gaze Reticle (Global) */}

      {/* Wizard Controls Removed */}
    </div>
  );
};