'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, GitBranch, CheckSquare, Sliders, ArrowRight, Lightbulb, Zap, Target } from 'lucide-react';

type ClarificationType = 'progressive' | 'dialogue' | 'branch' | 'confidence' | 'priority';

interface ClarificationOption {
    id: string;
    label: string;
    description?: string;
    confidence?: number; // For confidence type
    children?: ClarificationOption[]; // For branch type
}

interface ClarificationPanelProps {
    isOpen: boolean;
    type: ClarificationType;
    question: string;
    options?: ClarificationOption[];
    context?: string;
    onSelect: (selectedId: string, value?: string) => void;
    onClose: () => void;
}

export default function ClarificationPanel({
    isOpen,
    type,
    question,
    options = [],
    context,
    onSelect,
    onClose,
}: ClarificationPanelProps) {
    const [dialogueInput, setDialogueInput] = useState('');
    const [dialogueMessages, setDialogueMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([
        { role: 'ai', text: 'I need a bit more context to give you the best result. Can you elaborate?' }
    ]);
    const [priorityValue, setPriorityValue] = useState(50);
    const [selectedConfidence, setSelectedConfidence] = useState<string[]>([]);
    const [expandedBranch, setExpandedBranch] = useState<string | null>(null);

    const handleSubmitDialogue = () => {
        if (dialogueInput.trim()) {
            setDialogueMessages(prev => [...prev, { role: 'user', text: dialogueInput }]);
            onSelect('dialogue', dialogueInput);
            setDialogueInput('');
        }
    };

    const handlePrioritySubmit = () => {
        onSelect('priority', priorityValue.toString());
    };

    const toggleConfidenceOption = (id: string) => {
        setSelectedConfidence(prev =>
            prev.includes(id)
                ? prev.filter(x => x !== id)
                : [...prev, id]
        );
    };

    const handleConfidenceConfirm = () => {
        if (selectedConfidence.length > 0) {
            onSelect('confidence', selectedConfidence.join(','));
        }
    };

    const getTypeInfo = (t: ClarificationType) => {
        const info = {
            progressive: { title: 'Quick Choice', color: '#38bdf8', icon: Zap },
            dialogue: { title: 'Let\'s Chat', color: '#a78bfa', icon: MessageCircle },
            branch: { title: 'Choose Your Path', color: '#6ee7b7', icon: GitBranch },
            confidence: { title: 'Verify Understanding', color: '#fcd34d', icon: CheckSquare },
            priority: { title: 'Set Priorities', color: '#38bdf8', icon: Sliders },
        };
        return info[t];
    };

    const typeInfo = getTypeInfo(type);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        style={{
                            position: 'fixed',
                            inset: 0,
                            zIndex: 40,
                            backgroundColor: 'rgba(10, 14, 18, 0.85)',
                            backdropFilter: 'blur(12px)',
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    />

                    {/* Centered Modal */}
                    <motion.div
                        style={{
                            position: 'fixed',
                            inset: 0,
                            zIndex: 50,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '24px',
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            style={{
                                width: '100%',
                                maxWidth: type === 'branch' ? '700px' : '560px',
                                maxHeight: '85vh',
                                overflow: 'hidden',
                                backgroundColor: '#151b22',
                                border: `2px solid ${typeInfo.color}`,
                                borderRadius: '24px',
                                boxShadow: `0 0 60px ${typeInfo.color}30, 0 25px 50px -12px rgba(0, 0, 0, 0.6)`,
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                            initial={{ scale: 0.9, y: 30 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 30 }}
                            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                        >
                            {/* Header */}
                            <div style={{
                                padding: '24px 28px',
                                borderBottom: '1px solid #2d3748',
                                display: 'flex',
                                alignItems: 'flex-start',
                                justifyContent: 'space-between',
                            }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                                        <div style={{
                                            width: '32px',
                                            height: '32px',
                                            borderRadius: '8px',
                                            backgroundColor: `${typeInfo.color}20`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}>
                                            <typeInfo.icon size={16} style={{ color: typeInfo.color }} />
                                        </div>
                                        <span style={{
                                            fontSize: '12px',
                                            fontWeight: 600,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.1em',
                                            color: typeInfo.color,
                                        }}>
                                            {typeInfo.title}
                                        </span>
                                    </div>
                                    <h3 style={{
                                        fontFamily: 'Space Mono, monospace',
                                        fontSize: '20px',
                                        fontWeight: 700,
                                        color: '#f0f4f8',
                                        lineHeight: 1.4,
                                    }}>
                                        {question}
                                    </h3>
                                    {context && (
                                        <p style={{ fontSize: '14px', color: '#9ca3af', marginTop: '8px' }}>
                                            {context}
                                        </p>
                                    )}
                                </div>
                                <button
                                    onClick={onClose}
                                    style={{
                                        width: '36px',
                                        height: '36px',
                                        borderRadius: '10px',
                                        border: 'none',
                                        backgroundColor: '#1f2937',
                                        color: '#9ca3af',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Content */}
                            <div style={{ padding: '24px 28px', overflowY: 'auto', flex: 1 }}>

                                {/* TYPE 1: PROGRESSIVE - Card choices */}
                                {type === 'progressive' && (
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                                        {options.map((option, i) => (
                                            <motion.button
                                                key={option.id}
                                                onClick={() => onSelect(option.id)}
                                                style={{
                                                    padding: '24px',
                                                    borderRadius: '16px',
                                                    border: '1px solid #2d3748',
                                                    backgroundColor: '#0a0e12',
                                                    textAlign: 'left',
                                                    cursor: 'pointer',
                                                    position: 'relative',
                                                    overflow: 'hidden',
                                                }}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                                whileHover={{
                                                    scale: 1.02,
                                                    borderColor: '#38bdf8',
                                                    boxShadow: '0 0 20px rgba(56, 189, 248, 0.2)',
                                                }}
                                            >
                                                <div style={{
                                                    position: 'absolute',
                                                    top: 0,
                                                    left: 0,
                                                    right: 0,
                                                    height: '3px',
                                                    background: `linear-gradient(90deg, ${typeInfo.color}, ${typeInfo.color}80)`,
                                                }} />
                                                <div style={{
                                                    width: '40px',
                                                    height: '40px',
                                                    borderRadius: '10px',
                                                    backgroundColor: `${typeInfo.color}15`,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    marginBottom: '16px',
                                                }}>
                                                    <Target size={20} style={{ color: typeInfo.color }} />
                                                </div>
                                                <h4 style={{
                                                    fontFamily: 'Space Mono, monospace',
                                                    fontSize: '15px',
                                                    fontWeight: 700,
                                                    color: '#f0f4f8',
                                                    marginBottom: '8px',
                                                }}>
                                                    {option.label}
                                                </h4>
                                                {option.description && (
                                                    <p style={{ fontSize: '13px', color: '#9ca3af', margin: 0, lineHeight: 1.5 }}>
                                                        {option.description}
                                                    </p>
                                                )}
                                            </motion.button>
                                        ))}
                                    </div>
                                )}

                                {/* TYPE 2: DIALOGUE - Chat interface */}
                                {type === 'dialogue' && (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                        {/* Messages */}
                                        <div style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '12px',
                                            maxHeight: '300px',
                                            overflowY: 'auto',
                                            padding: '4px',
                                        }}>
                                            {dialogueMessages.map((msg, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    style={{
                                                        display: 'flex',
                                                        justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                                    }}
                                                >
                                                    <div style={{
                                                        maxWidth: '80%',
                                                        padding: '14px 18px',
                                                        borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                                                        backgroundColor: msg.role === 'user' ? '#38bdf8' : '#1f2937',
                                                        color: msg.role === 'user' ? '#0a0e12' : '#f0f4f8',
                                                        fontSize: '14px',
                                                        lineHeight: 1.5,
                                                    }}>
                                                        {msg.text}
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>

                                        {/* Quick replies */}
                                        {options.length > 0 && (
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                                {options.map((opt) => (
                                                    <button
                                                        key={opt.id}
                                                        onClick={() => {
                                                            setDialogueMessages(prev => [...prev, { role: 'user', text: opt.label }]);
                                                            onSelect(opt.id);
                                                        }}
                                                        style={{
                                                            padding: '10px 16px',
                                                            borderRadius: '20px',
                                                            border: '1px solid #38bdf8',
                                                            backgroundColor: 'transparent',
                                                            color: '#38bdf8',
                                                            fontSize: '13px',
                                                            cursor: 'pointer',
                                                        }}
                                                    >
                                                        {opt.label}
                                                    </button>
                                                ))}
                                            </div>
                                        )}

                                        {/* Input */}
                                        <div style={{ display: 'flex', gap: '12px' }}>
                                            <input
                                                type="text"
                                                value={dialogueInput}
                                                onChange={(e) => setDialogueInput(e.target.value)}
                                                placeholder="Type your response..."
                                                onKeyDown={(e) => e.key === 'Enter' && handleSubmitDialogue()}
                                                style={{
                                                    flex: 1,
                                                    padding: '14px 18px',
                                                    borderRadius: '12px',
                                                    border: '1px solid #2d3748',
                                                    backgroundColor: '#0a0e12',
                                                    color: '#f0f4f8',
                                                    fontSize: '14px',
                                                    outline: 'none',
                                                }}
                                            />
                                            <button
                                                onClick={handleSubmitDialogue}
                                                disabled={!dialogueInput.trim()}
                                                style={{
                                                    padding: '14px 24px',
                                                    borderRadius: '12px',
                                                    border: 'none',
                                                    backgroundColor: dialogueInput.trim() ? '#38bdf8' : '#2d3748',
                                                    color: dialogueInput.trim() ? '#0a0e12' : '#9ca3af',
                                                    fontSize: '14px',
                                                    fontWeight: 600,
                                                    cursor: dialogueInput.trim() ? 'pointer' : 'not-allowed',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                }}
                                            >
                                                Send <ArrowRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* TYPE 3: BRANCH - Tree visualization */}
                                {type === 'branch' && (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            marginBottom: '8px',
                                            color: '#9ca3af',
                                            fontSize: '13px',
                                        }}>
                                            <Lightbulb size={14} />
                                            <span>Select the direction that best matches your intent</span>
                                        </div>
                                        {options.map((option, i) => (
                                            <motion.div
                                                key={option.id}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                            >
                                                <button
                                                    onClick={() => {
                                                        if (option.children && option.children.length > 0) {
                                                            setExpandedBranch(expandedBranch === option.id ? null : option.id);
                                                        } else {
                                                            onSelect(option.id);
                                                        }
                                                    }}
                                                    style={{
                                                        width: '100%',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '16px',
                                                        padding: '18px 20px',
                                                        borderRadius: '14px',
                                                        border: `1px solid ${expandedBranch === option.id ? '#6ee7b7' : '#2d3748'}`,
                                                        backgroundColor: expandedBranch === option.id ? 'rgba(110, 231, 183, 0.08)' : '#0a0e12',
                                                        textAlign: 'left',
                                                        cursor: 'pointer',
                                                    }}
                                                >
                                                    <div style={{
                                                        width: '40px',
                                                        height: '40px',
                                                        borderRadius: '10px',
                                                        backgroundColor: '#6ee7b720',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        flexShrink: 0,
                                                    }}>
                                                        <GitBranch size={18} style={{ color: '#6ee7b7' }} />
                                                    </div>
                                                    <div style={{ flex: 1 }}>
                                                        <span style={{ fontSize: '15px', fontWeight: 600, color: '#f0f4f8' }}>
                                                            {option.label}
                                                        </span>
                                                        {option.description && (
                                                            <p style={{ fontSize: '13px', color: '#9ca3af', margin: '4px 0 0 0' }}>
                                                                {option.description}
                                                            </p>
                                                        )}
                                                    </div>
                                                    {option.children && option.children.length > 0 && (
                                                        <motion.div
                                                            animate={{ rotate: expandedBranch === option.id ? 90 : 0 }}
                                                        >
                                                            <ArrowRight size={18} style={{ color: '#9ca3af' }} />
                                                        </motion.div>
                                                    )}
                                                </button>

                                                {/* Sub-branches */}
                                                <AnimatePresence>
                                                    {expandedBranch === option.id && option.children && (
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            style={{
                                                                marginLeft: '56px',
                                                                marginTop: '8px',
                                                                borderLeft: '2px solid #6ee7b750',
                                                                paddingLeft: '16px',
                                                                display: 'flex',
                                                                flexDirection: 'column',
                                                                gap: '8px',
                                                            }}
                                                        >
                                                            {option.children.map((child, j) => (
                                                                <motion.button
                                                                    key={child.id}
                                                                    initial={{ opacity: 0, x: -10 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    transition={{ delay: j * 0.05 }}
                                                                    onClick={() => onSelect(child.id)}
                                                                    style={{
                                                                        padding: '12px 16px',
                                                                        borderRadius: '10px',
                                                                        border: '1px solid #2d3748',
                                                                        backgroundColor: '#151b22',
                                                                        textAlign: 'left',
                                                                        cursor: 'pointer',
                                                                        color: '#f0f4f8',
                                                                        fontSize: '14px',
                                                                    }}
                                                                >
                                                                    {child.label}
                                                                </motion.button>
                                                            ))}
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}

                                {/* TYPE 4: CONFIDENCE - Checklist with bars */}
                                {type === 'confidence' && (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                        <p style={{ fontSize: '13px', color: '#9ca3af', margin: 0 }}>
                                            Select all that apply to your request:
                                        </p>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                            {options.map((option, i) => (
                                                <motion.button
                                                    key={option.id}
                                                    onClick={() => toggleConfidenceOption(option.id)}
                                                    style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '14px',
                                                        padding: '16px 18px',
                                                        borderRadius: '12px',
                                                        border: `1px solid ${selectedConfidence.includes(option.id) ? '#6ee7b7' : '#2d3748'}`,
                                                        backgroundColor: selectedConfidence.includes(option.id) ? 'rgba(110, 231, 183, 0.1)' : '#0a0e12',
                                                        textAlign: 'left',
                                                        cursor: 'pointer',
                                                        width: '100%',
                                                    }}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: i * 0.05 }}
                                                    whileHover={{ borderColor: '#6ee7b7' }}
                                                >
                                                    <div style={{
                                                        width: '24px',
                                                        height: '24px',
                                                        borderRadius: '6px',
                                                        border: `2px solid ${selectedConfidence.includes(option.id) ? '#6ee7b7' : '#2d3748'}`,
                                                        backgroundColor: selectedConfidence.includes(option.id) ? '#6ee7b7' : 'transparent',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        flexShrink: 0,
                                                    }}>
                                                        {selectedConfidence.includes(option.id) && (
                                                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                                                <path d="M3 7L6 10L11 4" stroke="#0a0e12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <div style={{ flex: 1 }}>
                                                        <span style={{ fontSize: '14px', color: '#f0f4f8', fontWeight: 500 }}>
                                                            {option.label}
                                                        </span>
                                                        {option.confidence !== undefined && (
                                                            <div style={{ marginTop: '8px' }}>
                                                                <div style={{
                                                                    height: '4px',
                                                                    borderRadius: '2px',
                                                                    backgroundColor: '#2d3748',
                                                                    overflow: 'hidden',
                                                                }}>
                                                                    <div style={{
                                                                        width: `${option.confidence}%`,
                                                                        height: '100%',
                                                                        backgroundColor: option.confidence > 70 ? '#6ee7b7' : option.confidence > 40 ? '#fcd34d' : '#f87171',
                                                                        borderRadius: '2px',
                                                                    }} />
                                                                </div>
                                                                <span style={{ fontSize: '11px', color: '#9ca3af' }}>
                                                                    {option.confidence}% confidence
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </motion.button>
                                            ))}
                                        </div>
                                        <button
                                            onClick={handleConfidenceConfirm}
                                            disabled={selectedConfidence.length === 0}
                                            style={{
                                                marginTop: '8px',
                                                padding: '16px',
                                                borderRadius: '12px',
                                                border: 'none',
                                                backgroundColor: selectedConfidence.length > 0 ? '#6ee7b7' : '#2d3748',
                                                color: selectedConfidence.length > 0 ? '#0a0e12' : '#9ca3af',
                                                fontSize: '15px',
                                                fontWeight: 600,
                                                cursor: selectedConfidence.length > 0 ? 'pointer' : 'not-allowed',
                                            }}
                                        >
                                            Confirm Selection ({selectedConfidence.length})
                                        </button>
                                    </div>
                                )}

                                {/* TYPE 5: PRIORITY - Slider interface */}
                                {type === 'priority' && (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                                        {/* Main slider */}
                                        <div>
                                            <div style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                marginBottom: '16px',
                                            }}>
                                                {['Concise', 'Balanced', 'Detailed'].map((label, i) => (
                                                    <span
                                                        key={i}
                                                        style={{
                                                            fontSize: '13px',
                                                            fontWeight: Math.abs(priorityValue - (i * 50)) < 25 ? 600 : 400,
                                                            color: Math.abs(priorityValue - (i * 50)) < 25 ? '#38bdf8' : '#9ca3af',
                                                        }}
                                                    >
                                                        {label}
                                                    </span>
                                                ))}
                                            </div>
                                            <div style={{ position: 'relative', padding: '10px 0' }}>
                                                <div style={{
                                                    position: 'absolute',
                                                    top: '50%',
                                                    left: 0,
                                                    right: 0,
                                                    height: '8px',
                                                    borderRadius: '4px',
                                                    backgroundColor: '#2d3748',
                                                    transform: 'translateY(-50%)',
                                                }}>
                                                    <div style={{
                                                        width: `${priorityValue}%`,
                                                        height: '100%',
                                                        borderRadius: '4px',
                                                        background: 'linear-gradient(90deg, #38bdf8, #a78bfa)',
                                                    }} />
                                                </div>
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max="100"
                                                    value={priorityValue}
                                                    onChange={(e) => setPriorityValue(Number(e.target.value))}
                                                    style={{
                                                        width: '100%',
                                                        height: '28px',
                                                        appearance: 'none',
                                                        background: 'transparent',
                                                        cursor: 'pointer',
                                                        position: 'relative',
                                                        zIndex: 2,
                                                    }}
                                                />
                                            </div>
                                            <p style={{ fontSize: '13px', color: '#9ca3af', textAlign: 'center', marginTop: '8px' }}>
                                                Current: <strong style={{ color: '#38bdf8' }}>
                                                    {priorityValue < 33 ? 'Concise' : priorityValue < 66 ? 'Balanced' : 'Detailed'}
                                                </strong>
                                            </p>
                                        </div>

                                        {/* Additional priorities checklist */}
                                        {options.length > 0 && (
                                            <div>
                                                <p style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '12px' }}>
                                                    Select additional focus areas:
                                                </p>
                                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                                    {options.map((opt) => (
                                                        <button
                                                            key={opt.id}
                                                            onClick={() => toggleConfidenceOption(opt.id)}
                                                            style={{
                                                                padding: '10px 16px',
                                                                borderRadius: '20px',
                                                                border: `1px solid ${selectedConfidence.includes(opt.id) ? '#38bdf8' : '#2d3748'}`,
                                                                backgroundColor: selectedConfidence.includes(opt.id) ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
                                                                color: selectedConfidence.includes(opt.id) ? '#38bdf8' : '#9ca3af',
                                                                fontSize: '13px',
                                                                cursor: 'pointer',
                                                            }}
                                                        >
                                                            {opt.label}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        <button
                                            onClick={handlePrioritySubmit}
                                            style={{
                                                padding: '16px',
                                                borderRadius: '12px',
                                                border: 'none',
                                                backgroundColor: '#38bdf8',
                                                color: '#0a0e12',
                                                fontSize: '15px',
                                                fontWeight: 600,
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '8px',
                                            }}
                                        >
                                            Apply Preferences <ArrowRight size={18} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
