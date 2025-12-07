'use client';

import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import KineticText, { KineticSubtext } from '@/components/KineticText';
import { FeaturesSection, StatsSection, FAQSection, FooterSection } from '@/components/LandingSections';

// Dynamic import for Hero3D to avoid SSR issues with Three.js
const Hero3D = dynamic(() => import('@/components/Hero3D'), {
  ssr: false,
  loading: () => (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, var(--bg-secondary), var(--bg-primary))'
      }}
    />
  ),
});

export default function Home() {
  const { scrollY } = useScroll();
  const [scrollYValue, setScrollYValue] = useState(0);
  const [mounted, setMounted] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  // Parallax transforms for hero elements
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, 100]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 0.9]);

  useEffect(() => {
    setMounted(true);
    const unsubscribe = scrollY.on('change', (latest) => {
      setScrollYValue(latest);
    });
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <main style={{ minHeight: '100vh', overflow: 'hidden' }}>
      {/* Hero Section - BOLDER */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          height: '100vh',
          minHeight: '800px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* 3D Background */}
        {mounted && <Hero3D scrollY={scrollYValue} />}

        {/* Gradient overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: 'radial-gradient(ellipse 80% 60% at 50% 40%, transparent 0%, var(--bg-primary) 70%)',
          }}
        />

        {/* Hero Content - With parallax */}
        <motion.div
          style={{
            position: 'relative',
            zIndex: 10,
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 24px',
            textAlign: 'center',
            opacity: heroOpacity,
            y: heroY,
            scale: heroScale,
          }}
        >
          {/* Small label above headline */}
          <motion.div
            style={{
              display: 'inline-block',
              padding: '8px 20px',
              marginBottom: '32px',
              borderRadius: '100px',
              border: '1px solid var(--border)',
              fontSize: '13px',
              fontWeight: 500,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: 'var(--accent-primary)',
              background: 'rgba(56, 189, 248, 0.08)',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Prompt Engineering IDE
          </motion.div>

          {/* BOLD Headline - 120px+ */}
          <motion.h1
            style={{
              fontFamily: 'Instrument Serif, serif',
              fontSize: 'clamp(72px, 12vw, 140px)',
              fontWeight: 400,
              lineHeight: 0.95,
              marginBottom: '32px',
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <KineticText text="Promptopia" heroStyle delay={0.3} />
          </motion.h1>

          {/* Subtitle - Elegant italic */}
          <motion.div
            style={{
              fontSize: 'clamp(20px, 3vw, 28px)',
              marginBottom: '24px',
              color: 'var(--text-secondary)',
              fontFamily: 'Poppins, sans-serif',
              fontStyle: 'italic',
              fontWeight: 300,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <KineticSubtext
              text="Where prompts transcend into crystalline perfection"
              delay={1.2}
            />
          </motion.div>

          {/* Tagline - Larger */}
          <motion.p
            style={{
              fontSize: 'clamp(16px, 2vw, 20px)',
              marginBottom: '56px',
              maxWidth: '700px',
              margin: '0 auto 56px',
              color: 'var(--text-secondary)',
              fontFamily: 'Poppins, sans-serif',
              lineHeight: 1.7,
              fontWeight: 400,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2 }}
          >
            Transform vague ideas into multi-model-ready prompts with real-time AI reasoning you can see and shape.
          </motion.p>

          {/* Single BOLD CTA - No Watch Demo */}
          <motion.div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.3 }}
          >
            <motion.a
              href="/canvas"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                padding: '20px 48px',
                backgroundColor: 'var(--accent-primary)',
                color: '#0a0e12',
                fontSize: '18px',
                fontWeight: 600,
                borderRadius: '60px',
                textDecoration: 'none',
                boxShadow: '0 0 40px rgba(56, 189, 248, 0.3), 0 4px 20px rgba(0, 0, 0, 0.2)',
                transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 60px rgba(56, 189, 248, 0.5), 0 8px 30px rgba(0, 0, 0, 0.3)',
              }}
              whileTap={{ scale: 0.98 }}
            >
              Begin Your Journey
              <ArrowRight size={20} />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 0.6 }}
        >
          <motion.div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <span style={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
            }}>
              Scroll
            </span>
            <motion.div
              style={{
                width: '24px',
                height: '40px',
                borderRadius: '12px',
                border: '2px solid var(--border)',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'center',
                padding: '8px',
              }}
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <motion.div
                style={{
                  width: '4px',
                  height: '4px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-primary)',
                }}
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <FeaturesSection />

      {/* Stats */}
      <StatsSection />

      {/* FAQ */}
      <FAQSection />

      {/* Footer */}
      <FooterSection />
    </main>
  );
}
