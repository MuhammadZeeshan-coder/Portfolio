import { ArrowUp, Mail, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "../components/MotionPrimitives";

const QUICK_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Projects", href: "#project" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const CONTACT_LINKS = [
  {
    label: "Email",
    href: "mailto:mzeeshan151109@gmail.com",
    value: "mzeeshan151109@gmail.com",
    icon: <Mail size={17} />,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/923103696838",
    value: "+92 3103696838",
    icon: <MessageCircle size={17} />,
    external: true,
  },
  {
    label: "Call",
    href: "tel:+923103696838",
    value: "Karachi, Pakistan",
    icon: <Phone size={17} />,
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-[var(--black)] text-[var(--white)]">
      {/* Lime accent top border matching original theme */}
      <div className="h-1 w-full bg-[var(--green)]" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pt-14 pb-9">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand */}
            <div className="lg:col-span-5">
              <a
                href="#hero"
                className="inline-block text-2xl sm:text-3xl font-bold text-white"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Muhammad <span className="text-[var(--green)]">Zeeshan.</span>
              </a>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--green)]">
                Full Stack Developer
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
                Crafting fast, responsive, and user-focused web applications
                that turn ideas into reliable digital experiences.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-3">
              <h3
                className="text-sm font-semibold uppercase tracking-wider text-white"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5">
                {QUICK_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-white/70 transition-colors duration-200 hover:text-[var(--green)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Links */}
            <div className="lg:col-span-4">
              <h3
                className="text-sm font-semibold uppercase tracking-wider text-white"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Get in Touch
              </h3>
              <ul className="mt-4 space-y-3">
                {CONTACT_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="group inline-flex items-center gap-3 text-sm text-white/75 transition-colors duration-200 hover:text-white"
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[var(--green)] transition-colors duration-200 group-hover:bg-[var(--green)] group-hover:text-[var(--black)]"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span className="truncate">{item.value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="text-xs sm:text-sm text-white/70">
                &copy; {currentYear} Muhammad Zeeshan. All rights reserved.
              </p>
              <p className="mt-1 text-xs text-white/50">
                Built with care, clean code, and attention to detail.
              </p>
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--green)]/60 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--green)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--green)] hover:text-[var(--black)] cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </Reveal>
      </div>
    </footer>
  );
};

export default Footer;
