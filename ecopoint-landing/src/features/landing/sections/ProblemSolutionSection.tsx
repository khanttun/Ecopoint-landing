import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  TriangleAlert,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  Smartphone,
  Gift,
  BarChart3,
  Leaf,
} from "lucide-react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const ProblemSolutionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const problemRef = useRef<HTMLDivElement>(null);
  const solutionRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      defaults: { duration: 0.7, ease: "power2.out" },
    });

    tl.fromTo(problemRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1 })
      .fromTo(
        solutionRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1 },
        "-=0.4"
      )
      .fromTo(
        stripRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1 },
        "-=0.3"
      );
  }, []);

  const smoothScroll = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
  };

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="py-28 px-6"
      style={{
        background:
          "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,59,39,0.06) 100%)",
      }}
    >
      <div className="container mx-auto max-w-6xl space-y-10">
        {/* Header */}
        <header className="text-center max-w-3xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-extrabold"
            style={{ color: "var(--color-eco-primary)" }}
          >
            Turning Waste Into a Sustainable Future
          </h2>
          <p className="mt-3 text-lg text-[var(--color-eco-black)]/80">
            At EcoPoint, we believe sustainability begins with small, consistent
            actions. Our AI-driven recycling system transforms the simple act of
            returning a bottle into a step toward a cleaner planet.
          </p>
        </header>

        {/* Two-up cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Problem */}
          <div
            ref={problemRef}
            className="rounded-2xl border p-8 md:p-10 bg-[var(--color-eco-white)]"
            style={{ borderColor: "rgba(0,0,0,0.08)" }}
          >
            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <TriangleAlert
                  className="h-12 w-12"
                  strokeWidth={2}
                  style={{ color: "var(--color-eco-yellow)" }}
                />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-[var(--color-eco-black)]">
                  The Problem
                </h3>
                <p className="mt-3 text-[var(--color-eco-black)]/80">
                  Plastic waste continues to harm ecosystems, marine life, and
                  urban landscapes. Yet recycling remains inconvenient and
                  unrewarding for most people.
                </p>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-start gap-3">
                    <span
                      className="mt-1 inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: "var(--color-eco-yellow)" }}
                    />
                    Lack of motivation and poor recycling awareness.
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      className="mt-1 inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: "var(--color-eco-yellow)" }}
                    />
                    Inaccurate sorting: bins can’t distinguish bottles from
                    waste.
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      className="mt-1 inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: "var(--color-eco-yellow)" }}
                    />
                    No data to measure progress toward sustainability goals.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Solution */}
          <div
            ref={solutionRef}
            className="rounded-2xl p-8 md:p-10 text-[var(--color-eco-white)]"
            style={{ backgroundColor: "var(--color-eco-primary)" }}
          >
            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <ShieldCheck className="h-12 w-12" strokeWidth={2} />
              </div>
              <div>
                <h3 className="text-3xl font-bold">Our Solution</h3>
                <p className="mt-3 text-[var(--color-eco-white)]/90">
                  EcoPoint empowers communities with an AI-powered Reverse
                  Vending Machine that verifies bottles, prevents fraud, and
                  rewards eco-friendly behavior instantly.
                </p>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5" />
                    YOLO detection ensures only real bottles are counted.
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5" />
                    Backend logic issues reward points to users via mobile app.
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5" />
                    Real-time analytics help organizations track their
                    sustainability impact.
                  </li>
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button
                    onClick={() => smoothScroll("product")}
                    className="font-medium"
                    style={{
                      backgroundColor: "var(--color-eco-white)",
                      color: "var(--color-eco-primary)",
                    }}
                  >
                    Explore the Tech
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => smoothScroll("contact")}
                    className="font-medium"
                    style={{
                      backgroundColor: "transparent",
                      color: "var(--color-eco-white)",
                      borderColor: "rgba(255,255,255,0.6)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        "rgba(255,255,255,0.12)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    Partner With Us
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How it works strip */}
        <div
          ref={stripRef}
          className="grid md:grid-cols-3 gap-4 rounded-xl p-5"
          style={{
            background:
              "linear-gradient(90deg, rgba(25,118,210,0.08) 0%, rgba(0,59,39,0.08) 100%)",
          }}
        >
          <Step
            icon={<Cpu className="h-5 w-5" />}
            title="Detect"
            text="Smart AI model identifies bottles accurately."
          />
          <Step
            icon={<Smartphone className="h-5 w-5" />}
            title="Reward"
            text="Instant eco-points sent to user’s app wallet."
          />
          <Step
            icon={<BarChart3 className="h-5 w-5" />}
            title="Impact"
            text="Track bottles collected and CO₂ saved."
          />
        </div>

        {/* Sustainability callout */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-lg text-center mt-6">
          <Leaf
            className="h-6 w-6"
            style={{ color: "var(--color-eco-green)" }}
          />
          <span className="text-[var(--color-eco-black)]/80 max-w-xl">
            Every bottle recycled through EcoPoint contributes to a more
            sustainable, circular economy — reducing waste, emissions, and the
            strain on our planet’s resources.
          </span>
        </div>

        {/* Reward line */}
        <div className="flex items-center justify-center gap-3 text-lg mt-3">
          <Gift
            className="h-5 w-5"
            style={{ color: "var(--color-eco-green)" }}
          />
          <span className="text-[var(--color-eco-black)]/80">
            Sustainability made rewarding — for you and the Earth.
          </span>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;

function Step({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg bg-white/70 p-4 backdrop-blur">
      <div
        className="mt-1 grid place-items-center h-8 w-8 rounded-full"
        style={{ backgroundColor: "var(--color-eco-white)" }}
      >
        <span style={{ color: "var(--color-eco-primary)" }}>{icon}</span>
      </div>
      <div>
        <p className="font-semibold text-[var(--color-eco-black)]">{title}</p>
        <p className="text-[var(--color-eco-black)]/75 text-sm mt-0.5">
          {text}
        </p>
      </div>
    </div>
  );
}
