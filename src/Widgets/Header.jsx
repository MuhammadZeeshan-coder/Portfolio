import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  BriefcaseBusiness,
  ChevronDown,
  Code2,
  Sparkles,
  Zap,
} from "lucide-react";
import ButtonOne from "../Shared/ButtonOne";
import zeeshan from "../assets/zeeshan.png";
import heroBg from "../assets/hero-bg.png";
import { AnimatedCounter } from "../components/MotionPrimitives";
import { EASE_OUT } from "../components/motionConfig";

const Header = () => {
  return (
    <header
      id="hero"
      className="relative overflow-x-clip bg-cover bg-center pt-24 pb-14 lg:pb-0"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Subtle architectural grid overlay for depth without changing colors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#0b132b 1px, transparent 1px), linear-gradient(90deg, #0b132b 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Soft curved bottom fade into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--white)]/80 to-transparent"
      />

      <div
        id="hero-inner"
        className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl flex-col-reverse items-center justify-center gap-12 px-5 sm:px-8 md:px-10 lg:flex-row lg:justify-between lg:gap-12 lg:px-14"
      >
        {/* Left Content */}
        <div className="w-full lg:w-[54%] text-center lg:text-left pb-4 lg:pb-8">
          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="inline-flex items-center gap-2 rounded-full bg-white/75 px-4 py-1.5 shadow-sm backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--black)] opacity-40" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--black)]" />
            </span>
            <span
              className="text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-[var(--black)]"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Available for Freelance &amp; Projects
            </span>
          </motion.div>

          {/* Main Display Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT }}
            className="mt-5 text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-extrabold uppercase tracking-tight leading-[1.04] text-[var(--black)]"
            style={{ fontFamily: "Roboto, sans-serif" }}
          >
            I&apos;m Muhammad
            <span className="mt-1 block">
              <span className="inline-block bg-[var(--black)] px-3.5 py-0.5 text-[var(--green)] rounded-xl shadow-md">
                Zeeshan
              </span>
            </span>
          </motion.h1>

          {/* Role Line */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT }}
            className="mt-5 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
          >
            <h2
              className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-tight text-[var(--black)]"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Full Stack Developer
            </h2>
            <span
              aria-hidden="true"
              className="inline-flex items-center gap-1 rounded-full bg-[var(--black)]/10 px-3 py-1 text-xs font-semibold text-[var(--black)]"
            >
              <Code2 size={14} />
              React &amp; Node.js
            </span>
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT }}
            className="mt-5 max-w-xl mx-auto lg:mx-0 text-sm sm:text-base font-medium leading-7 text-[var(--black)]/85"
          >
            I work with a team of strategic professionals globally with leading
            brands. We believe progress comes from creativity, innovation, and
            building high-quality digital experiences that help businesses grow.
          </motion.p>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: EASE_OUT }}
            className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3.5"
          >
            <ButtonOne
              link="/Zeeshan_CV.pdf"
              download="Zeeshan_CV.pdf"
              name="Download CV"
              color="black"
              icon={<ArrowDownToLine size={18} />}
            />

            <ButtonOne
              link="#contact"
              name="Hire Me"
              color="secondary"
              icon={<BriefcaseBusiness size={18} />}
            />
          </motion.div>

          {/* Frosted Glass Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: EASE_OUT }}
            className="mt-9 inline-grid grid-cols-3 divide-x divide-[var(--black)]/15 rounded-2xl bg-white/65 px-2 py-3.5 shadow-[0_10px_30px_-14px_rgba(11,19,43,0.18)] backdrop-blur-md sm:px-4"
          >
            <div className="px-3 sm:px-5 text-center">
              <p className="text-xl sm:text-2xl font-extrabold text-[var(--black)] leading-none">
                <AnimatedCounter value={20} suffix="+" />
              </p>
              <p className="mt-1 text-[11px] sm:text-xs font-medium text-[var(--black)]/75">
                Projects
              </p>
            </div>

            <div className="px-3 sm:px-5 text-center">
              <p className="text-xl sm:text-2xl font-extrabold text-[var(--black)] leading-none">
                <AnimatedCounter value={6} suffix="+" />
              </p>
              <p className="mt-1 text-[11px] sm:text-xs font-medium text-[var(--black)]/75">
                Months Exp.
              </p>
            </div>

            <div className="px-3 sm:px-5 text-center">
              <p className="text-xl sm:text-2xl font-extrabold text-[var(--black)] leading-none">
                <AnimatedCounter value={100} suffix="%" />
              </p>
              <p className="mt-1 text-[11px] sm:text-xs font-medium text-[var(--black)]/75">
                Satisfaction
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Portrait Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: EASE_OUT }}
          className="relative flex w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[440px] justify-center lg:self-end"
        >
          {/* Stylish Arch Backdrop Frame */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[82%] w-[88%] rounded-t-full bg-gradient-to-b from-white/55 via-white/25 to-transparent shadow-inner backdrop-blur-[2px]"
          />

          {/* Subtle Decorative Orbit Ring */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 h-[78%] w-[94%] rounded-t-full border-t-2 border-x-2 border-dashed border-[var(--black)]/15"
          />

          {/* Portrait */}
          <img
            src={zeeshan}
            alt="Portrait of Muhammad Zeeshan, Full Stack Developer"
            width={420}
            height={520}
            fetchPriority="high"
            className="relative z-10 w-64 sm:w-80 md:w-[22rem] lg:w-[25rem] h-auto object-contain drop-shadow-[0_24px_32px_rgba(11,19,43,0.28)]"
          />

          {/* Floating Badge 1 - Top Right */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: EASE_OUT }}
            className="hidden sm:flex absolute top-14 -right-3 lg:-right-4 z-20 items-center gap-2 rounded-2xl bg-white/90 px-3.5 py-2.5 shadow-[0_14px_30px_-10px_rgba(11,19,43,0.22)] backdrop-blur-md"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--black)] text-[var(--green)]">
              <Zap size={16} />
            </span>
            <div className="leading-tight">
              <p className="text-xs font-bold text-[var(--black)]">Fast UI</p>
              <p className="text-[10px] font-medium text-[var(--black)]/65">
                Clean &amp; Responsive
              </p>
            </div>
          </motion.div>

          {/* Floating Badge 2 - Bottom Left */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: EASE_OUT }}
            className="hidden sm:flex absolute bottom-12 -left-4 lg:-left-6 z-20 items-center gap-2 rounded-2xl bg-[var(--black)] px-3.5 py-2.5 text-white shadow-[0_14px_30px_-10px_rgba(11,19,43,0.35)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--green)] text-[var(--black)]">
              <Sparkles size={16} />
            </span>
            <div className="leading-tight">
              <p className="text-xs font-bold text-white">Modern Web</p>
              <p className="text-[10px] font-medium text-white/70">
                Full Stack Apps
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#project"
        aria-label="Scroll to Projects section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="hidden md:flex absolute bottom-5 left-1/2 z-20 -translate-x-1/2 flex-col items-center text-[var(--black)]/70 transition-colors hover:text-[var(--black)]"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={22} />
        </motion.span>
      </motion.a>
    </header>
  );
};

export default Header;
