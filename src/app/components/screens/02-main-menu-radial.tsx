import React from 'react';
import { RadialButton } from '../ar-components';
import { InteractiveElement } from '../InteractiveElement';
import { Store, Navigation, Users } from 'lucide-react';

interface MainMenuRadialProps {
  goToDiscoverStalls?: () => void;
  goToRoutePlanning?: () => void;
  goToFindFriends?: () => void;
}

export const MainMenuRadial: React.FC<MainMenuRadialProps> = ({
  goToDiscoverStalls,
  goToRoutePlanning,
  goToFindFriends
}) => {
  return (
    <div className="relative w-full h-full">
      {/* Center Gaze Reticle (Global) */}

      {/* Radial Menu Buttons */}
      <div className="absolute top-1/2 left-1/2 z-20" style={{ transform: 'translate(-50%, -50%)' }}>
        {/* We need to position these absolutely relative to the center, preserving the offset logic. 
              The original code used divs with onClick at root level but didn't seem to position them absolutely? 
              Ah, RadialButton likely has absolute positioning or the parent div relies on flow?
              Looking at original:
              <div onClick={...}> <RadialButton position={{x,y}} /> </div>
              RadialButton takes position. Let's see RadialButton implementation if possible, 
              but assuming it handles its own positioning or transform based on props.
              
              Wait, the original code had:
              <div onClick={goToDiscoverStalls}>
                <RadialButton ... position={{ x: -150, y: -80 }} />
              </div>
              
              If RadialButton is absolute, the wrapper div might trap the click?
              Let's Wrap the InteractiveElement AROUND the component.
          */}

        <InteractiveElement id="menu-discover" onSelect={() => goToDiscoverStalls && goToDiscoverStalls()}>
          <RadialButton
            icon={<Store className="w-8 h-8 text-white" />}
            label="Discover Stalls"
            position={{ x: -150, y: -80 }}
          />
        </InteractiveElement>

        <InteractiveElement id="menu-route" onSelect={() => goToRoutePlanning && goToRoutePlanning()}>
          <RadialButton
            icon={<Navigation className="w-8 h-8 text-white" />}
            label="Navigate Route"
            position={{ x: 150, y: -80 }}
          />
        </InteractiveElement>

        <InteractiveElement id="menu-friends" onSelect={() => goToFindFriends && goToFindFriends()}>
          <RadialButton
            icon={<Users className="w-8 h-8 text-white" />}
            label="Find Friends"
            position={{ x: 0, y: 120 }}
          />
        </InteractiveElement>
      </div>

      {/* Connection lines to center */}
      <div className="absolute top-1/2 left-1/2 z-10">
        <div className="absolute w-40 h-0.5 bg-gradient-to-r from-cyan-400/60 to-transparent" style={{ transform: 'translate(-150px, -80px) rotate(-30deg)', transformOrigin: 'right center' }}></div>
        <div className="absolute w-40 h-0.5 bg-gradient-to-r from-transparent to-white/40" style={{ transform: 'translate(10px, -80px) rotate(30deg)', transformOrigin: 'left center' }}></div>
        <div className="absolute w-32 h-0.5 bg-gradient-to-b from-white/40 to-transparent" style={{ transform: 'translate(-1px, 0px) rotate(90deg)', transformOrigin: 'top center' }}></div>
      </div>

      {/* Wizard Controls Removed */}
    </div>
  );
};