import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";

const HeroSection: React.FC = () => {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(
      headlineRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    )
      .fromTo(
        subheadlineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.4"
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.4"
      );
  }, []);

  const smoothScroll = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const offset = 80;
    const top = el.offsetTop - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(226, 226, 226, 0), rgba(0,0,0,0.75))",
        }}
      />

      <motion.video
        src="https://c.animaapp.com/mgyu67x7UPrLbn/img/ai_1.mp4"
        poster="https://c.animaapp.com/mgyu67x7UPrLbn/img/ai_1-poster.png"
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      <div className="relative z-20 container mx-auto px-8 h-full">
        <div className="grid md:grid-cols-2 gap-12 h-full items-center">
          <div className="flex flex-col justify-center space-y-8">
            <div className="relative inline-block p-6 rounded-xl">
              <div
                className="absolute inset-0 rounded-xl blur-sm"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(117, 117, 117, 0.75) 0%, rgba(88, 88, 88, 0.5) 60%, rgba(0,0,0,0) 100%)",
                }}
              />
              <div className="relative z-10 space-y-4">
                <h1
                  ref={headlineRef}
                  className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight"
                  style={{ color: "var(--color-eco-white)" }}
                >
                  Turn bottles into{" "}
                  <span style={{ color: "var(--color-eco-primary)" }}>
                    rewards
                  </span>
                  , instantly.
                </h1>

                <p
                  ref={subheadlineRef}
                  className="text-xl md:text-2xl"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  EcoPoint uses a YOLO-powered Reverse Vending Machine to detect
                  bottles, prevent fraud, and sync points to your mobile app.
                </p>
              </div>
            </div>

            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => smoothScroll("contact")}
                className="font-medium text-base transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: "var(--color-eco-primary)",
                  color: "var(--color-eco-white)",
                }}
              >
                Join the Movement
                <ArrowRightIcon className="ml-2 h-5 w-5" strokeWidth={2} />
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={() => smoothScroll("about")}
                className="font-medium text-base transition-all duration-300"
                style={{
                  backgroundColor: "transparent",
                  color: "var(--color-eco-primary)",
                  borderColor: "var(--color-eco-primary)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget.style.backgroundColor =
                    "var(--color-eco-primary)"),
                    (e.currentTarget.style.color = "var(--color-eco-white)");
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget.style.backgroundColor = "transparent"),
                    (e.currentTarget.style.color = "var(--color-eco-primary)");
                }}
              >
                Learn More
              </Button>
            </div>
          </div>

          <motion.div
            className="hidden md:flex items-center justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          ></motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
