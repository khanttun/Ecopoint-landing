import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Globe, Twitter } from "lucide-react";
import lha from "@/assets/images/lha.png";
import knkk from "@/assets/images/knkk.png";
import kzyt from "@/assets/images/kzyt.png";
import zst from "@/assets/images/zst.png";
import apb from "@/assets/images/apb.png";

gsap.registerPlugin(ScrollTrigger);

type SocialPlatform = "github" | "linkedin" | "x" | "website";

type SocialLink = {
  platform: SocialPlatform;
  url: string;
};

type TeamMember = {
  name: string;
  role: string;
  image: string;
  achievements: string[];
  social?: SocialLink[];
};

const socialIconMap: Record<SocialPlatform, React.ComponentType<any>> = {
  github: Github,
  linkedin: Linkedin,
  website: Globe,
  x: Twitter, // using Twitter icon for X
};

const teamMembers: TeamMember[] = [
  {
    name: "Lin Htet Aung",
    role: "Co-Founder/Mobile Engineer",
    image: lha,
    achievements: ["Built 2 production web apps", "Loves clean code & CI/CD"],
    social: [
      { platform: "github", url: "https://github.com/Mourice348" },
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/in/lin-htet-aung-4855842b3",
      },
    ],
  },
  {
    name: "Zaw Shin Thant",
    role: "Co-Founder/Business Analyst",
    image: zst,
    achievements: [
      "Led 2 sustainability sprints",
      "Designed data‑driven dashboards",
    ],
    social: [
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/in/zaw-shinn-thant",
      },
    ],
  },
  {
    name: "Khant Nyar Ko Ko",
    role: "Co-Founder/Machine Learning Engineer",
    image: knkk,
    achievements: [
      "Winner & UI/UX Prize — MFU SE Hackathon 2024",
      "Software Engineer @ ET.Verdict",
    ],
    social: [
      { platform: "github", url: "https://github.com/Khant-Nyar-Ko-Ko" },
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/in/khant-nyar-ko-ko/",
      },
      { platform: "website", url: "https://khantnyar-dev.vercel.app" },
    ],
  },
  {
    name: "Khant Zayar Tun",
    role: "Co-Founder/System Engineer",
    image: kzyt,
    achievements: [
      "Winner — Rosatom HackAtom 2023",
      "AI Response Validator — GlobalWalkers",
    ],
    social: [
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/in/khant-zayar-tun-b27434345/",
      },
      { platform: "github", url: "https://github.com/khanttun" },
    ],
  },
  {
    name: "Ai Paung Bra",
    role: "Co-Founder/Backend Engineer",
    image: apb,
    achievements: ["Scalable IoT API (100k+/day)", "Cloud & Docker enthusiast"],
    social: [
      { platform: "github", url: "https://github.com/paung29" },
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/in/aike-paung-bra-683256285",
      },
    ],
  },
];

const TeamSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeMember, setActiveMember] = useState<number | null>(null);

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
    }
  }, []);

  // Keyboard support for opening the overlay on cards
  const handleKeyToggle = (
    e: React.KeyboardEvent<HTMLDivElement>,
    index: number
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveMember((cur) => (cur === index ? null : index));
    }
  };

  return (
    <section
      id="team"
      ref={sectionRef}
      className="py-32 px-6 md:px-8 bg-green-800/20"
    >
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Meet the Eco Point Team
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-body max-w-3xl mx-auto">
            A passionate group of innovators dedicated to creating a sustainable
            future through technology.
          </p>
        </div>

        {/*
          Layout: Using flex-wrap + justify-center ensures that if there are 5 cards,
          the second row will be centered. Cards have a fixed max width to keep a neat grid rhythm.
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-10">
          {teamMembers.map((member, index) => {
            const isActive = activeMember === index;
            return (
              <motion.div
                key={member.name + index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                viewport={{ once: true }}
                className="w-full max-w-xs"
              >
                <Card className="overflow-hidden border border-border/60 bg-card group focus-within:ring-2 focus-within:ring-primary">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`${member.name} — ${member.role}`}
                    onKeyDown={(e) => handleKeyToggle(e, index)}
                    onClick={() => setActiveMember(isActive ? null : index)}
                    className="relative cursor-pointer outline-none"
                  >
                    {/* Portrait */}
                    <div className="w-full aspect-[4/5] bg-muted overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>

                    {/* Hover/Tap Overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: isActive ? 1 : 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent backdrop-blur-[1px] text-primary-foreground px-4 py-5 flex flex-col justify-end"
                    >
                      {/* Social icons */}
                      {member.social && member.social.length > 0 && (
                        <div className="mb-3 flex items-center gap-3">
                          {member.social.map((s, i) => {
                            const Icon = socialIconMap[s.platform];
                            return (
                              <a
                                key={s.platform + i}
                                href={s.url}
                                target="_blank"
                                rel="noreferrer noopener"
                                aria-label={`${member.name} on ${s.platform}`}
                                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-foreground shadow hover:bg-white transition"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Icon className="w-4 h-4" />
                              </a>
                            );
                          })}
                        </div>
                      )}

                      {/* Achievements */}
                      <ul className="space-y-1 text-sm text-white/95">
                        {member.achievements.map((ach, i) => (
                          <li key={i} className="leading-snug">
                            • {ach}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Name + Role */}
                  <div className="p-4 text-center space-y-1 bg-white">
                    <h3 className="text-lg md:text-xl font-semibold text-primary">
                      {member.name}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground font-body">
                      {member.role}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
