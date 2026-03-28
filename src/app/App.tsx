import React, { useState, useEffect } from 'react';
import backgroundImage from '../assets/ce5b83ab371a8e45591399c5b0a1dcd93759bea2.png';
import { GazeReticle } from './components/ar-components';
import { IdleView } from './components/screens/01-idle-view';
import { MainMenuRadial } from './components/screens/02-main-menu-radial';
import { DiscoverStallsList } from './components/screens/03-discover-stalls-list';
import { StallDetails } from './components/screens/04-stall-details';
import { RoutePlanning } from './components/screens/05-route-planning';
import { NavigationActive } from './components/screens/06-navigation-active';
import { FindFriends } from './components/screens/07-find-friends';
import { NavigateToFriend } from './components/screens/08-navigate-to-friend';
import { InteractionProvider, useInteraction } from './context/InteractionContext';

const screens = [
  { id: 1, name: '01_Idle_View', component: IdleView },
  { id: 2, name: '02_Main_Menu_Radial', component: MainMenuRadial },
  { id: 3, name: '03_Discover_Stalls_List', component: DiscoverStallsList },
  { id: 4, name: '04_Stall_Details', component: StallDetails },
  { id: 5, name: '05_Route_Planning', component: RoutePlanning },
  { id: 6, name: '06_Navigation_Active', component: NavigationActive },
  { id: 7, name: '07_Find_Friends', component: FindFriends },
  { id: 8, name: '08_Navigate_To_Friend', component: NavigateToFriend },
];

function AppContent() {
  const [history, setHistory] = useState<number[]>([0]);
  const currentScreenIndex = history[history.length - 1];
  const CurrentComponent = screens[currentScreenIndex].component;
  const { triggerSelection } = useInteraction();

  // App State
  const [activeFriend, setActiveFriend] = useState('Sarah');
  const [activeStall, setActiveStall] = useState('1'); // Default to Glühwein Stand

  // Handle Nodd Gesture (Space/Enter)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        console.log('Nodd Detected');
        triggerSelection();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerSelection]);

  // Navigation functions
  const navigateTo = (screenIndex: number) => {
    setHistory(prev => [...prev, screenIndex]);
  };

  const goBack = () => {
    setHistory(prev => {
      if (prev.length <= 1) return prev;
      return prev.slice(0, -1);
    });
  };

  const navigationProps = {
    goToIdleView: () => navigateTo(0),
    goToMainMenu: () => navigateTo(1),
    goToDiscoverStalls: () => navigateTo(2),
    goToStallDetails: () => navigateTo(3),
    goToRoutePlanning: () => navigateTo(4),
    goToNavigationActive: () => navigateTo(5),
    goToFindFriends: () => navigateTo(6),
    goToNavigateToFriend: () => navigateTo(7),
    goBack: goBack,
    // App State Prop
    activeFriend,
    setActiveFriend,
    activeStall,
    setActiveStall,
  };

  // Mouse Position Tracking for Global Gaze Reticle
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-900 flex flex-col items-center justify-center p-8 cursor-none">
      {/* Individual Frame - Desktop 1440x900 */}
      <div
        className="relative bg-black rounded-lg overflow-hidden shadow-2xl transition-all duration-300 ease-out"
        style={{ width: '1440px', height: '900px' }}
      >
        {/* Christmas Market Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${backgroundImage})`,
          }}
        >
          {/* Overlay to darken background slightly */}
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* AR Overlay Content */}
        <div className="relative w-full h-full z-10">
          <CurrentComponent {...navigationProps} />
        </div>

        {/* Global Gaze Reticle */}
        <div
          className="fixed pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: mousePos.x, top: mousePos.y }}
        >
          <GazeReticle active={false} />
        </div>

      </div>

      <div className="mt-4 text-white/60 text-sm">
        Hover to Gaze • Space/Enter to Nodd
      </div>
    </div>
  );
}

export default function App() {
  return (
    <InteractionProvider>
      <AppContent />
    </InteractionProvider>
  );
}