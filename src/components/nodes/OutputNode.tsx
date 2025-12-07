'use client';

import { memo, useState, useCallback } from 'react';
import { Handle, Position, NodeResizer } from '@xyflow/react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Copy, Download, Share2, Sparkles, X, Maximize2 } from 'lucide-react';

interface OutputNodeData {
    originalPrompt?: string;
    enhancedPrompt?: string;
    originalScore?: number;
    enhancedScore?: number;
    isComplete?: boolean;
}

interface OutputNodeProps {
    data: OutputNodeData;
    selected?: boolean;
}

function OutputNode({ data, selected }: OutputNodeProps) {
    const [copied, setCopied] = useState(false);
    const [viewMode, setViewMode] = useState<'enhanced' | 'diff'>('enhanced');
    const [isExpanded, setIsExpanded] = useState(false);

    const scoreDiff = (data.enhancedScore || 0) - (data.originalScore || 0);

    const handleCopy = async () => {
        if (data.enhancedPrompt) {
            await navigator.clipboard.writeText(data.enhancedPrompt);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    // Stop wheel events from propagating to React Flow
    const handleWheel = useCallback((e: React.WheelEvent) => {
        e.stopPropagation();
    }, []);

    // Double-click to expand
    const handleDoubleClick = useCallback(() => {
        if (data.isComplete) {
            setIsExpanded(true);
        }
    }, [data.isComplete]);

    return (
        <>
            {/* NodeResizer - OUTSIDE of motion wrapper, at top level */}
            <NodeResizer
                isVisible={selected}
                minWidth={300}
                minHeight={320}
                handleStyle={{
                    width: 10,
                    height: 10,
                    backgroundColor: '#6ee7b7',
                    border: '2px solid #141a20',
                    borderRadius: 2,
                }}
                lineStyle={{
                    borderColor: '#6ee7b7',
                    borderWidth: 1,
                }}
            />

            {/* Main node wrapper - will resize with NodeResizer */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                onDoubleClick={handleDoubleClick}
                style={{
                    width: '100%',
                    height: '100%',
                    minWidth: 300,
                    minHeight: 320,
                    position: 'relative',
                }}
            >
                {/* Success glow */}
                {data.isComplete && (
                    <div
                        style={{
                            position: 'absolute',
                            inset: -10,
                            borderRadius: 24,
                            background: 'radial-gradient(circle, rgba(110, 231, 183, 0.25) 0%, transparent 70%)',
                            filter: 'blur(15px)',
                            pointerEvents: 'none',
                            zIndex: -1,
                        }}
                    />
                )}

                {/* Main node container - fills parent */}
                <div
                    style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: 16,
                        padding: 20,
                        backgroundColor: '#141a20',
                        // Use individual border properties to avoid CSS conflict
                        borderStyle: 'solid',
                        borderTopWidth: 3,
                        borderTopColor: '#6ee7b7',
                        borderRightWidth: 2,
                        borderRightColor: data.isComplete ? '#6ee7b7' : '#2a3441',
                        borderBottomWidth: 2,
                        borderBottomColor: data.isComplete ? '#6ee7b7' : '#2a3441',
                        borderLeftWidth: 2,
                        borderLeftColor: data.isComplete ? '#6ee7b7' : '#2a3441',
                        boxShadow: data.isComplete
                            ? '0 0 30px rgba(110, 231, 183, 0.3)'
                            : '0 12px 24px rgba(0, 0, 0, 0.2)',
                        cursor: data.isComplete ? 'pointer' : 'default',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                    }}
                >
                    {/* Header */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexShrink: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div
                                style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: 10,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    backgroundColor: 'rgba(110, 231, 183, 0.2)',
                                    flexShrink: 0,
                                }}
                            >
                                {data.isComplete ? (
                                    <CheckCircle size={18} color="#6ee7b7" />
                                ) : (
                                    <Sparkles size={18} color="#6ee7b7" />
                                )}
                            </div>
                            <div>
                                <h4 style={{
                                    fontFamily: 'Space Mono, monospace',
                                    fontSize: 13,
                                    fontWeight: 700,
                                    color: '#f8fafc',
                                    margin: 0,
                                }}>
                                    Enhanced Prompt
                                </h4>
                                <span style={{
                                    fontSize: 11,
                                    color: data.isComplete ? '#6ee7b7' : '#94a3b8',
                                }}>
                                    {data.isComplete ? 'Double-click to expand' : 'Processing...'}
                                </span>
                            </div>
                        </div>

                        {/* Score badge */}
                        {data.isComplete && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                <Maximize2 size={14} color="#94a3b8" />
                                <div
                                    style={{
                                        padding: '4px 10px',
                                        borderRadius: 16,
                                        fontSize: 11,
                                        fontWeight: 600,
                                        backgroundColor: 'rgba(110, 231, 183, 0.2)',
                                        color: '#6ee7b7',
                                    }}
                                >
                                    +{scoreDiff} ✨
                                </div>
                            </div>
                        )}
                    </div>

                    {/* View toggle */}
                    <div
                        style={{
                            display: 'flex',
                            gap: 4,
                            padding: 4,
                            borderRadius: 8,
                            marginBottom: 12,
                            backgroundColor: '#0a0e12',
                            flexShrink: 0,
                        }}
                    >
                        {['enhanced', 'diff'].map((mode) => (
                            <button
                                key={mode}
                                onClick={(e) => { e.stopPropagation(); setViewMode(mode as 'enhanced' | 'diff'); }}
                                style={{
                                    flex: 1,
                                    padding: '6px 10px',
                                    borderRadius: 6,
                                    border: 'none',
                                    fontSize: 11,
                                    fontWeight: 500,
                                    textTransform: 'capitalize',
                                    cursor: 'pointer',
                                    backgroundColor: viewMode === mode ? '#1e293b' : 'transparent',
                                    color: viewMode === mode ? '#f8fafc' : '#94a3b8',
                                }}
                            >
                                {mode === 'diff' ? 'Compare' : mode}
                            </button>
                        ))}
                    </div>

                    {/* Content area - GROWS TO FILL AVAILABLE SPACE */}
                    <div
                        onWheel={handleWheel}
                        style={{
                            flex: 1,
                            minHeight: 80,
                            padding: 12,
                            borderRadius: 8,
                            backgroundColor: '#0a0e12',
                            color: '#f8fafc',
                            fontSize: 12,
                            lineHeight: 1.6,
                            overflowY: 'auto',
                            overflowX: 'hidden',
                            marginBottom: 12,
                        }}
                    >
                        {viewMode === 'enhanced' ? (
                            <p style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                                {data.enhancedPrompt || (
                                    <span style={{ color: '#94a3b8' }}>Waiting for enhancement...</span>
                                )}
                            </p>
                        ) : (
                            <div>
                                <div style={{ marginBottom: 8 }}>
                                    <span style={{ fontSize: 10, fontWeight: 600, color: '#ef4444' }}>- Original:</span>
                                    <p style={{ margin: '4px 0 0 0', textDecoration: 'line-through', opacity: 0.6, color: '#94a3b8', wordBreak: 'break-word' }}>
                                        {data.originalPrompt || 'No original'}
                                    </p>
                                </div>
                                <div>
                                    <span style={{ fontSize: 10, fontWeight: 600, color: '#6ee7b7' }}>+ Enhanced:</span>
                                    <p style={{ margin: '4px 0 0 0', color: '#6ee7b7', wordBreak: 'break-word' }}>
                                        {data.enhancedPrompt || 'Waiting...'}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Score comparison */}
                    {data.isComplete && (
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 20,
                            marginBottom: 12,
                            fontSize: 11,
                            flexShrink: 0,
                        }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ color: '#94a3b8' }}>Original</div>
                                <div style={{ fontWeight: 700, color: '#f8fafc' }}>{data.originalScore}/10</div>
                            </div>
                            <div style={{ color: '#6ee7b7', fontSize: 14 }}>→</div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ color: '#94a3b8' }}>Enhanced</div>
                                <div style={{ fontWeight: 700, color: '#6ee7b7' }}>{data.enhancedScore}/10</div>
                            </div>
                        </div>
                    )}

                    {/* Action buttons */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, flexShrink: 0 }}>
                        {[
                            { icon: Copy, label: 'Copy', onClick: handleCopy, active: copied },
                            { icon: Download, label: 'Save', onClick: () => { } },
                            { icon: Share2, label: 'Share', onClick: () => { } },
                        ].map((action, i) => (
                            <button
                                key={i}
                                onClick={(e) => { e.stopPropagation(); action.onClick(); }}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: 4,
                                    padding: 8,
                                    borderRadius: 8,
                                    border: 'none',
                                    backgroundColor: 'transparent',
                                    color: action.active ? '#6ee7b7' : '#94a3b8',
                                    cursor: 'pointer',
                                }}
                            >
                                <action.icon size={14} />
                                <span style={{ fontSize: 10 }}>
                                    {action.active ? 'Copied!' : action.label}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Input handle */}
                <Handle
                    type="target"
                    position={Position.Left}
                    style={{
                        width: 12,
                        height: 12,
                        backgroundColor: '#6ee7b7',
                        border: '2px solid #141a20',
                    }}
                />
            </motion.div>

            {/* EXPANDED VIEW MODAL */}
            <AnimatePresence>
                {isExpanded && (
                    <div
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            zIndex: 9999,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        {/* Backdrop */}
                        <motion.div
                            style={{
                                position: 'absolute',
                                inset: 0,
                                backgroundColor: 'rgba(10, 14, 18, 0.9)',
                                backdropFilter: 'blur(12px)',
                            }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsExpanded(false)}
                        />

                        {/* Modal */}
                        <motion.div
                            style={{
                                position: 'relative',
                                width: '90%',
                                maxWidth: 700,
                                maxHeight: '80vh',
                                backgroundColor: '#141a20',
                                border: '2px solid #6ee7b7',
                                borderRadius: 20,
                                overflow: 'hidden',
                                display: 'flex',
                                flexDirection: 'column',
                                boxShadow: '0 0 60px rgba(110, 231, 183, 0.3)',
                            }}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '20px 24px',
                                borderBottom: '1px solid #2a3441',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <CheckCircle size={24} color="#6ee7b7" />
                                    <div>
                                        <h3 style={{
                                            fontFamily: 'Space Mono, monospace',
                                            fontSize: 18,
                                            fontWeight: 700,
                                            color: '#f8fafc',
                                            margin: 0,
                                        }}>
                                            Enhanced Prompt
                                        </h3>
                                        <span style={{ fontSize: 13, color: '#6ee7b7' }}>
                                            Score: {data.originalScore}/10 → {data.enhancedScore}/10 (+{scoreDiff})
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsExpanded(false)}
                                    style={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 10,
                                        border: 'none',
                                        backgroundColor: '#1e293b',
                                        color: '#94a3b8',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Modal Content */}
                            <div style={{ flex: 1, padding: 24, overflowY: 'auto' }}>
                                {/* Original Prompt */}
                                <div style={{ marginBottom: 24 }}>
                                    <h4 style={{
                                        fontSize: 12,
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                        color: '#94a3b8',
                                        marginBottom: 12,
                                    }}>
                                        Original Prompt
                                    </h4>
                                    <div style={{
                                        padding: 16,
                                        borderRadius: 10,
                                        backgroundColor: '#0a0e12',
                                        border: '1px solid #2a3441',
                                        color: '#94a3b8',
                                        fontSize: 14,
                                        lineHeight: 1.7,
                                    }}>
                                        {data.originalPrompt || 'No original prompt'}
                                    </div>
                                </div>

                                {/* Enhanced Prompt */}
                                <div>
                                    <h4 style={{
                                        fontSize: 12,
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                        color: '#6ee7b7',
                                        marginBottom: 12,
                                    }}>
                                        Enhanced Prompt
                                    </h4>
                                    <div style={{
                                        padding: 16,
                                        borderRadius: 10,
                                        backgroundColor: 'rgba(110, 231, 183, 0.08)',
                                        border: '1px solid #6ee7b7',
                                        color: '#f8fafc',
                                        fontSize: 14,
                                        lineHeight: 1.7,
                                        whiteSpace: 'pre-wrap',
                                    }}>
                                        {data.enhancedPrompt || 'Waiting...'}
                                    </div>
                                </div>
                            </div>

                            {/* Modal Footer */}
                            <div style={{
                                display: 'flex',
                                gap: 12,
                                padding: '20px 24px',
                                borderTop: '1px solid #2a3441',
                            }}>
                                <button
                                    onClick={handleCopy}
                                    style={{
                                        flex: 1,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: 8,
                                        padding: 14,
                                        borderRadius: 10,
                                        border: 'none',
                                        backgroundColor: '#38bdf8',
                                        color: '#0a0e12',
                                        fontSize: 14,
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                    }}
                                >
                                    <Copy size={18} />
                                    {copied ? 'Copied!' : 'Copy Enhanced Prompt'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}

export default memo(OutputNode);
