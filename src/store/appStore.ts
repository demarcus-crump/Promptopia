import { create } from 'zustand';

interface AppState {
    // Prompt state
    prompt: string;
    enhancedPrompt: string;
    setPrompt: (prompt: string) => void;
    setEnhancedPrompt: (prompt: string) => void;

    // Enhancement flow state
    isEnhancing: boolean;
    currentAgent: 'idle' | 'router' | 'critic' | 'refiner' | 'complete';
    confidence: number;
    setIsEnhancing: (isEnhancing: boolean) => void;
    setCurrentAgent: (agent: AppState['currentAgent']) => void;
    setConfidence: (confidence: number) => void;

    // HITL clarification state
    showClarification: boolean;
    clarificationData: ClarificationData | null;
    setShowClarification: (show: boolean) => void;
    setClarificationData: (data: ClarificationData | null) => void;

    // UI state
    sidebarOpen: boolean;
    toggleSidebar: () => void;

    // Reset
    reset: () => void;
}

interface ClarificationData {
    type: 'progressive' | 'dialogue' | 'branch' | 'confidence' | 'priority';
    question: string;
    options?: string[];
    context?: string;
}

const initialState = {
    prompt: '',
    enhancedPrompt: '',
    isEnhancing: false,
    currentAgent: 'idle' as const,
    confidence: 0,
    showClarification: false,
    clarificationData: null,
    sidebarOpen: true,
};

export const useAppStore = create<AppState>((set) => ({
    ...initialState,

    setPrompt: (prompt) => set({ prompt }),
    setEnhancedPrompt: (enhancedPrompt) => set({ enhancedPrompt }),

    setIsEnhancing: (isEnhancing) => set({ isEnhancing }),
    setCurrentAgent: (currentAgent) => set({ currentAgent }),
    setConfidence: (confidence) => set({ confidence }),

    setShowClarification: (showClarification) => set({ showClarification }),
    setClarificationData: (clarificationData) => set({ clarificationData }),

    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

    reset: () => set(initialState),
}));

// Animation state store
interface AnimationState {
    heroAnimated: boolean;
    setHeroAnimated: (animated: boolean) => void;
}

export const useAnimationStore = create<AnimationState>((set) => ({
    heroAnimated: false,
    setHeroAnimated: (heroAnimated) => set({ heroAnimated }),
}));
