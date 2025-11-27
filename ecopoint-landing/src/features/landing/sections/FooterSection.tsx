import * as React from "react";
import {
  MailIcon,
  MapPinIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
} from "lucide-react";

const FooterSection = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background border-t border-border/60 py-16 px-6 md:px-12">
      <div className="container mx-auto max-w-7xl grid gap-10 md:grid-cols-3 text-center md:text-left">
        {/* Brand and mission */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-foreground">Eco Point</h3>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-sm mx-auto md:mx-0">
            Empowering communities to recycle smarter and live greener — one
            bottle at a time.
          </p>
        </div>

        {/* Quick links */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
          <ul className="space-y-2 text-sm md:text-base text-muted-foreground">
            <li>
              <a href="#about" className="hover:text-primary transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#team" className="hover:text-primary transition-colors">
                Team
              </a>
            </li>
            <li>
              <a
                href="#future"
                className="hover:text-primary transition-colors"
              >
                Our Vision
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-primary transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-foreground">
            Get In Touch
          </h4>
          <ul className="space-y-3 text-sm md:text-base text-muted-foreground">
            <li className="flex items-center justify-center md:justify-start gap-2">
              <MailIcon className="h-5 w-5 text-primary" />
              <a
                href="mailto:eco_point@gmail.com"
                className="hover:text-primary transition-colors"
              >
                ecopoint46@gmail.com
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <MapPinIcon className="h-5 w-5 text-primary" />
              <span>Chiang Rai, Thailand</span>
            </li>
          </ul>
          <div className="flex justify-center md:justify-start gap-4 pt-3">
            <a
              href="#"
              aria-label="Facebook"
              className="hover:text-primary transition-colors"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="hover:text-primary transition-colors"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="hover:text-primary transition-colors"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-border/60 pt-6 text-center text-muted-foreground text-sm">
        © {currentYear} Eco Point. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterSection;
