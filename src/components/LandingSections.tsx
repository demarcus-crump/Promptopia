'use client';

import { motion, useInView } from 'framer-motion';
import { Diamond, Handshake, Sparkles, ChevronRight } from 'lucide-react';
import { useState, useRef } from 'react';

// Feature Card Component - BOLDER
interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    accentColor: string;
    delay?: number;
}

export function FeatureCard({
    icon,
    title,
    description,
    accentColor,
    delay = 0
}: FeatureCardProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                borderRadius: '20px',
                padding: '40px 32px',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'default',
            }}
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] }}
            whileHover={{
                y: -8,
                boxShadow: `0 20px 40px rgba(0, 0, 0, 0.3), 0 0 0 1px ${accentColor}40`,
            }}
        >
            {/* Accent line at top */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: accentColor,
            }} />

            {/* Icon */}
            <div
                style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '24px',
                    backgroundColor: `${accentColor}15`,
                    color: accentColor,
                }}
            >
                {icon}
            </div>

            {/* Title */}
            <h3 style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: '22px',
                fontWeight: 700,
                marginBottom: '16px',
                color: 'var(--text-primary)',
            }}>
                {title}
            </h3>

            {/* Description */}
            <p style={{
                fontSize: '15px',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
                margin: 0,
            }}>
                {description}
            </p>
        </motion.div>
    );
}

// Feature Cards Section - BOLDER with scroll animation
export function FeaturesSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const features = [
        {
            icon: <Diamond size={28} />,
            title: "Transparency Redefined",
            description: "Watch AI reason about your prompt in real-time. See exactly how decisions are made in our glass box experience.",
            accentColor: "#a78bfa",
        },
        {
            icon: <Handshake size={28} />,
            title: "Your Insights Matter",
            description: "System pauses when uncertain and asks you. Human-in-the-loop design that respects your expertise.",
            accentColor: "#38bdf8",
        },
        {
            icon: <Sparkles size={28} />,
            title: "Multi-Model Ready",
            description: "Enhanced prompts work across different AI models. One prompt, optimized for maximum clarity.",
            accentColor: "#6ee7b7",
        },
    ];

    return (
        <section style={{ padding: '160px 24px' }}>
            <div ref={ref} style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                <motion.div
                    style={{ textAlign: 'center', marginBottom: '80px' }}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <h2 style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: 'clamp(36px, 5vw, 56px)',
                        fontWeight: 700,
                        marginBottom: '24px',
                        color: 'var(--text-primary)',
                    }}>
                        Why Promptopia?
                    </h2>
                    <p style={{
                        fontSize: '18px',
                        color: 'var(--text-secondary)',
                        maxWidth: '600px',
                        margin: '0 auto',
                    }}>
                        The first prompt engineering IDE designed for transparency and precision.
                    </p>
                </motion.div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '32px',
                }}>
                    {features.map((feature, i) => (
                        <FeatureCard
                            key={i}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                            accentColor={feature.accentColor}
                            delay={i * 0.15}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

// Stats Section - BOLDER
export function StatsSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const stats = [
        { value: '3', label: 'AI Agents', color: 'var(--accent-primary)' },
        { value: 'Real-time', label: 'Processing', color: 'var(--accent-success)' },
        { value: 'HITL', label: 'Clarification', color: 'var(--accent-info)' },
    ];

    return (
        <section style={{
            padding: '120px 24px',
            backgroundColor: 'var(--bg-secondary)',
        }}>
            <div ref={ref} style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
                <motion.div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '48px',
                        textAlign: 'center',
                    }}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                        >
                            <div style={{
                                fontFamily: 'Space Mono, monospace',
                                fontSize: 'clamp(40px, 6vw, 64px)',
                                fontWeight: 700,
                                color: stat.color,
                                marginBottom: '12px',
                                lineHeight: 1,
                            }}>
                                {stat.value}
                            </div>
                            <div style={{
                                fontSize: '15px',
                                color: 'var(--text-secondary)',
                                fontWeight: 500,
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                            }}>
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

// FAQ Section - BOLDER
interface FAQItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
    index: number;
}

function FAQItem({ question, answer, isOpen, onClick, index }: FAQItemProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            style={{
                borderBottom: '1px solid var(--border)',
                overflow: 'hidden',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <button
                onClick={onClick}
                style={{
                    width: '100%',
                    padding: '28px 0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'left',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                }}
            >
                <span style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '18px',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                }}>
                    {question}
                </span>
                <motion.div
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ color: 'var(--accent-primary)' }}
                >
                    <ChevronRight size={24} />
                </motion.div>
            </button>

            <motion.div
                initial={false}
                animate={{
                    height: isOpen ? 'auto' : 0,
                    opacity: isOpen ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                style={{ overflow: 'hidden' }}
            >
                <p style={{
                    paddingBottom: '28px',
                    fontSize: '16px',
                    lineHeight: 1.7,
                    color: 'var(--text-secondary)',
                }}>
                    {answer}
                </p>
            </motion.div>
        </motion.div>
    );
}

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const faqs = [
        {
            question: "What does Promptopia do?",
            answer: "Promptopia enhances your prompts using a multi-agent AI system. It analyzes your input, identifies areas that could be clearer, and generates an improved version.",
        },
        {
            question: "What happens when the system is uncertain?",
            answer: "When our Critic agent detects ambiguity in your prompt, it pauses and asks you clarifying questions. You choose the direction, then the enhancement continues.",
        },
        {
            question: "How does the enhancement work?",
            answer: "Your prompt goes through three AI agents: Router (classifies intent), Critic (checks for ambiguity), and Refiner (generates the enhanced version). You can watch this happen in real-time on the canvas.",
        },
        {
            question: "What AI model powers this?",
            answer: "Promptopia uses Groq's Llama 3.3 70B model for fast, high-quality prompt analysis and enhancement.",
        },
    ];

    return (
        <section style={{ padding: '160px 24px' }}>
            <div ref={ref} style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
                <motion.div
                    style={{ textAlign: 'center', marginBottom: '64px' }}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <h2 style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: 'clamp(36px, 5vw, 48px)',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                    }}>
                        Frequently Asked Questions
                    </h2>
                </motion.div>

                <div>
                    {faqs.map((faq, i) => (
                        <FAQItem
                            key={i}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === i}
                            onClick={() => setOpenIndex(openIndex === i ? null : i)}
                            index={i}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

// Footer Section
export function FooterSection() {
    return (
        <footer style={{
            padding: '64px 24px',
            borderTop: '1px solid var(--border)',
            backgroundColor: 'var(--bg-primary)',
        }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', textAlign: 'center' }}>
                <h3 style={{
                    fontFamily: 'Instrument Serif, serif',
                    fontSize: '32px',
                    color: 'var(--text-primary)',
                    marginBottom: '16px',
                    fontWeight: 400,
                }}>
                    Promptopia
                </h3>
                <p style={{
                    fontSize: '15px',
                    color: 'var(--text-secondary)',
                    marginBottom: '32px',
                    fontStyle: 'italic',
                }}>
                    Where prompts meet their perfect form.
                </p>
                <div style={{
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                }}>
                    © 2025 Promptopia
                </div>
            </div>
        </footer>
    );
}
