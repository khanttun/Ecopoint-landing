import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MailIcon, SendIcon, Loader2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type FormDataShape = {
  name: string;
  email: string;
  message: string;
  // honeypot to reduce spam
  company?: string;
};

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<FormDataShape>({
    name: "",
    email: "",
    message: "",
    company: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<null | {
    type: "success" | "error";
    msg: string;
  }>(null);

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

    if (gradientRef.current) {
      gsap.to(gradientRef.current, {
        backgroundPosition: "200% 50%",
        duration: 12,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });
    }
  }, []);

  const validateEmail = (email: string) =>
    /[^\s@]+@[^\s@]+\.[^\s@]+/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // basic validation
    if (
      !formData.name.trim() ||
      !validateEmail(formData.email) ||
      !formData.message.trim()
    ) {
      setStatus({
        type: "error",
        msg: "Please fill in your name, a valid email, and a message.",
      });
      return;
    }

    // honeypot: if filled, likely a bot
    if (formData.company && formData.company.trim() !== "") {
      setStatus({ type: "success", msg: "Thanks!" });
      setFormData({ name: "", email: "", message: "", company: "" });
      return;
    }

    setLoading(true);
    setStatus(null);
    try {
      // POST to your API route or 3rd‑party form service
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (!res.ok) throw new Error("Network response was not ok");

      setStatus({
        type: "success",
        msg: "Message sent! We'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "", company: "" });
    } catch (err) {
      setStatus({
        type: "error",
        msg: "Something went wrong. Please try again or email us directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-32 px-6 md:px-8 overflow-hidden"
    >
      {/* Animated gradient background */}
      <div
        ref={gradientRef}
        className="absolute inset-0 [background:radial-gradient(1200px_600px_at_10%_10%,hsl(var(--primary)/0.12),transparent_50%),radial-gradient(900px_500px_at_90%_20%,hsl(var(--secondary)/0.10),transparent_55%),linear-gradient(180deg,hsl(var(--muted-foreground)/0.06),transparent_40%,hsl(var(--primary)/0.06))]"
        style={{ backgroundSize: "200% 200%" }}
      />

      <div className="relative z-10 container mx-auto max-w-4xl">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6">
            Let's Build a Greener Future Together
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-body">
            Have questions or want to partner with us? We'd love to hear from
            you.
          </p>
        </div>

        <div className="bg-card rounded-2xl p-6 md:p-10 shadow-sm border border-border/60 backdrop-blur">
          {/* status bar / live region */}
          <div aria-live="polite" className="sr-only">
            {status?.msg}
          </div>

          <form onSubmit={handleSubmit} className="space-y-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label
                  htmlFor="name"
                  className="text-sm md:text-base font-medium text-foreground"
                >
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  aria-required
                  className="text-base text-foreground bg-background/70 border-border focus-visible:ring-2 focus-visible:ring-primary"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-sm md:text-base font-medium text-foreground"
                >
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  aria-required
                  aria-invalid={
                    formData.email !== "" &&
                    !formData.email.match(/[^\s@]+@[^\s@]+\.[^\s@]+/)
                      ? true
                      : undefined
                  }
                  className="text-base text-foreground bg-background/70 border-border focus-visible:ring-2 focus-visible:ring-primary"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="message"
                className="text-sm md:text-base font-medium text-foreground"
              >
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell us about your inquiry..."
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="text-base text-foreground bg-background/70 border-border focus-visible:ring-2 focus-visible:ring-primary resize-none"
              />
            </div>

            {/* Honeypot field (hidden from users) */}
            <div className="hidden">
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                name="company"
                type="text"
                autoComplete="off"
                tabIndex={-1}
                value={formData.company}
                onChange={handleChange}
              />
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="w-full bg-primary text-white hover:bg-primary/90 font-medium text-base transition-transform duration-300 hover:scale-[1.02]"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" /> Sending…
                </span>
              ) : (
                <span className="inline-flex items-center">
                  Get in Touch{" "}
                  <SendIcon className="ml-2 h-5 w-5" strokeWidth={2} />
                </span>
              )}
            </Button>
          </form>

          <div className="mt-10 pt-8 border-t border-border/60">
            <div className="flex items-center justify-center gap-3">
              <MailIcon className="h-6 w-6 text-primary" strokeWidth={2} />
              <a
                href="mailto:eco_point@gmail.com"
                className="text-base md:text-lg text-primary hover:opacity-90 font-body transition"
              >
                eco_point@gmail.com
              </a>
            </div>

            {status && (
              <div
                role="status"
                className={`mt-6 mx-auto w-full md:w-2/3 rounded-lg border p-4 text-sm ${
                  status.type === "success"
                    ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300"
                    : "border-red-300 bg-red-50 text-red-800 dark:bg-red-950/30 dark:text-red-300"
                }`}
              >
                {status.msg}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
