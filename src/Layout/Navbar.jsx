import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MoveUpRight, X } from "lucide-react";
import NavbarList from "../Shared/NavbarList";
import ButtonOne from "../Shared/ButtonOne";
import { EASE_OUT } from "../components/motionConfig";

const NAV_ITEMS = [
  { id: "hero", link: "#hero", name: "Home" },
  { id: "project", link: "#project", name: "Projects" },
  { id: "tech-stack", link: "#tech-stack", name: "Tech Stack" },
  { id: "about", link: "#about", name: "About Me" },
  { id: "services", link: "#services", name: "Services" },
  { id: "contact", link: "#contact", name: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed top-0 left-0 z-50 w-full px-4 sm:px-6 lg:px-8"
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-6 transition-all duration-300 ${
          scrolled
            ? "mt-3 bg-white/85 py-3 shadow-[0_12px_32px_-12px_rgba(11,19,43,0.16)] backdrop-blur-xl"
            : "bg-transparent py-5"
        }`}
      >
        {/* Logo */}
        <a
          href="#hero"
          className="text-2xl md:text-3xl font-bold whitespace-nowrap text-[var(--black)]"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          Zeeshan.
        </a>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_ITEMS.map((item) => (
            <NavbarList
              key={item.id}
              link={item.link}
              name={item.name}
              isActive={activeId === item.id}
            />
          ))}
        </ul>

        {/* Desktop Button */}
        <div className="hidden lg:block">
          <ButtonOne
            link="#contact"
            name="Hire Me"
            icon={<MoveUpRight size={18} />}
            color="white"
          />
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="lg:hidden rounded-lg p-2 text-[var(--black)] transition hover:bg-black/5"
          aria-label={menuOpen ? "Close Menu" : "Toggle Menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="lg:hidden mx-auto mt-3 max-w-7xl rounded-3xl bg-white/95 px-6 py-6 shadow-[0_20px_40px_-15px_rgba(11,19,43,0.18)] backdrop-blur-xl"
          >
            <ul className="flex flex-col items-center gap-5">
              {NAV_ITEMS.map((item) => (
                <NavbarList
                  key={item.id}
                  link={item.link}
                  name={item.name}
                  isActive={activeId === item.id}
                  onClick={closeMenu}
                />
              ))}
              <li className="pt-2 w-full flex justify-center">
                <ButtonOne
                  link="#contact"
                  name="Hire Me"
                  icon={<MoveUpRight size={18} />}
                  color="white"
                  onClick={closeMenu}
                />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
