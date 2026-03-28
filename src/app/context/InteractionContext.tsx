import React, { createContext, useContext, useState, ReactNode, useRef } from 'react';

interface InteractionContextType {
    gazeTarget: string | null;
    setGazeTarget: (id: string | null) => void;
    triggerSelection: () => void;
    registerAction: (id: string, action: () => void) => void;
    unregisterAction: (id: string) => void;
}

const InteractionContext = createContext<InteractionContextType | undefined>(undefined);

export const InteractionProvider: React.FC<{ children: ReactNode; onNodd?: () => void }> = ({ children, onNodd }) => {
    const [gazeTarget, setGazeTarget] = useState<string | null>(null);
    const actionsRef = useRef<Record<string, () => void>>({});

    const registerAction = (id: string, action: () => void) => {
        actionsRef.current[id] = action;
    };

    const unregisterAction = (id: string) => {
        delete actionsRef.current[id];
    };

    const triggerSelection = () => {
        if (onNodd) {
            onNodd();
        }
        if (gazeTarget && actionsRef.current[gazeTarget]) {
            actionsRef.current[gazeTarget]();
        }
    };

    return (
        <InteractionContext.Provider value={{ gazeTarget, setGazeTarget, triggerSelection, registerAction, unregisterAction }}>
            {children}
        </InteractionContext.Provider>
    );
};

export const useInteraction = () => {
    const context = useContext(InteractionContext);
    if (context === undefined) {
        throw new Error('useInteraction must be used within an InteractionProvider');
    }
    return context;
};
