'use client';

import { useCallback, useState, useMemo, useEffect } from 'react';
import {
    ReactFlow,
    Node,
    Edge,
    Controls,
    Background,
    BackgroundVariant,
    useNodesState,
    useEdgesState,
    useReactFlow,
    ReactFlowProvider,
    MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Settings, X, Zap, MousePointer, BookOpen } from 'lucide-react';
import Link from 'next/link';

import SeedNode from '@/components/nodes/SeedNode';
import AgentNode from '@/components/nodes/AgentNode';
import OutputNode from '@/components/nodes/OutputNode';
import ClarificationPanel from '@/components/ClarificationPanel';
import PromptLibrary from '@/components/PromptLibrary';
import Sidebar, { useEnhancementSettings } from '@/components/Sidebar';
import { XPNotification, XPDisplay } from '@/components/XPSystem';
import { useAppStore } from '@/store/appStore';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { useXP } from '@/hooks/useXP';

// Register custom node types
const nodeTypes = {
    seed: SeedNode,
    agent: AgentNode,
    output: OutputNode,
};

// Initial nodes
const initialNodes: Node[] = [
    {
        id: 'seed',
        type: 'seed',
        position: { x: 100, y: 200 },
        data: {
            label: 'Seed Prompt',
            prompt: '',
        },
    },
];

const initialEdges: Edge[] = [];

// Edge styling
const defaultEdgeOptions = {
    animated: true,
    style: {
        stroke: '#38bdf8',
        strokeWidth: 2,
    },
    markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#38bdf8',
    },
};

interface ClarificationQuestion {
    aspect: string;
    question: string;
}

interface EnhanceResponse {
    status: 'needs_clarification' | 'complete';
    router?: {
        intent: string;
        topic: string;
        confidence: number;
    };
    critic?: {
        clarity_score: number;
        completeness_score: number;
        confidence: number;
        needs_clarification: boolean;
    };
    clarification_type?: string;
    questions?: ClarificationQuestion[];
    originalPrompt?: string;
    enhancedPrompt?: string;
    originalScore?: number;
    enhancedScore?: number;
    error?: string;
}

