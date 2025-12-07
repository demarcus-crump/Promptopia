'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';

// Symbol sets for the decode effect
const SYMBOLS = ['◆', '∑', '■', '∫', '●', 'π', '△', 'Ω', '∞', '◇', '※', '⬡'];

interface KineticTextProps {
    text: string;
    className?: string;
    delay?: number;
    heroStyle?: boolean;
}

export default function KineticText({
    text,
    className = '',
    delay = 0,
    heroStyle = false
}: KineticTextProps) {
    // Generate DETERMINISTIC symbols for each character to avoid hydration mismatch
    // Uses character code + index for consistent server/client rendering
    const charData = useMemo(() => {
        return text.split('').map((char, i) => {
            const charCode = char.charCodeAt(0);
            const symbolIndex1 = (charCode + i) % SYMBOLS.length;
            const symbolIndex2 = (charCode + i + 5) % SYMBOLS.length;
            return {
                char,
                symbol1: SYMBOLS[symbolIndex1],
                symbol2: SYMBOLS[symbolIndex2],
            };
        });
    }, [text]);

    return (
        <span
            className={className}
            style={heroStyle ? { fontFamily: 'Instrument Serif, serif' } : undefined}
        >
            {charData.map((data, i) => (
                <motion.span
                    key={i}
                    style={{ display: 'inline-block' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.6,
                        delay: delay + i * 0.05,
                        ease: [0.4, 0, 0.2, 1],
                    }}
                >
                    {data.char === ' ' ? '\u00A0' : (
                        <motion.span
                            style={{ position: 'relative', display: 'inline-block' }}
                            animate={{
                                opacity: [0.5, 1, 0.8, 1],
                                scale: [0.8, 1.05, 0.95, 1],
                            }}
                            transition={{
                                duration: 0.6,
                                delay: delay + i * 0.05,
                                times: [0, 0.3, 0.6, 1],
                                ease: [0.4, 0, 0.2, 1],
                            }}
                        >
                            {/* Glow effect behind character */}
                            <motion.span
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    filter: 'blur(4px)',
                                    color: 'var(--accent-primary)',
                                }}
                                animate={{
                                    opacity: [0, 0.5, 0],
                                }}
                                transition={{
                                    duration: 1.2,
                                    delay: delay + i * 0.05 + 0.4,
                                    ease: 'easeOut',
                                }}
                            >
                                {data.char}
                            </motion.span>

                            {/* The actual character with decode animation */}
                            <DecodeCharacter
                                finalChar={data.char}
                                symbol1={data.symbol1}
                                symbol2={data.symbol2}
                                delay={delay + i * 0.05}
                            />
                        </motion.span>
                    )}
                </motion.span>
            ))}
        </span>
    );
}

// Individual character decode animation
function DecodeCharacter({
    finalChar,
    symbol1,
    symbol2,
    delay,
}: {
    finalChar: string;
    symbol1: string;
    symbol2: string;
    delay: number;
}) {
    return (
        <motion.span
            animate={{
                opacity: [0, 1, 1, 1, 1],
            }}
            transition={{
                duration: 0.6,
                delay,
                ease: [0.4, 0, 0.2, 1],
            }}
        >
            <motion.span
                initial={{ display: 'inline' }}
                animate={{
                    display: ['inline', 'inline', 'none'],
                }}
                transition={{
                    duration: 0.2,
                    delay,
                    times: [0, 0.99, 1],
                }}
            >
                {symbol1}
            </motion.span>
            <motion.span
                initial={{ display: 'none' }}
                animate={{
                    display: ['none', 'inline', 'inline', 'none'],
                }}
                transition={{
                    duration: 0.4,
                    delay: delay + 0.15,
                    times: [0, 0.01, 0.99, 1],
                }}
            >
                {symbol2}
            </motion.span>
            <motion.span
                initial={{ display: 'none' }}
                animate={{
                    display: ['none', 'inline'],
                }}
                transition={{
                    duration: 0.2,
                    delay: delay + 0.4,
                    times: [0, 1],
                }}
            >
                {finalChar}
            </motion.span>
        </motion.span>
    );
}

// Simpler version for subtitles - FIXED with inline margin
export function KineticSubtext({
    text,
    className = '',
    delay = 0
}: {
    text: string;
    className?: string;
    delay?: number;
}) {
    const words = text.split(' ');

    return (
        <span className={className}>
            {words.map((word, wordIndex) => (
                <motion.span
                    key={wordIndex}
                    style={{
                        display: 'inline-block',
                        marginRight: '0.35em', // EXPLICIT margin for word spacing
                    }}
                    initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{
                        duration: 0.5,
                        delay: delay + wordIndex * 0.1,
                        ease: [0.4, 0, 0.2, 1],
                    }}
                >
                    {word}
                </motion.span>
            ))}
        </span>
    );
}
