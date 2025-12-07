'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Flame, Trophy, Zap } from 'lucide-react';

interface XPNotificationProps {
    show: boolean;
    amount: number;
    streak: number;
}

export function XPNotification({ show, amount, streak }: XPNotificationProps) {
    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.8 }}
                    transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                    style={{
                        position: 'fixed',
                        bottom: '100px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 100,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '14px 24px',
                        borderRadius: '16px',
                        backgroundColor: 'rgba(110, 231, 183, 0.15)',
                        border: '1px solid #6ee7b7',
                        backdropFilter: 'blur(12px)',
                        boxShadow: '0 0 30px rgba(110, 231, 183, 0.3)',
                    }}
                >
                    <motion.div
                        animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.5 }}
                    >
                        <Sparkles size={24} style={{ color: '#6ee7b7' }} />
                    </motion.div>
                    <div>
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{
                                fontFamily: 'Space Mono, monospace',
                                fontSize: '18px',
                                fontWeight: 700,
                                color: '#6ee7b7',
                            }}
                        >
                            +{amount} XP
                        </motion.span>
                        {streak > 1 && (
                            <span style={{
                                marginLeft: '10px',
                                fontSize: '13px',
                                color: '#fcd34d',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                            }}>
                                <Flame size={14} /> {streak} day streak!
                            </span>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}


interface XPDisplayProps {
    totalXP: number;
    level: number;
    progress: number;
    todayXP: number;
    streak: number;
    compact?: boolean;
}

export function XPDisplay({ totalXP, level, progress, todayXP, streak, compact = true }: XPDisplayProps) {
    if (compact) {
        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '8px 14px',
                borderRadius: '12px',
                backgroundColor: 'rgba(56, 189, 248, 0.1)',
                border: '1px solid rgba(56, 189, 248, 0.2)',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Trophy size={16} style={{ color: '#fcd34d' }} />
                    <span style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: '13px',
                        fontWeight: 600,
                        color: '#f0f4f8',
                    }}>
                        Lv.{level}
                    </span>
                </div>
                <div style={{
                    width: '60px',
                    height: '6px',
                    borderRadius: '3px',
                    backgroundColor: '#2d3748',
                    overflow: 'hidden',
                }}>
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        style={{
                            height: '100%',
                            borderRadius: '3px',
                            background: 'linear-gradient(90deg, #38bdf8, #a78bfa)',
                        }}
                    />
                </div>
                <span style={{
                    fontSize: '12px',
                    color: '#9ca3af',
                }}>
                    {totalXP} XP
                </span>
                {streak > 0 && (
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        color: '#fcd34d',
                        fontSize: '12px',
                    }}>
                        <Flame size={14} />
                        {streak}
                    </div>
                )}
            </div>
        );
    }

    // Expanded view (for profile or detailed display)
    return (
        <div style={{
            padding: '20px',
            borderRadius: '16px',
            backgroundColor: '#151b22',
            border: '1px solid #2d3748',
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '14px',
                    background: 'linear-gradient(135deg, #38bdf8, #a78bfa)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    <Trophy size={28} style={{ color: '#fff' }} />
                </div>
                <div>
                    <div style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: '24px',
                        fontWeight: 700,
                        color: '#f0f4f8',
                    }}>
                        Level {level}
                    </div>
                    <div style={{ fontSize: '14px', color: '#9ca3af' }}>
                        {totalXP} total XP
                    </div>
                </div>
            </div>

            {/* Progress bar */}
            <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontSize: '12px', color: '#9ca3af' }}>Progress to Level {level + 1}</span>
                    <span style={{ fontSize: '12px', color: '#38bdf8' }}>{progress}/100 XP</span>
                </div>
                <div style={{
                    height: '8px',
                    borderRadius: '4px',
                    backgroundColor: '#2d3748',
                    overflow: 'hidden',
                }}>
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        style={{
                            height: '100%',
                            borderRadius: '4px',
                            background: 'linear-gradient(90deg, #38bdf8, #a78bfa)',
                        }}
                    />
                </div>
            </div>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: '12px' }}>
                <div style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: '10px',
                    backgroundColor: '#0a0e12',
                    textAlign: 'center',
                }}>
                    <Zap size={18} style={{ color: '#38bdf8', marginBottom: '4px' }} />
                    <div style={{ fontSize: '16px', fontWeight: 600, color: '#f0f4f8' }}>{todayXP}</div>
                    <div style={{ fontSize: '11px', color: '#9ca3af' }}>Today</div>
                </div>
                <div style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: '10px',
                    backgroundColor: '#0a0e12',
                    textAlign: 'center',
                }}>
                    <Flame size={18} style={{ color: '#fcd34d', marginBottom: '4px' }} />
                    <div style={{ fontSize: '16px', fontWeight: 600, color: '#f0f4f8' }}>{streak}</div>
                    <div style={{ fontSize: '11px', color: '#9ca3af' }}>Streak</div>
                </div>
            </div>
        </div>
    );
}
