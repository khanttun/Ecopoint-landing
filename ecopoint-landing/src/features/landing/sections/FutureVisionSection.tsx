import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RocketIcon, MapPinIcon, SparklesIcon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: "Nationwide Expansion",
    description:
      "Deploy machines in major cities, universities, and shopping centers throughout Thailand.",
    Icon: MapPinIcon,
  },
  {
    title: "Enhanced Features",
    description:
      "Introduce new reward partnerships, gamification, and community challenges.",
    Icon: SparklesIcon,
  },
];

const FutureVisionSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);
  const rocketRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Stagger in the feature cards
      gsap.utils.toArray<HTMLElement>(".future-feature").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: i * 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
            },
          }
        );
      });
    }

    if (gradientRef.current) {
      gsap.to(gradientRef.current, {
        backgroundPosition: "200% 50%",
        duration: 10,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });
    }

    if (rocketRef.current) {
      gsap.to(rocketRef.current, {
        y: -8,
        rotate: -3,
        duration: 1.8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }
  }, []);

  return (
    <section
      id="future"
      ref={sectionRef}
      className="relative py-32 px-6 md:px-8 overflow-hidden"
    >
      {/* Animated background gradient + soft orbs */}
      <div
        ref={gradientRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 [background:radial-gradient(1200px_600px_at_10%_10%,hsl(var(--primary)/0.15),transparent_50%),radial-gradient(900px_500px_at_90%_20%,hsl(var(--secondary)/0.12),transparent_55%),linear-gradient(120deg,hsl(var(--muted-foreground)/0.06),transparent_40%,hsl(var(--primary)/0.06))]"
        style={{ backgroundSize: "200% 200%" }}
      />

      <div className="relative z-10 container mx-auto max-w-5xl">
        <div className="text-center space-y-8 md:space-y-10">
          <div className="flex justify-center">
            <RocketIcon
              ref={rocketRef}
              className="h-16 w-16 text-primary"
              strokeWidth={2}
            />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            What's Next
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground font-body leading-relaxed max-w-3xl mx-auto">
            Our vision extends beyond today's prototype. We plan to expand Eco
            Point's network of smart recycling machines across Thailand, making
            sustainable recycling accessible to millions.
          </p>

          {/* Feature cards */}
          <div className="grid gap-6 md:gap-8 md:grid-cols-2 pt-4">
            {features.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="future-feature group relative overflow-hidden rounded-2xl border border-border/60 bg-card/80 backdrop-blur p-6 md:p-7 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-semibold text-foreground mb-1.5">
                      {title}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground font-body leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
                {/* subtle gradient sheen on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity [background:linear-gradient(120deg,transparent,rgba(255,255,255,0.06),transparent)]" />
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="pt-6 md:pt-10 flex flex-wrap items-center justify-center gap-3 md:gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm md:text-base font-medium bg-primary text-white shadow hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              Partner with Eco Point
            </a>
            <a
              href="#map"
              className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm md:text-base font-medium border border-border bg-background/70 backdrop-blur hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              See planned locations
            </a>
          </div>

          {/* Closing statement */}
          <p className="text-lg md:text-xl text-muted-foreground font-body leading-relaxed max-w-3xl mx-auto pt-4">
            Together, we can create a recycling revolution that transforms how
            Thailand approaches sustainability. Join us on this journey to build
            a greener future.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FutureVisionSection;
