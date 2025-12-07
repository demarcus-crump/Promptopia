'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, ChevronRight, Sparkles, Target, FileText, Gauge } from 'lucide-react';

interface EnhancementSettings {
    tone: number; // 0 = casual, 100 = professional
    style: 'concise' | 'balanced' | 'detailed' | 'creative';
    length: number; // 0 = short, 100 = long
    focus: string[];
}

interface SidebarProps {
    isOpen: boolean;
    onToggle: () => void;
    settings: EnhancementSettings;
    onSettingsChange: (settings: EnhancementSettings) => void;
}

const focusOptions = [
    { id: 'clarity', label: 'Clarity', description: 'Easy to understand' },
    { id: 'specificity', label: 'Specificity', description: 'Precise details' },
    { id: 'context', label: 'Context', description: 'Background info' },
    { id: 'examples', label: 'Examples', description: 'Practical demos' },
    { id: 'structure', label: 'Structure', description: 'Well organized' },
    { id: 'constraints', label: 'Constraints', description: 'Clear limits' },
];

const styleOptions = [
    { id: 'concise', label: 'Concise', icon: '⚡' },
    { id: 'balanced', label: 'Balanced', icon: '⚖️' },
    { id: 'detailed', label: 'Detailed', icon: '📝' },
    { id: 'creative', label: 'Creative', icon: '✨' },
];

