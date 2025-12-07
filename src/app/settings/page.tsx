'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Key, Volume2, VolumeX, Save, Check, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';

interface ApiKeys {
    groqKey: string;
    openrouterKey: string;
}

export default function SettingsPage() {
    const [keys, setKeys] = useState<ApiKeys>({ groqKey: '', openrouterKey: '' });
    const [showGroqKey, setShowGroqKey] = useState(false);
    const [showOpenrouterKey, setShowOpenrouterKey] = useState(false);
    const [soundEnabled, setSoundEnabled] = useState(true);
    const [saved, setSaved] = useState(false);
    const [useOwnKeys, setUseOwnKeys] = useState(false);

    // Load settings from localStorage
    useEffect(() => {
        const savedKeys = localStorage.getItem('promptopia_keys');
        const savedSound = localStorage.getItem('promptopia_sound');
        const savedUseOwn = localStorage.getItem('promptopia_use_own_keys');

        if (savedKeys) {
            try {
                setKeys(JSON.parse(savedKeys));
            } catch (e) {
                console.error('Failed to parse saved keys');
            }
        }
        if (savedSound !== null) {
            setSoundEnabled(savedSound === 'true');
        }
        if (savedUseOwn !== null) {
            setUseOwnKeys(savedUseOwn === 'true');
        }
    }, []);

    const handleSave = () => {
        localStorage.setItem('promptopia_keys', JSON.stringify(keys));
        localStorage.setItem('promptopia_sound', String(soundEnabled));
        localStorage.setItem('promptopia_use_own_keys', String(useOwnKeys));
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const inputStyle = {
        width: '100%',
        padding: '14px 16px',
        paddingRight: '48px',
        backgroundColor: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: '10px',
        color: 'var(--text-primary)',
        fontSize: '14px',
        fontFamily: 'Fira Code, monospace',
        outline: 'none',
        transition: 'border-color 200ms',
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: 'var(--bg-primary)',
            padding: '24px',
        }}>
            {/* Header */}
            <motion.div
                style={{
                    maxWidth: '640px',
                    margin: '0 auto',
                    marginBottom: '48px',
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Link
                    href="/canvas"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: 'var(--text-secondary)',
                        textDecoration: 'none',
                        fontSize: '14px',
                        marginBottom: '32px',
                        transition: 'color 200ms',
                    }}
                >
                    <ArrowLeft size={18} />
                    Back to Canvas
                </Link>

                <h1 style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '32px',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    marginBottom: '8px',
                }}>
                    Settings
                </h1>
                <p style={{
                    fontSize: '16px',
                    color: 'var(--text-secondary)',
                }}>
                    Configure your Promptopia experience
                </p>
            </motion.div>

            {/* Settings Sections */}
            <div style={{ maxWidth: '640px', margin: '0 auto' }}>
                {/* BYOK Section */}
                <motion.section
                    style={{
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: '16px',
                        padding: '32px',
                        marginBottom: '24px',
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '10px',
                            backgroundColor: 'rgba(167, 139, 250, 0.15)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--accent-info)',
                        }}>
                            <Key size={20} />
                        </div>
                        <div>
                            <h2 style={{
                                fontFamily: 'Space Mono, monospace',
                                fontSize: '18px',
                                fontWeight: 700,
                                color: 'var(--text-primary)',
                                marginBottom: '4px',
                            }}>
                                Bring Your Own Keys
                            </h2>
                            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                                Use your own API keys for unlimited usage
                            </p>
                        </div>
                    </div>

                    {/* Toggle */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '16px',
                        backgroundColor: 'var(--bg-secondary)',
                        borderRadius: '10px',
                        marginBottom: '24px',
                    }}>
                        <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>
                            Use my own API keys
                        </span>
                        <button
                            onClick={() => setUseOwnKeys(!useOwnKeys)}
                            style={{
                                width: '48px',
                                height: '28px',
                                borderRadius: '14px',
                                border: 'none',
                                backgroundColor: useOwnKeys ? 'var(--accent-primary)' : 'var(--border)',
                                cursor: 'pointer',
                                position: 'relative',
                                transition: 'background-color 200ms',
                            }}
                        >
                            <div style={{
                                width: '22px',
                                height: '22px',
                                borderRadius: '50%',
                                backgroundColor: 'white',
                                position: 'absolute',
                                top: '3px',
                                left: useOwnKeys ? '23px' : '3px',
                                transition: 'left 200ms',
                            }} />
                        </button>
                    </div>

                    {/* API Key Inputs */}
                    <div style={{
                        opacity: useOwnKeys ? 1 : 0.5,
                        pointerEvents: useOwnKeys ? 'auto' : 'none',
                        transition: 'opacity 200ms',
                    }}>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '13px',
                                fontWeight: 600,
                                color: 'var(--text-secondary)',
                                marginBottom: '8px',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                            }}>
                                Groq API Key
                            </label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showGroqKey ? 'text' : 'password'}
                                    value={keys.groqKey}
                                    onChange={(e) => setKeys({ ...keys, groqKey: e.target.value })}
                                    placeholder="gsk_..."
                                    style={inputStyle}
                                />
                                <button
                                    onClick={() => setShowGroqKey(!showGroqKey)}
                                    style={{
                                        position: 'absolute',
                                        right: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        background: 'none',
                                        border: 'none',
                                        color: 'var(--text-secondary)',
                                        cursor: 'pointer',
                                        padding: '4px',
                                    }}
                                >
                                    {showGroqKey ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                                Get your key at <a href="https://console.groq.com" target="_blank" rel="noopener" style={{ color: 'var(--accent-primary)' }}>console.groq.com</a>
                            </p>
                        </div>

                        <div>
                            <label style={{
                                display: 'block',
                                fontSize: '13px',
                                fontWeight: 600,
                                color: 'var(--text-secondary)',
                                marginBottom: '8px',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                            }}>
                                OpenRouter API Key (Optional)
                            </label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showOpenrouterKey ? 'text' : 'password'}
                                    value={keys.openrouterKey}
                                    onChange={(e) => setKeys({ ...keys, openrouterKey: e.target.value })}
                                    placeholder="sk-or-..."
                                    style={inputStyle}
                                />
                                <button
                                    onClick={() => setShowOpenrouterKey(!showOpenrouterKey)}
                                    style={{
                                        position: 'absolute',
                                        right: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        background: 'none',
                                        border: 'none',
                                        color: 'var(--text-secondary)',
                                        cursor: 'pointer',
                                        padding: '4px',
                                    }}
                                >
                                    {showOpenrouterKey ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                                For multi-model support at <a href="https://openrouter.ai" target="_blank" rel="noopener" style={{ color: 'var(--accent-primary)' }}>openrouter.ai</a>
                            </p>
                        </div>
                    </div>
                </motion.section>

                {/* Sound Section */}
                <motion.section
                    style={{
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: '16px',
                        padding: '32px',
                        marginBottom: '24px',
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '10px',
                                backgroundColor: 'rgba(56, 189, 248, 0.15)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--accent-primary)',
                            }}>
                                {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                            </div>
                            <div>
                                <h2 style={{
                                    fontFamily: 'Space Mono, monospace',
                                    fontSize: '18px',
                                    fontWeight: 700,
                                    color: 'var(--text-primary)',
                                    marginBottom: '4px',
                                }}>
                                    Sound Effects
                                </h2>
                                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                                    Audio feedback during enhancement
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => setSoundEnabled(!soundEnabled)}
                            style={{
                                width: '48px',
                                height: '28px',
                                borderRadius: '14px',
                                border: 'none',
                                backgroundColor: soundEnabled ? 'var(--accent-primary)' : 'var(--border)',
                                cursor: 'pointer',
                                position: 'relative',
                                transition: 'background-color 200ms',
                            }}
                        >
                            <div style={{
                                width: '22px',
                                height: '22px',
                                borderRadius: '50%',
                                backgroundColor: 'white',
                                position: 'absolute',
                                top: '3px',
                                left: soundEnabled ? '23px' : '3px',
                                transition: 'left 200ms',
                            }} />
                        </button>
                    </div>
                </motion.section>

                {/* Save Button */}
                <motion.button
                    onClick={handleSave}
                    style={{
                        width: '100%',
                        padding: '16px',
                        borderRadius: '12px',
                        border: 'none',
                        backgroundColor: saved ? 'var(--accent-success)' : 'var(--accent-primary)',
                        color: saved ? 'white' : '#0a0e12',
                        fontSize: '16px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'all 200ms',
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    {saved ? (
                        <>
                            <Check size={20} />
                            Saved!
                        </>
                    ) : (
                        <>
                            <Save size={20} />
                            Save Settings
                        </>
                    )}
                </motion.button>

                {/* Info Note */}
                <motion.p
                    style={{
                        textAlign: 'center',
                        fontSize: '13px',
                        color: 'var(--text-secondary)',
                        marginTop: '24px',
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    Your API keys are stored locally in your browser and never sent to our servers.
                </motion.p>
            </div>
        </div>
    );
}
