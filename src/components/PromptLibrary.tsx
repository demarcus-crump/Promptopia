'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Sparkles, Code, FileText, Lightbulb, BarChart3, Briefcase, ArrowRight, BookOpen } from 'lucide-react';
import { promptTemplates, categories, getTemplatesByCategory, searchTemplates, PromptTemplate } from '@/lib/promptTemplates';

interface PromptLibraryProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectTemplate: (prompt: string) => void;
}

const categoryIcons: Record<string, React.ReactNode> = {
    all: <BookOpen size={18} />,
    writing: <FileText size={18} />,
    code: <Code size={18} />,
    creative: <Lightbulb size={18} />,
    analysis: <BarChart3 size={18} />,
    business: <Briefcase size={18} />,
};

const categoryColors: Record<string, string> = {
    writing: '#38bdf8',
    code: '#6ee7b7',
    creative: '#a78bfa',
    analysis: '#fcd34d',
    business: '#f87171',
};

export default function PromptLibrary({ isOpen, onClose, onSelectTemplate }: PromptLibraryProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [hoveredTemplate, setHoveredTemplate] = useState<string | null>(null);

    const filteredTemplates = useMemo(() => {
        if (searchQuery.trim()) {
            return searchTemplates(searchQuery);
        }
        return getTemplatesByCategory(selectedCategory);
    }, [searchQuery, selectedCategory]);

    const handleSelectTemplate = (template: PromptTemplate) => {
        onSelectTemplate(template.prompt);
        onClose();
    };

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
                            backgroundColor: 'rgba(10, 14, 18, 0.6)',
                            backdropFilter: 'blur(4px)',
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    {/* Slide-out Panel */}
                    <motion.div
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            bottom: 0,
                            width: '480px',
                            maxWidth: '100vw',
                            zIndex: 50,
                            backgroundColor: '#151b22',
                            borderRight: '1px solid #2d3748',
                            display: 'flex',
                            flexDirection: 'column',
                            boxShadow: '4px 0 24px rgba(0, 0, 0, 0.3)',
                        }}
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    >
                        {/* Header */}
                        <div style={{
                            padding: '24px',
                            borderBottom: '1px solid #2d3748',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '12px',
                                        backgroundColor: 'rgba(56, 189, 248, 0.15)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}>
                                        <Sparkles size={20} style={{ color: '#38bdf8' }} />
                                    </div>
                                    <div>
                                        <h2 style={{
                                            fontFamily: 'Space Mono, monospace',
                                            fontSize: '18px',
                                            fontWeight: 700,
                                            color: '#f0f4f8',
                                            margin: 0,
                                        }}>
                                            Prompt Templates
                                        </h2>
                                        <p style={{ fontSize: '13px', color: '#9ca3af', margin: 0 }}>
                                            {promptTemplates.length} templates available
                                        </p>
                                    </div>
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

                            {/* Search */}
                            <div style={{
                                position: 'relative',
                            }}>
                                <Search
                                    size={18}
                                    style={{
                                        position: 'absolute',
                                        left: '14px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: '#9ca3af',
                                    }}
                                />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search templates..."
                                    style={{
                                        width: '100%',
                                        padding: '12px 14px 12px 44px',
                                        borderRadius: '12px',
                                        border: '1px solid #2d3748',
                                        backgroundColor: '#0a0e12',
                                        color: '#f0f4f8',
                                        fontSize: '14px',
                                        outline: 'none',
                                    }}
                                />
                            </div>
                        </div>

                        {/* Categories */}
                        <div style={{
                            padding: '16px 24px',
                            borderBottom: '1px solid #2d3748',
                            display: 'flex',
                            gap: '8px',
                            overflowX: 'auto',
                        }}>
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => {
                                        setSelectedCategory(cat.id);
                                        setSearchQuery('');
                                    }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        padding: '8px 14px',
                                        borderRadius: '20px',
                                        border: 'none',
                                        backgroundColor: selectedCategory === cat.id ? '#38bdf8' : '#1f2937',
                                        color: selectedCategory === cat.id ? '#0a0e12' : '#9ca3af',
                                        fontSize: '13px',
                                        fontWeight: 500,
                                        cursor: 'pointer',
                                        whiteSpace: 'nowrap',
                                        flexShrink: 0,
                                    }}
                                >
                                    {categoryIcons[cat.id]}
                                    {cat.label}
                                </button>
                            ))}
                        </div>

                        {/* Templates List */}
                        <div style={{
                            flex: 1,
                            overflowY: 'auto',
                            padding: '16px',
                        }}>
                            {filteredTemplates.length === 0 ? (
                                <div style={{
                                    textAlign: 'center',
                                    padding: '48px 24px',
                                    color: '#9ca3af',
                                }}>
                                    <Search size={48} style={{ marginBottom: '16px', opacity: 0.3 }} />
                                    <p>No templates found for &quot;{searchQuery}&quot;</p>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {filteredTemplates.map((template, i) => (
                                        <motion.button
                                            key={template.id}
                                            onClick={() => handleSelectTemplate(template)}
                                            onMouseEnter={() => setHoveredTemplate(template.id)}
                                            onMouseLeave={() => setHoveredTemplate(null)}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.03 }}
                                            style={{
                                                width: '100%',
                                                padding: '18px',
                                                borderRadius: '14px',
                                                border: `1px solid ${hoveredTemplate === template.id ? categoryColors[template.category] : '#2d3748'}`,
                                                backgroundColor: hoveredTemplate === template.id ? `${categoryColors[template.category]}10` : '#0a0e12',
                                                textAlign: 'left',
                                                cursor: 'pointer',
                                                position: 'relative',
                                                overflow: 'hidden',
                                            }}
                                        >
                                            {/* Top accent */}
                                            <div style={{
                                                position: 'absolute',
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                height: '3px',
                                                backgroundColor: categoryColors[template.category],
                                                opacity: hoveredTemplate === template.id ? 1 : 0.5,
                                            }} />

                                            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                                                        <h4 style={{
                                                            fontFamily: 'Space Mono, monospace',
                                                            fontSize: '14px',
                                                            fontWeight: 600,
                                                            color: '#f0f4f8',
                                                            margin: 0,
                                                        }}>
                                                            {template.title}
                                                        </h4>
                                                        <span style={{
                                                            fontSize: '10px',
                                                            padding: '2px 8px',
                                                            borderRadius: '10px',
                                                            backgroundColor: `${categoryColors[template.category]}20`,
                                                            color: categoryColors[template.category],
                                                            textTransform: 'capitalize',
                                                        }}>
                                                            {template.category}
                                                        </span>
                                                    </div>
                                                    <p style={{
                                                        fontSize: '13px',
                                                        color: '#9ca3af',
                                                        margin: 0,
                                                        lineHeight: 1.4,
                                                    }}>
                                                        {template.description}
                                                    </p>
                                                    <div style={{ display: 'flex', gap: '6px', marginTop: '10px', flexWrap: 'wrap' }}>
                                                        {template.tags.slice(0, 3).map(tag => (
                                                            <span
                                                                key={tag}
                                                                style={{
                                                                    fontSize: '11px',
                                                                    padding: '3px 8px',
                                                                    borderRadius: '6px',
                                                                    backgroundColor: '#1f2937',
                                                                    color: '#9ca3af',
                                                                }}
                                                            >
                                                                {tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <motion.div
                                                    animate={{ x: hoveredTemplate === template.id ? 0 : -5, opacity: hoveredTemplate === template.id ? 1 : 0 }}
                                                    style={{ flexShrink: 0 }}
                                                >
                                                    <ArrowRight size={20} style={{ color: categoryColors[template.category] }} />
                                                </motion.div>
                                            </div>
                                        </motion.button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer hint */}
                        <div style={{
                            padding: '16px 24px',
                            borderTop: '1px solid #2d3748',
                            fontSize: '12px',
                            color: '#9ca3af',
                            textAlign: 'center',
                        }}>
                            💡 Click a template to load it into your prompt. Customize the [PLACEHOLDERS].
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
