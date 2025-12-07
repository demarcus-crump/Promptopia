'use client';

import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { motion } from 'framer-motion';
import { Router, Eye, Wand2 } from 'lucide-react';

type AgentType = 'router' | 'critic' | 'refiner';

interface AgentNodeData {
    type: AgentType;
    label: string;
    status: 'idle' | 'thinking' | 'analyzing' | 'complete';
    content?: string;
    confidence?: number;
}

interface AgentNodeProps {
    data: AgentNodeData;
    selected?: boolean;
}

const agentConfig = {
    router: {
        icon: Router,
        color: '#fcd34d',
        title: 'Router Agent',
    },
    critic: {
        icon: Eye,
        color: '#a78bfa',
        title: 'Critic Agent',
    },
    refiner: {
        icon: Wand2,
        color: '#6ee7b7',
        title: 'Refiner Agent',
    },
};

function AgentNode({ data, selected }: AgentNodeProps) {
    const config = agentConfig[data.type];
    const Icon = config.icon;

    const statusText: Record<string, string> = {
        idle: 'Waiting...',
        thinking: 'Thinking...',
        analyzing: 'Analyzing...',
        complete: 'Complete',
    };

    return (
        <motion.div
            style={{ position: 'relative' }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
                duration: 0.5,
                ease: [0.4, 0, 0.2, 1],
                delay: data.type === 'router' ? 0 : data.type === 'critic' ? 0.1 : 0.2,
            }}
        >
            {/* Processing pulse effect */}
            {(data.status === 'thinking' || data.status === 'analyzing') && (
                <motion.div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 16,
                        background: `radial-gradient(circle, ${config.color}30 0%, transparent 70%)`,
                        filter: 'blur(15px)',
                    }}
                    animate={{
                        opacity: [0.3, 0.6, 0.3],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            )}

            {/* Main node */}
            <div
                style={{
                    position: 'relative',
                    width: 260,
                    borderRadius: 16,
                    padding: 24,
                    backgroundColor: '#151b22',
                    borderStyle: 'solid',
                    borderWidth: 2,
                    borderColor: config.color,
                    borderTopWidth: 3,
                    boxShadow: data.status === 'complete'
                        ? `0 0 20px ${config.color}40`
                        : '0 8px 16px rgba(0, 0, 0, 0.15)',
                    transition: 'all 300ms',
                }}
            >
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <div
                        style={{
                            width: 36,
                            height: 36,
                            borderRadius: 10,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: `${config.color}20`,
                            flexShrink: 0,
                        }}
                    >
                        <Icon size={18} color={config.color} />
                    </div>
                    <div>
                        <h4
                            style={{
                                fontFamily: 'Space Mono, monospace',
                                fontSize: 13,
                                fontWeight: 700,
                                color: '#f8fafc',
                                margin: 0,
                            }}
                        >
                            {config.title}
                        </h4>
                        <span style={{ fontSize: 11, color: '#9ca3af' }}>
                            {statusText[data.status]}
                        </span>
                    </div>
                </div>

                {/* Status indicator */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <motion.div
                        style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: config.color,
                        }}
                        animate={data.status === 'thinking' || data.status === 'analyzing' ? {
                            opacity: [1, 0.4, 1],
                        } : {}}
                        transition={{
                            duration: 1,
                            repeat: Infinity,
                        }}
                    />
                    <span style={{
                        fontSize: 12,
                        fontWeight: 500,
                        textTransform: 'capitalize',
                        color: config.color,
                    }}>
                        {data.status}
                    </span>
                </div>

                {/* Content area */}
                {data.content && (
                    <div
                        style={{
                            padding: 12,
                            borderRadius: 8,
                            fontSize: 12,
                            lineHeight: 1.5,
                            maxHeight: 80,
                            overflowY: 'auto',
                            backgroundColor: '#0a0e12',
                            color: '#9ca3af',
                        }}
                    >
                        {data.content}
                    </div>
                )}

                {/* Confidence meter for critic */}
                {data.type === 'critic' && typeof data.confidence === 'number' && (
                    <div style={{ marginTop: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                            <span style={{ color: '#9ca3af' }}>Confidence</span>
                            <span style={{ color: config.color }}>{data.confidence}%</span>
                        </div>
                        <div
                            style={{
                                height: 6,
                                borderRadius: 3,
                                overflow: 'hidden',
                                backgroundColor: '#0a0e12',
                            }}
                        >
                            <motion.div
                                style={{
                                    height: '100%',
                                    borderRadius: 3,
                                    backgroundColor: config.color,
                                }}
                                initial={{ width: 0 }}
                                animate={{ width: `${data.confidence}%` }}
                                transition={{ duration: 0.8, ease: 'easeOut' }}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Handles */}
            <Handle
                type="target"
                position={Position.Left}
                style={{
                    width: 12,
                    height: 12,
                    backgroundColor: config.color,
                    border: '2px solid #151b22',
                }}
            />
            <Handle
                type="source"
                position={Position.Right}
                style={{
                    width: 12,
                    height: 12,
                    backgroundColor: config.color,
                    border: '2px solid #151b22',
                }}
            />
        </motion.div>
    );
}

export default memo(AgentNode);
