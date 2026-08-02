"use client";

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Navigation from '@/components/landing/Navigation';
import Section7Pricing from '@/components/landing/sections/Section7Pricing';
import Section8Footer from '@/components/landing/sections/Section8Footer';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PricingPage() {
  // Initialize Lenis smooth scroll for the pricing page
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative bg-background text-foreground" style={{ backgroundColor: '#0B0C10', minHeight: '100vh', overflowX: 'hidden' }}>
      <Navigation />
      
      <main className="relative pt-[8vh]">
        <Section7Pricing />
        <Section8Footer />
      </main>
    </div>
  );
}
