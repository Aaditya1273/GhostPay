"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Component as LunarGravityCard } from '@/components/ui/lunar-gravity-card';
import { useRouter } from 'next/navigation';

gsap.registerPlugin(ScrollTrigger);

export default function Section1Hero() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Intro animation for text
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.to('.hero-glow', { opacity: 1, duration: 2 })
        .fromTo(
          '.word',
          { y: 60, opacity: 0, rotateX: -40 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.1 },
          '-=1.5'
        )
        .fromTo(
          descRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          '-=0.6'
        )
        .fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          '-=0.8'
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const titleWords = 'Your money. One whisper away.'.split(' ');

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen overflow-hidden flex items-center pt-20 pb-10"
      style={{ backgroundColor: '#0B0C10' }}
    >
      {/* Radial glow background */}
      <div className="hero-glow absolute inset-0 bg-radial-glow opacity-0 pointer-events-none z-0" />

      {/* Dot grid pattern */}
      <div className="absolute inset-0 bg-dot-grid opacity-50 pointer-events-none z-0" />

      {/* Immersive Lunar Gravity Background */}
      {/* We make the canvas container 150% width and anchor it to the left.
          This places the exact center of the 3D scene (the moon) at 75% of the screen width,
          putting it beautifully on the right side while letting particles fly freely behind the text on the left without getting cut off! */}
      <div className="absolute top-0 bottom-0 left-[-20%] md:left-0 w-[140%] md:w-[150%] z-0 pointer-events-auto flex items-center justify-center opacity-80">
        <LunarGravityCard className="w-full h-full" />
      </div>

      {/* Foreground Content */}
      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 relative z-10 pointer-events-none">
        
        <div className="w-full lg:w-[55%] flex flex-col justify-center text-center lg:text-left pointer-events-auto">
          <span className="inline-block text-[#B347FF] font-medium tracking-wider text-sm md:text-base mb-4 uppercase opacity-80">
            AI-Payment Layer
          </span>
          <h1
            ref={titleRef}
            className="font-heading text-5xl md:text-6xl lg:text-[72px] font-semibold leading-[1.05] tracking-tight text-[#F4F6FF] mb-6"
            style={{ perspective: '1000px' }}
          >
            {titleWords.map((word, i) => (
              <span key={i} className="word inline-block mr-[0.25em]">
                {word}
              </span>
            ))}
          </h1>
          <p
            ref={descRef}
            className="text-lg md:text-xl text-[#A7B0C8] font-medium leading-relaxed max-w-[540px] mb-10 mx-auto lg:mx-0 opacity-0"
          >
            GhostPay is the invisible agent bank. Send, receive, and schedule payments without opening an app.
          </p>
          <div className="flex justify-center lg:justify-start">
            <button
              ref={ctaRef}
              onClick={() => router.push('/dashboard')}
              className="px-8 py-4 rounded-full bg-[#B347FF] text-[#0B0C10] font-heading font-semibold text-lg hover:scale-105 hover:shadow-[0_0_30px_rgba(179,71,255,0.4)] transition-all duration-300 opacity-0 relative z-20 pointer-events-auto"
            >
              Summon GhostPay
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
