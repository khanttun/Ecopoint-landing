import * as React from "react";
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AwardIcon, TrophyIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const AchievementsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="py-32 px-8 bg-gradient-1"
    >
      <div className="container mx-auto max-w-5xl">
        <div className="text-center space-y-8">
          <div className="flex justify-center gap-6">
            <TrophyIcon className="h-16 w-16 text-primary-foreground" strokeWidth={2} />
            <AwardIcon className="h-16 w-16 text-primary-foreground" strokeWidth={2} />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground">
            Recognition & Achievements
          </h2>

          <div className="space-y-6">
            <p className="text-2xl md:text-3xl font-semibold text-primary-foreground">
              Selected among Top 16 teams nationwide in HyLife Innovation Competition 2025
            </p>

            <p className="text-xl text-primary-foreground font-body">
              Only team representing Mae Fah Luang University
            </p>
          </div>

          <div className="pt-8">
            <p className="text-lg text-primary-foreground font-body max-w-3xl mx-auto leading-relaxed">
              This recognition validates our commitment to innovation and sustainability. We're proud to represent our university and showcase how technology can drive positive environmental change.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;