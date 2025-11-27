import * as React from "react";
import process from "@/assets/images/process.jpg";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  QrCode,
  Recycle,
  Gift,
  Cpu,
  ShieldCheck,
  BarChart3,
  Leaf,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

type Step = {
  icon: React.ElementType;
  title: string;
  description: string;
};

const ProductOverviewSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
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
  }, []);

  const steps: Step[] = [
    {
      icon: QrCode,
      title: "Scan QR Code",
      description:
        "Open the EcoPoint app and scan the machine’s QR to link your session.",
    },
    {
      icon: Recycle,
      title: "Insert Bottle",
      description:
        "Our YOLO-powered vision verifies real bottles and rejects non-recyclables.",
    },
    {
      icon: Gift,
      title: "Earn Rewards",
      description:
        "Points go straight to your app wallet and can be redeemed with partners.",
    },
  ];

  return (
    <section
      id="product"
      ref={sectionRef}
      className="px-6 py-24 sm:px-8 sm:py-28"
      style={{ backgroundColor: "var(--color-eco-white)" }}
    >
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 text-center sm:mb-14">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "var(--color-eco-primary)" }}
          >
            How EcoPoint Works
          </h2>
          <p
            className="text-xl mx-auto max-w-3xl"
            style={{
              color: "color-mix(in oklab, var(--color-eco-black) 80%, white)",
            }}
          >
            Seamless recycling powered by computer vision, IoT, and a rewards
            engine — designed for sustainable campuses and communities.
          </p>
        </div>

        {/* Process Illustration */}
        <div className="mt-10 md:mt-12">
          <img
            src={process}
            alt="EcoPoint process"
            className="w-full rounded-2xl object-cover shadow-xl"
            loading="lazy"
          />
        </div>

        {/* Steps */}
        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <Card
                className="h-full transition-colors duration-300"
                style={{ borderColor: "var(--color-eco-gray)" }}
              >
                <CardContent className="p-8 flex flex-col items-center text-center space-y-6">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor:
                        "color-mix(in oklab, var(--color-eco-primary) 12%, white)",
                    }}
                  >
                    <Icon
                      className="h-10 w-10"
                      style={{ color: "var(--color-eco-primary)" }}
                    />
                  </div>
                  <div className="space-y-2">
                    <h3
                      className="text-2xl font-bold"
                      style={{ color: "var(--color-eco-black)" }}
                    >
                      {title}
                    </h3>
                    <p
                      className="text-base leading-relaxed"
                      style={{
                        color:
                          "color-mix(in oklab, var(--color-eco-black) 80%, white)",
                      }}
                    >
                      {description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Feature strip: Detect → Verify → Measure */}
        <div
          className="mt-16 grid gap-4 rounded-xl p-5 md:grid-cols-3"
          style={{
            background:
              "linear-gradient(90deg, color-mix(in oklab, var(--color-eco-blue) 12%, transparent) 0%, color-mix(in oklab, var(--color-eco-primary) 12%, transparent) 100%)",
          }}
        >
          <Feature
            icon={<Cpu className="h-5 w-5" />}
            title="AI Detection"
            text="Camera → YOLO model confirms bottles with high precision."
          />
          <Feature
            icon={<ShieldCheck className="h-5 w-5" />}
            title="Fraud-Proof"
            text="Non-bottle items don’t increment counts — integrity by design."
          />
          <Feature
            icon={<BarChart3 className="h-5 w-5" />}
            title="Analytics"
            text="Real-time dashboards: bottles diverted, peak hours, locations."
          />
        </div>
      </div>
    </section>
  );
};

export default ProductOverviewSection;

/* ------------------------ helpers ------------------------ */

function Feature({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div
      className="flex items-start gap-3 rounded-lg p-4 backdrop-blur"
      style={{ backgroundColor: "rgba(255,255,255,0.7)" }}
    >
      <div
        className="mt-1 grid place-items-center h-8 w-8 rounded-full"
        style={{ backgroundColor: "var(--color-eco-white)" }}
      >
        <span style={{ color: "var(--color-eco-primary)" }}>{icon}</span>
      </div>
      <div>
        <p
          className="font-semibold"
          style={{ color: "var(--color-eco-black)" }}
        >
          {title}
        </p>
        <p
          className="text-sm mt-0.5"
          style={{
            color: "color-mix(in oklab, var(--color-eco-black) 75%, white)",
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/90 px-4 py-3 text-center text-sm text-[var(--color-eco-black)]/80 shadow-sm">
      <div className="text-xl font-extrabold text-[var(--color-eco-primary)]">
        {value}
      </div>
      <div>{label}</div>
    </div>
  );
}
