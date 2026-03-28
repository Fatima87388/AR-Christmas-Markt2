import React, { useEffect, useRef } from 'react';
import { useInteraction } from '../context/InteractionContext';

interface InteractiveElementProps {
    id: string; // Unique ID for the element
    children: React.ReactNode;
    onSelect: () => void;
    className?: string;
}

export const InteractiveElement: React.FC<InteractiveElementProps> = ({ id, children, onSelect, className }) => {
    const { setGazeTarget, gazeTarget, registerAction, unregisterAction } = useInteraction();
    const elementRef = useRef<HTMLDivElement>(null);
    const isGazed = gazeTarget === id;

    useEffect(() => {
        registerAction(id, onSelect);
        return () => unregisterAction(id);
    }, [id, onSelect, registerAction, unregisterAction]);

    const handleMouseEnter = () => {
        setGazeTarget(id);
    };

    const handleMouseLeave = () => {
        if (gazeTarget === id) {
            setGazeTarget(null);
        }
    };

    // We need a way to trigger onSelect when the global "Nodd" happens while this is gazed.
    // The global listener in App/Provider will handling calling the logic, but it needs to know WHAT is selected.
    // Actually, a better pattern might be: The Provider knows the `gazeTarget` ID. 
    // When Nodd happens, the Provider (or App) needs to find the registered callback for that ID.
    // 
    // Let's adjust the strategy slightly:
    // We can use a custom event or a registry in the context.
    // OR, this component subscribes to the trigger.

    // Let's keep it simple: We'll add a registry to the context in a future step if needed, 
    // BUT for now, let's make this component listen to a custom event or simpler:
    // The 'Nodd' gesture checks the globally active ID. 
    // How does it execute the callback?

    // Refined Strategy:
    // The Context should accept "registrations" of actions.

    // For this initial step, let's stick to the plan but realize we need a mechanism to fire the callback.
    // Let's modify InteractionContext to hold a registry of callbacks. 

    // Actually, to avoid complex context updates, let's just make the InteractiveElement listen to a global event dispatch
    // OR, simpler: The App component listens to keys, calls `triggerSelection()` on context. 
    // `triggerSelection` fires an event? No.

    // Let's pause and implement a registry pattern in the Context in the NEXT step (modifying the file I just wrote or am writing).
    // Wait, I can't modify it in the same turn easily if strictly sequential implies file lock? No, I can overwrite.

    // Let's write the "Client" side here assuming context has `registerAction(id, callback)`.

    return (
        <div
            ref={elementRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={className}
            style={{ cursor: 'none' }} // Hide default cursor if we want pure simulation, but user wants mouse to simulate gaze
        >
            {/* We can modify children or just wrap them. 
          If isGazed, maybe we pass that down? 
          For now, just wrap.
       */}
            {children}
        </div>
    );
};