export default function Sidebar({ isOpen, onToggle, settings, onSettingsChange }: SidebarProps) {
    const updateSetting = <K extends keyof EnhancementSettings>(key: K, value: EnhancementSettings[K]) => {
        onSettingsChange({ ...settings, [key]: value });
    };

    const toggleFocus = (id: string) => {
        const newFocus = settings.focus.includes(id)
            ? settings.focus.filter(f => f !== id)
            : [...settings.focus, id];
        updateSetting('focus', newFocus);
    };

    const getToneLabel = (value: number) => {
        if (value < 33) return 'Casual';
        if (value < 66) return 'Neutral';
        return 'Professional';
    };

    const getLengthLabel = (value: number) => {
        if (value < 33) return 'Short';
        if (value < 66) return 'Medium';
        return 'Long';
    };

    return (
        <>
            {/* Toggle Button (when closed) */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        onClick={onToggle}
                        style={{
                            position: 'fixed',
                            right: '24px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            zIndex: 30,
                            width: '48px',
                            height: '48px',
                            borderRadius: '14px',
                            border: '1px solid #2d3748',
                            backgroundColor: '#151b22',
                            color: '#9ca3af',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                        }}
                        whileHover={{ backgroundColor: '#1f2937', color: '#38bdf8' }}
                    >
                        <Settings size={22} />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Sidebar Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            bottom: 0,
                            width: '320px',
                            zIndex: 35,
                            backgroundColor: '#151b22',
                            borderLeft: '1px solid #2d3748',
                            display: 'flex',
                            flexDirection: 'column',
                            boxShadow: '-4px 0 24px rgba(0, 0, 0, 0.3)',
                        }}
                    >
                        {/* Header */}
                        <div style={{
                            padding: '20px',
                            borderBottom: '1px solid #2d3748',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '10px',
                                    backgroundColor: 'rgba(56, 189, 248, 0.15)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}>
                                    <Sparkles size={18} style={{ color: '#38bdf8' }} />
                                </div>
                                <div>
                                    <h3 style={{
                                        fontFamily: 'Space Mono, monospace',
                                        fontSize: '15px',
                                        fontWeight: 700,
                                        color: '#f0f4f8',
                                        margin: 0,
                                    }}>
                                        Enhancement
                                    </h3>
                                    <p style={{ fontSize: '12px', color: '#9ca3af', margin: 0 }}>
                                        Fine-tune output
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={onToggle}
                                style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '8px',
                                    border: 'none',
                                    backgroundColor: 'transparent',
                                    color: '#9ca3af',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>

                        {/* Controls */}
                        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
                            {/* Tone Slider */}
                            <div style={{ marginBottom: '28px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                    <Target size={16} style={{ color: '#38bdf8' }} />
                                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#f0f4f8' }}>
                                        Tone
                                    </span>
                                    <span style={{
                                        marginLeft: 'auto',
                                        fontSize: '12px',
                                        padding: '2px 8px',
                                        borderRadius: '6px',
                                        backgroundColor: '#38bdf820',
                                        color: '#38bdf8',
                                    }}>
                                        {getToneLabel(settings.tone)}
                                    </span>
                                </div>
                                <div style={{ position: 'relative', paddingTop: '8px' }}>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        marginBottom: '8px',
                                        fontSize: '11px',
                                        color: '#9ca3af',
                                    }}>
                                        <span>Casual</span>
                                        <span>Professional</span>
                                    </div>
                                    <div style={{
                                        position: 'relative',
                                        height: '8px',
                                        borderRadius: '4px',
                                        backgroundColor: '#2d3748',
                                    }}>
                                        <div style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            height: '100%',
                                            width: `${settings.tone}%`,
                                            borderRadius: '4px',
                                            background: 'linear-gradient(90deg, #38bdf8, #a78bfa)',
                                        }} />
                                    </div>
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={settings.tone}
                                        onChange={(e) => updateSetting('tone', Number(e.target.value))}
                                        style={{
                                            position: 'absolute',
                                            top: '24px',
                                            left: 0,
                                            width: '100%',
                                            height: '24px',
                                            opacity: 0,
                                            cursor: 'pointer',
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Style Selector */}
                            <div style={{ marginBottom: '28px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                    <FileText size={16} style={{ color: '#6ee7b7' }} />
                                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#f0f4f8' }}>
                                        Style
                                    </span>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                                    {styleOptions.map((style) => (
                                        <button
                                            key={style.id}
                                            onClick={() => updateSetting('style', style.id as EnhancementSettings['style'])}
                                            style={{
                                                padding: '12px',
                                                borderRadius: '10px',
                                                border: `1px solid ${settings.style === style.id ? '#6ee7b7' : '#2d3748'}`,
                                                backgroundColor: settings.style === style.id ? 'rgba(110, 231, 183, 0.1)' : 'transparent',
                                                color: settings.style === style.id ? '#6ee7b7' : '#9ca3af',
                                                cursor: 'pointer',
                                                textAlign: 'center',
                                                fontSize: '13px',
                                            }}
                                        >
                                            <span style={{ display: 'block', fontSize: '18px', marginBottom: '4px' }}>{style.icon}</span>
                                            {style.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Length Slider */}
                            <div style={{ marginBottom: '28px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                    <Gauge size={16} style={{ color: '#fcd34d' }} />
                                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#f0f4f8' }}>
                                        Length
                                    </span>
                                    <span style={{
                                        marginLeft: 'auto',
                                        fontSize: '12px',
                                        padding: '2px 8px',
                                        borderRadius: '6px',
                                        backgroundColor: '#fcd34d20',
                                        color: '#fcd34d',
                                    }}>
                                        {getLengthLabel(settings.length)}
                                    </span>
                                </div>
                                <div style={{ position: 'relative', paddingTop: '8px' }}>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        marginBottom: '8px',
                                        fontSize: '11px',
                                        color: '#9ca3af',
                                    }}>
                                        <span>Short</span>
                                        <span>Long</span>
                                    </div>
                                    <div style={{
                                        position: 'relative',
                                        height: '8px',
                                        borderRadius: '4px',
                                        backgroundColor: '#2d3748',
                                    }}>
                                        <div style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            height: '100%',
                                            width: `${settings.length}%`,
                                            borderRadius: '4px',
                                            background: 'linear-gradient(90deg, #fcd34d, #f97316)',
                                        }} />
                                    </div>
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={settings.length}
                                        onChange={(e) => updateSetting('length', Number(e.target.value))}
                                        style={{
                                            position: 'absolute',
                                            top: '24px',
                                            left: 0,
                                            width: '100%',
                                            height: '24px',
                                            opacity: 0,
                                            cursor: 'pointer',
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Focus Areas */}
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                    <Sparkles size={16} style={{ color: '#a78bfa' }} />
                                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#f0f4f8' }}>
                                        Focus Areas
                                    </span>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {focusOptions.map((option) => (
                                        <button
                                            key={option.id}
                                            onClick={() => toggleFocus(option.id)}
                                            style={{
                                                padding: '8px 14px',
                                                borderRadius: '20px',
                                                border: `1px solid ${settings.focus.includes(option.id) ? '#a78bfa' : '#2d3748'}`,
                                                backgroundColor: settings.focus.includes(option.id) ? 'rgba(167, 139, 250, 0.15)' : 'transparent',
                                                color: settings.focus.includes(option.id) ? '#a78bfa' : '#9ca3af',
                                                cursor: 'pointer',
                                                fontSize: '12px',
                                            }}
                                            title={option.description}
                                        >
                                            {option.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div style={{
                            padding: '16px 20px',
                            borderTop: '1px solid #2d3748',
                            display: 'flex',
                            gap: '10px',
                        }}>
                            <button
                                onClick={() => onSettingsChange({
                                    tone: 50,
                                    style: 'balanced',
                                    length: 50,
                                    focus: ['clarity'],
                                })}
                                style={{
                                    flex: 1,
                                    padding: '12px',
                                    borderRadius: '10px',
                                    border: '1px solid #2d3748',
                                    backgroundColor: 'transparent',
                                    color: '#9ca3af',
                                    cursor: 'pointer',
                                    fontSize: '13px',
                                }}
                            >
                                Reset
                            </button>
                            <button
                                onClick={onToggle}
                                style={{
                                    flex: 1,
                                    padding: '12px',
                                    borderRadius: '10px',
                                    border: 'none',
                                    backgroundColor: '#38bdf8',
                                    color: '#0a0e12',
                                    cursor: 'pointer',
                                    fontSize: '13px',
                                    fontWeight: 600,
                                }}
                            >
                                Apply
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

// Hook for using enhancement settings
export function useEnhancementSettings() {
    const [settings, setSettings] = useState<EnhancementSettings>({
        tone: 50,
        style: 'balanced',
        length: 50,
        focus: ['clarity'],
    });

    // Load from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('promptopia-enhancement-settings');
        if (saved) {
            try {
                setSettings(JSON.parse(saved));
            } catch {
                // ignore parse errors
            }
        }
    }, []);

    // Save to localStorage when settings change
    useEffect(() => {
        localStorage.setItem('promptopia-enhancement-settings', JSON.stringify(settings));
    }, [settings]);

    return [settings, setSettings] as const;
}
