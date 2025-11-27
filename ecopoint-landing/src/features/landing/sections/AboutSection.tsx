import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Leaf, Lightbulb, Users } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const AboutSection: React.FC = () => {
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
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 px-6 bg-[var(--color-eco-white)] text-[var(--color-eco-black)]"
    >
      <div className="container mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src="https://c.animaapp.com/mgyu67x7UPrLbn/img/ai_2.png"
            alt="EcoPoint team working on RVM prototype"
            className="w-full rounded-lg shadow-lg"
            loading="lazy"
          />
        </motion.div>

        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-eco-primary)]">
            Who We Are
          </h2>

          <p className="text-lg leading-relaxed">
            <strong>EcoPoint</strong> is a student-driven innovation that makes
            recycling smarter and more rewarding through{" "}
            <span style={{ color: "var(--color-eco-primary)" }}>
              AI-powered Reverse Vending Machines
            </span>
            . Our mission is to encourage sustainable behavior by converting
            plastic bottles into reward points — instantly.
          </p>

          <p className="text-lg leading-relaxed">
            Using a YOLO-based computer vision model, EcoPoint can detect and
            count only real bottles while ignoring other objects. All detected
            data are sent to a backend server, where the system applies business
            logic to update users’ points in the connected mobile app.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
            <Badge
              icon={<Leaf className="h-8 w-8 text-[var(--color-eco-green)]" />}
              label="Eco-Friendly"
            />
            <Badge
              icon={
                <Lightbulb className="h-8 w-8 text-[var(--color-eco-yellow)]" />
              }
              label="Innovative"
            />
            <Badge
              icon={<Users className="h-8 w-8 text-[var(--color-eco-blue)]" />}
              label="Community-Driven"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

type BadgeProps = { icon: React.ReactNode; label: string };

const Badge: React.FC<BadgeProps> = ({ icon, label }) => (
  <div className="flex flex-col items-center text-center space-y-3">
    <div className="w-16 h-16 rounded-full bg-[var(--color-eco-primary)]/10 flex items-center justify-center">
      {icon}
    </div>
    <p className="text-base font-medium text-[var(--color-eco-black)]">
      {label}
    </p>
  </div>
);
