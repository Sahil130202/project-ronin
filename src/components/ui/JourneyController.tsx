'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppStore } from '@/store';

gsap.registerPlugin(ScrollTrigger);

interface JourneyControllerProps {
  children: React.ReactNode;
}

export default function JourneyController({ children }: JourneyControllerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const setScrollProgress = useAppStore((state) => state.setScrollProgress);
  const setCurrentAct = useAppStore((state) => state.setCurrentAct);

  useEffect(() => {
    if (!containerRef.current) return;

    const mainCtx = gsap.context(() => {
      // Scroll progress tracker for 3D Camera
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      // HTML Element Animations (Fade Up)
      const sections = gsap.utils.toArray('section');
      sections.forEach((section: any, index: number) => {
        
        // Update Zustand Act for 3D camera
        ScrollTrigger.create({
          trigger: section,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setCurrentAct(index + 1),
          onEnterBack: () => setCurrentAct(index + 1),
        });

        // Actually animate the DOM elements inside the section
        gsap.fromTo(
          section.children,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%', // Trigger animation when section is 80% down the viewport
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, containerRef);

    return () => mainCtx.revert();
  }, [setScrollProgress, setCurrentAct]);

  return <div ref={containerRef}>{children}</div>;
}
