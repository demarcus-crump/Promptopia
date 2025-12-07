'use client';

import { memo, useState, useCallback } from 'react';
import { Handle, Position } from '@xyflow/react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface SeedNodeData {
    label?: string;
    prompt?: string;
    onPromptChange?: (prompt: string) => void;
    onEnhance?: () => void;
    isEnhancing?: boolean;
}

interface SeedNodeProps {
    data: SeedNodeData;
    selected?: boolean;
}

function SeedNode({ data, selected }: SeedNodeProps) {
    const [localPrompt, setLocalPrompt] = useState(data.prompt || '');
    const maxChars = 5000;

    const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const value = e.target.value;
        if (value.length <= maxChars) {
            setLocalPrompt(value);
            data.onPromptChange?.(value);
        }
    }, [data]);

    const handleEnhance = useCallback(() => {
        if (localPrompt.trim() && !data.isEnhancing) {
            data.onEnhance?.();
        }
    }, [localPrompt, data]);

    return (
        <motion.div
            style={{ position: 'relative' }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
            {/* Outer glow ring */}
            <motion.div
                style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(56, 189, 248, 0.3) 0%, transparent 70%)',
                    filter: 'blur(20px)',
                    transform: 'scale(1.5)',
                }}
                animate={{
                    opacity: [0.5, 0.8, 0.5],
                    scale: [1.4, 1.6, 1.4],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            {/* Main node container */}
            <div
                style={{
                    position: 'relative',
                    width: 320,
                    minHeight: 300,
                    borderRadius: 24,
                    padding: 24,
                    backgroundColor: '#151b22',
                    border: `2px solid ${selected ? '#38bdf8' : '#2d3748'}`,
                    boxShadow: selected
                        ? '0 0 30px rgba(56, 189, 248, 0.4)'
                        : '0 12px 24px rgba(0, 0, 0, 0.2)',
                    transition: 'all 300ms',
                }}
            >
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                    <div
                        style={{
                            width: 36,
                            height: 36,
                            borderRadius: 10,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: 'rgba(56, 189, 248, 0.2)',
                            flexShrink: 0,
                        }}
                    >
                        <Sparkles size={18} color="#38bdf8" />
                    </div>
                    <span
                        style={{
                            fontFamily: 'Space Mono, monospace',
                            fontSize: 14,
                            fontWeight: 700,
                            color: '#f8fafc',
                        }}
                    >
                        Seed Prompt
                    </span>
                </div>

                {/* Textarea */}
                <textarea
                    value={localPrompt}
                    onChange={handleChange}
                    onWheel={(e) => e.stopPropagation()}
                    placeholder="What do you want to prompt for?"
                    style={{
                        width: '100%',
                        height: 120,
                        backgroundColor: 'transparent',
                        border: '1px solid #2d3748',
                        borderRadius: 8,
                        padding: 12,
                        fontSize: 14,
                        resize: 'none',
                        outline: 'none',
                        color: '#f0f4f8',
                        fontFamily: 'inherit',
                    }}
                />

                {/* Character counter */}
                <div
                    style={{
                        fontSize: 12,
                        textAlign: 'right',
                        marginTop: 8,
                        marginBottom: 16,
                        color: '#9ca3af',
                    }}
                >
                    {localPrompt.length}/{maxChars}
                </div>

                {/* Enhance button */}
                <motion.button
                    onClick={handleEnhance}
                    disabled={!localPrompt.trim() || data.isEnhancing}
                    style={{
                        width: '100%',
                        padding: '14px 32px',
                        borderRadius: 8,
                        border: 'none',
                        backgroundColor: '#38bdf8',
                        color: 'white',
                        fontSize: 16,
                        fontWeight: 600,
                        cursor: localPrompt.trim() && !data.isEnhancing ? 'pointer' : 'not-allowed',
                        opacity: !localPrompt.trim() || data.isEnhancing ? 0.5 : 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                        boxShadow: '0 4px 12px rgba(56, 189, 248, 0.2)',
                    }}
                    whileHover={{ scale: localPrompt.trim() && !data.isEnhancing ? 1.03 : 1 }}
                    whileTap={{ scale: localPrompt.trim() && !data.isEnhancing ? 0.98 : 1 }}
                >
                    {data.isEnhancing ? (
                        <>
                            <motion.div
                                style={{
                                    width: 16,
                                    height: 16,
                                    border: '2px solid white',
                                    borderTopColor: 'transparent',
                                    borderRadius: '50%',
                                }}
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            />
                            Enhancing...
                        </>
                    ) : (
                        <>
                            <Sparkles size={16} />
                            Enhance
                        </>
                    )}
                </motion.button>
            </div>

            {/* Output handle */}
            <Handle
                type="source"
                position={Position.Right}
                style={{
                    width: 12,
                    height: 12,
                    backgroundColor: '#38bdf8',
                    border: '2px solid #151b22',
                }}
            />
        </motion.div>
    );
}

export default memo(SeedNode);