// Inner component with React Flow hooks
function CanvasInner() {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
    const [isEnhancing, setIsEnhancing] = useState(false);
    const [showClarification, setShowClarification] = useState(false);
    const [currentPrompt, setCurrentPrompt] = useState('');
    const [showOnboarding, setShowOnboarding] = useState(true);
    const [showLibrary, setShowLibrary] = useState(false);
    const [showSidebar, setShowSidebar] = useState(false);
    const [clarificationData, setClarificationData] = useState<{
        type: string;
        questions: ClarificationQuestion[];
    } | null>(null);

    const { setPrompt, setEnhancedPrompt } = useAppStore();
    const { fitView } = useReactFlow();
    const sounds = useSoundEffects();
    const [enhancementSettings, setEnhancementSettings] = useEnhancementSettings();
    const { xpData, awardXP, showNotification, lastAwardedXP, getLevel, getProgressToNextLevel } = useXP();

    // Hide onboarding after first enhancement
    useEffect(() => {
        if (nodes.length > 1) {
            setShowOnboarding(false);
        }
    }, [nodes.length]);

    // Auto-fit view when new nodes are added
    const fitViewToNodes = useCallback(() => {
        setTimeout(() => {
            fitView({ padding: 0.2, duration: 600 });
        }, 100);
    }, [fitView]);

    // Handle prompt change in seed node
    const handlePromptChange = useCallback((prompt: string) => {
        setCurrentPrompt(prompt);
        setPrompt(prompt);
        setNodes((nds) =>
            nds.map((node) =>
                node.id === 'seed'
                    ? { ...node, data: { ...node.data, prompt } }
                    : node
            )
        );
    }, [setNodes, setPrompt]);

    // Main enhancement function
    const handleEnhance = useCallback(async () => {
        if (!currentPrompt.trim()) return;

        setIsEnhancing(true);
        setShowOnboarding(false);
        sounds.playClick();

        // Reset to just seed node
        setNodes([{
            id: 'seed',
            type: 'seed',
            position: { x: 100, y: 200 },
            data: {
                label: 'Seed Prompt',
                prompt: currentPrompt,
                isEnhancing: true,
            },
        }]);
        setEdges([]);

        // Add Router node
        await new Promise((r) => setTimeout(r, 300));
        sounds.playWhoosh();
        setNodes((nds) => [
            ...nds,
            {
                id: 'router',
                type: 'agent',
                position: { x: 450, y: 100 },
                data: {
                    type: 'router',
                    label: 'Router',
                    status: 'thinking',
                    content: 'Analyzing with Llama 3.3 70B...',
                },
            },
        ]);
        setEdges([{ id: 'e-seed-router', source: 'seed', target: 'router', ...defaultEdgeOptions }]);
        fitViewToNodes();

        try {
            // Call the enhance API
            const response = await fetch('/api/enhance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: currentPrompt }),
            });

            const data: EnhanceResponse = await response.json();

            if (data.error) {
                throw new Error(data.error);
            }

            // Update Router with result
            setNodes((nds) =>
                nds.map((node) =>
                    node.id === 'router'
                        ? {
                            ...node,
                            data: {
                                ...node.data,
                                status: 'complete',
                                content: `Intent: ${data.router?.intent || 'analyzed'} | Topic: ${data.router?.topic || 'general'}`,
                            },
                        }
                        : node
                )
            );

            // Add Critic node
            await new Promise((r) => setTimeout(r, 400));
            sounds.playWhoosh();
            setNodes((nds) => [
                ...nds,
                {
                    id: 'critic',
                    type: 'agent',
                    position: { x: 450, y: 300 },
                    data: {
                        type: 'critic',
                        label: 'Critic',
                        status: 'analyzing',
                        content: 'Evaluating clarity...',
                        confidence: data.critic?.confidence || 0,
                    },
                },
            ]);
            setEdges((eds) => [
                ...eds,
                { id: 'e-router-critic', source: 'router', target: 'critic', ...defaultEdgeOptions },
            ]);
            fitViewToNodes();

            await new Promise((r) => setTimeout(r, 500));

            // Update Critic status
            setNodes((nds) =>
                nds.map((node) =>
                    node.id === 'critic'
                        ? {
                            ...node,
                            data: {
                                ...node.data,
                                status: 'complete',
                                content: data.status === 'needs_clarification'
                                    ? `Ambiguity detected. Confidence: ${data.critic?.confidence}%`
                                    : `Analysis complete. Confidence: ${data.critic?.confidence}%`,
                                confidence: data.critic?.confidence || 50,
                            },
                        }
                        : node
                )
            );

            // Check if clarification is needed
            if (data.status === 'needs_clarification') {
                sounds.playNotify();
                setClarificationData({
                    type: data.clarification_type || 'progressive',
                    questions: data.questions || [],
                });
                setShowClarification(true);
                setIsEnhancing(false);
                return;
            }

            // Complete - add Refiner and Output
            await addRefinerAndOutput(data);

        } catch (error) {
            console.error('Enhancement error:', error);
            setNodes((nds) =>
                nds.map((node) => {
                    if (node.id === 'router' || node.id === 'critic') {
                        return {
                            ...node,
                            data: {
                                ...node.data,
                                status: 'complete',
                                content: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        };
                    }
                    if (node.id === 'seed') {
                        return { ...node, data: { ...node.data, isEnhancing: false } };
                    }
                    return node;
                })
            );
            setIsEnhancing(false);
        }
    }, [currentPrompt, setNodes, setEdges, fitViewToNodes, sounds]);

    // Continue with clarification
    const handleClarificationSelect = useCallback(async (selectedId: string, value?: string) => {
        setShowClarification(false);
        setIsEnhancing(true);
        sounds.playClick();

        const clarificationText = value || selectedId;

        // Update Critic to show resolved
        setNodes((nds) =>
            nds.map((node) =>
                node.id === 'critic'
                    ? {
                        ...node,
                        data: {
                            ...node.data,
                            content: 'Ambiguity resolved with user input.',
                            confidence: 95,
                        },
                    }
                    : node
            )
        );

        try {
            // Call API with clarification
            const response = await fetch('/api/enhance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt: currentPrompt,
                    clarification: clarificationText,
                }),
            });

            const data: EnhanceResponse = await response.json();

            if (data.error) {
                throw new Error(data.error);
            }

            // Add Refiner and Output
            await addRefinerAndOutput(data);

        } catch (error) {
            console.error('Enhancement error:', error);
            setIsEnhancing(false);
        }
    }, [currentPrompt, setNodes, sounds]);

    // Helper to add Refiner and Output nodes
    const addRefinerAndOutput = useCallback(async (data: EnhanceResponse) => {
        // Add Refiner node
        await new Promise((r) => setTimeout(r, 400));
        sounds.playWhoosh();
        setNodes((nds) => [
            ...nds,
            {
                id: 'refiner',
                type: 'agent',
                position: { x: 750, y: 200 },
                data: {
                    type: 'refiner',
                    label: 'Refiner',
                    status: 'thinking',
                    content: 'Generating enhanced prompt...',
                },
            },
        ]);
        setEdges((eds) => [
            ...eds,
            { id: 'e-critic-refiner', source: 'critic', target: 'refiner', ...defaultEdgeOptions },
        ]);
        fitViewToNodes();

        // Update Refiner to complete
        await new Promise((r) => setTimeout(r, 600));
        setNodes((nds) =>
            nds.map((node) =>
                node.id === 'refiner'
                    ? {
                        ...node,
                        data: {
                            ...node.data,
                            status: 'complete',
                            content: 'Enhanced prompt generated!',
                        },
                    }
                    : node
            )
        );

        // Add Output node
        await new Promise((r) => setTimeout(r, 400));
        sounds.playSuccess();
        awardXP(25); // Award XP on successful enhancement
        setNodes((nds) => [
            ...nds,
            {
                id: 'output',
                type: 'output',
                position: { x: 1050, y: 200 },
                style: { width: 320, height: 400 },
                data: {
                    originalPrompt: data.originalPrompt || currentPrompt,
                    enhancedPrompt: data.enhancedPrompt || '',
                    originalScore: data.originalScore || 5,
                    enhancedScore: data.enhancedScore || 9,
                    isComplete: true,
                },
            },
        ]);
        setEdges((eds) => [
            ...eds,
            { id: 'e-refiner-output', source: 'refiner', target: 'output', ...defaultEdgeOptions },
        ]);

        // Final fit view
        setTimeout(() => {
            fitView({ padding: 0.15, duration: 800 });
        }, 200);

        // Update seed node
        setNodes((nds) =>
            nds.map((node) =>
                node.id === 'seed'
                    ? { ...node, data: { ...node.data, isEnhancing: false } }
                    : node
            )
        );

        setEnhancedPrompt(data.enhancedPrompt || '');
        setIsEnhancing(false);
    }, [currentPrompt, setNodes, setEdges, setEnhancedPrompt, fitView, fitViewToNodes, sounds, awardXP]);

    // Update seed node with callbacks
    const nodesWithCallbacks = useMemo(() => {
        return nodes.map((node) => {
            if (node.id === 'seed') {
                return {
                    ...node,
                    data: {
                        ...node.data,
                        onPromptChange: handlePromptChange,
                        onEnhance: handleEnhance,
                        isEnhancing,
                    },
                };
            }
            return node;
        });
    }, [nodes, handlePromptChange, handleEnhance, isEnhancing]);

    // Load template into seed node
    const handleLoadTemplate = useCallback((prompt: string) => {
        handlePromptChange(prompt);
        sounds.playClick();
    }, [handlePromptChange, sounds]);

    // Build clarification options
    const clarificationOptions = useMemo(() => {
        if (!clarificationData?.questions?.length) {
            return [
                { id: 'creative', label: 'Creative Writing', description: 'Stories, narratives, artistic expression.' },
                { id: 'technical', label: 'Technical/Instructional', description: 'Guides, documentation, precise instructions.' },
            ];
        }
        return clarificationData.questions.map((q, i) => ({
            id: `option-${i}`,
            label: q.aspect,
            description: q.question,
        }));
    }, [clarificationData]);

    return (
        <div style={{ width: '100vw', height: '100vh', position: 'relative', backgroundColor: 'var(--bg-primary)' }}>
            {/* Onboarding Hint */}
            <AnimatePresence>
                {showOnboarding && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        style={{
                            position: 'absolute',
                            top: '80px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            zIndex: 30,
                            background: 'var(--surface)',
                            border: '1px solid var(--border)',
                            borderRadius: '12px',
                            padding: '16px 24px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '16px',
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)' }}>
                            <MousePointer size={18} />
                        </div>
                        <div>
                            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                                Quick Tip
                            </div>
                            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                                Scroll to zoom • Drag to pan • Enter a prompt and click Enhance
                            </div>
                        </div>
                        <button
                            onClick={() => setShowOnboarding(false)}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--text-secondary)',
                                cursor: 'pointer',
                                padding: '4px',
                            }}
                        >
                            <X size={16} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Top bar */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 20,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px 24px',
                    backgroundColor: 'rgba(10, 14, 18, 0.85)',
                    backdropFilter: 'blur(12px)',
                    borderBottom: '1px solid var(--border)',
                }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <Link
                        href="/"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '8px 12px',
                            borderRadius: '8px',
                            color: 'var(--text-secondary)',
                            textDecoration: 'none',
                            fontSize: '14px',
                            transition: 'all 200ms',
                        }}
                    >
                        <ArrowLeft size={18} />
                        <span>Back</span>
                    </Link>

                    <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border)' }} />

                    <h1 style={{
                        fontFamily: 'Instrument Serif, serif',
                        fontSize: '22px',
                        color: 'var(--text-primary)',
                        fontWeight: 400,
                    }}>
                        Promptopia
                    </h1>

                    {/* API indicator */}
                    <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: 600,
                        backgroundColor: 'rgba(110, 231, 183, 0.15)',
                        color: 'var(--accent-success)',
                    }}>
                        <Zap size={12} />
                        Llama 3.3 70B
                    </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {/* XP Display */}
                    <XPDisplay
                        totalXP={xpData.totalXP}
                        level={getLevel()}
                        progress={getProgressToNextLevel()}
                        todayXP={xpData.todayXP}
                        streak={xpData.streak}
                        compact={true}
                    />

                    {/* Library Button */}
                    <button
                        onClick={() => setShowLibrary(true)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '8px 14px',
                            borderRadius: '10px',
                            border: '1px solid var(--border)',
                            backgroundColor: 'transparent',
                            color: 'var(--text-secondary)',
                            cursor: 'pointer',
                            fontSize: '13px',
                        }}
                    >
                        <BookOpen size={16} />
                        Templates
                    </button>

                    <Link
                        href="/settings"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '40px',
                            height: '40px',
                            borderRadius: '8px',
                            color: 'var(--text-secondary)',
                            transition: 'all 200ms',
                        }}
                    >
                        <Settings size={20} />
                    </Link>
                </div>
            </motion.div>

            {/* React Flow Canvas */}
            <ReactFlow
                nodes={nodesWithCallbacks}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                nodeTypes={nodeTypes}
                defaultEdgeOptions={defaultEdgeOptions}
                fitView
                fitViewOptions={{ padding: 0.3 }}
                minZoom={0.2}
                maxZoom={2}
                proOptions={{ hideAttribution: true }}
            >
                <Background
                    variant={BackgroundVariant.Dots}
                    gap={24}
                    size={1}
                    color="rgba(45, 55, 72, 0.4)"
                />
                <Controls
                    position="bottom-left"
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                        marginBottom: '80px',
                        marginLeft: '20px',
                    }}
                />
            </ReactFlow>

            {/* Status bar */}
            <motion.div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    zIndex: 20,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 24px',
                    backgroundColor: 'rgba(10, 14, 18, 0.85)',
                    backdropFilter: 'blur(12px)',
                    borderTop: '1px solid var(--border)',
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                        style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            backgroundColor: isEnhancing ? 'var(--accent-caution)' : 'var(--accent-success)',
                            animation: isEnhancing ? 'pulse 1.5s infinite' : 'none',
                        }}
                    />
                    <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                        {isEnhancing ? 'Processing with Groq API...' : 'Ready to enhance'}
                    </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                    <span>Nodes: {nodes.length}</span>
                    <span style={{ opacity: 0.5 }}>•</span>
                    <span>Edges: {edges.length}</span>
                </div>
            </motion.div>

            {/* Clarification Panel */}
            <ClarificationPanel
                isOpen={showClarification}
                type={(clarificationData?.type as 'progressive' | 'dialogue' | 'branch' | 'confidence' | 'priority') || 'progressive'}
                question={clarificationData?.questions?.[0]?.question || "What type of output are you aiming for?"}
                context="I detected some ambiguity in your prompt. Please select the option that best matches your intent."
                options={clarificationOptions}
                onSelect={handleClarificationSelect}
                onClose={() => setShowClarification(false)}
            />

            {/* Prompt Library */}
            <PromptLibrary
                isOpen={showLibrary}
                onClose={() => setShowLibrary(false)}
                onSelectTemplate={handleLoadTemplate}
            />

            {/* Sidebar Controls */}
            <Sidebar
                isOpen={showSidebar}
                onToggle={() => setShowSidebar(!showSidebar)}
                settings={enhancementSettings}
                onSettingsChange={setEnhancementSettings}
            />

            {/* XP Notification */}
            <XPNotification
                show={showNotification}
                amount={lastAwardedXP}
                streak={xpData.streak}
            />
        </div>
    );
}

// Wrapper with ReactFlowProvider
export default function CanvasPage() {
    return (
        <ReactFlowProvider>
            <CanvasInner />
        </ReactFlowProvider>
    );
}
