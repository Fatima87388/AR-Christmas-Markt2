import React from 'react';
import { FriendBeacon, ARPanel } from '../ar-components';
import { InteractiveElement } from '../InteractiveElement';
import { ArrowLeft } from 'lucide-react';

interface FindFriendsProps {
  goToNavigateToFriend?: () => void;
  goBack?: () => void;
  activeFriend?: string;
  setActiveFriend?: (name: string) => void;
}

export const FindFriends: React.FC<FindFriendsProps> = ({
  goToNavigateToFriend,
  goBack,
  activeFriend = 'Sarah',
  setActiveFriend
}) => {
  const friends = [
    { name: 'Sarah', distance: '40m', position: { top: '25%', left: '30%' } },
    { name: 'Max', distance: '60m', position: { top: '40%', right: '25%' } },
    { name: 'Julia', distance: '85m', position: { bottom: '30%', left: '45%' } }
  ];

  const selectedFriendData = friends.find(f => f.name === activeFriend) || friends[0];
  return (
    <div className="relative w-full h-full">
      {/* Back Button - Top Left */}
      <div className="absolute top-6 left-6 z-20">
        <InteractiveElement id="find-friends-back" onSelect={() => goBack && goBack()} className="block">
          <button
            className="bg-black/60 backdrop-blur-md border border-white/30 rounded-full p-3 hover:border-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white hover:text-cyan-300 transition-colors" />
          </button>
        </InteractiveElement>
      </div>

      {/* Title - Top Center */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20">
        <ARPanel className="px-6 py-3">
          <h2 className="text-white text-2xl">Find Friends</h2>
        </ARPanel>
      </div>

      {/* Friend Beacons - Interactive */}
      {friends.map((friend) => (
        <InteractiveElement
          key={friend.name}
          id={`friend-beacon-${friend.name}`}
          onSelect={() => setActiveFriend && setActiveFriend(friend.name)}
        >
          <FriendBeacon
            name={friend.name}
            distance={friend.distance}
            position={friend.position}
            selected={activeFriend === friend.name}
          />
        </InteractiveElement>
      ))}

      {/* Selected Friend Panel - Bottom Center */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-[400px]">
        <ARPanel className="p-6 border-cyan-400/50" glow>
          <div className="text-center mb-4">
            <h3 className="text-white text-2xl mb-1">{selectedFriendData.name}</h3>
            <p className="text-cyan-300 text-lg">{selectedFriendData.distance} away</p>
          </div>

          <div className="space-y-3">
            <InteractiveElement id="nav-friend-btn" onSelect={() => goToNavigateToFriend && goToNavigateToFriend()} className="block">
              <button
                className="w-full py-3 bg-cyan-400/20 hover:bg-cyan-400/30 border-2 border-cyan-400 rounded-lg text-cyan-300 transition-all hover:scale-105 shadow-[0_0_20px_rgba(96,165,250,0.4)]"
              >
                Navigate to {selectedFriendData.name}
              </button>
            </InteractiveElement>

            <InteractiveElement id="msg-friend-btn" onSelect={() => { }} className="block">
              <button className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/30 hover:border-cyan-400 hover:text-cyan-300 rounded-lg text-white/80 transition-colors">
                Send Message
              </button>
            </InteractiveElement>
          </div>
        </ARPanel>
      </div>

      {/* Center Gaze Reticle (Global) */}

      {/* Wizard Controls Removed */}
    </div>
  );
};