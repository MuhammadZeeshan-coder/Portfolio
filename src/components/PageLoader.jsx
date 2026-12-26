import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import heroBg from "../assets/hero-bg.png";
import zeeshan from "../assets/zeeshan.png";
import p1 from "../assets/p1.png";
import p2 from "../assets/p2.png";
import p3 from "../assets/p3.png";
import p4 from "../assets/p4.png";
import p5 from "../assets/p5.png";
import p6 from "../assets/p6.png";
import { EASE_OUT } from "./motionConfig";

const PORTFOLIO_IMAGES = [heroBg, zeeshan, p1, p2, p3, p4, p5, p6];

const PageLoader = ({ onReady }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let isMounted = true;
    let loadedCount = 0;
    const total = PORTFOLIO_IMAGES.length;

    // Lock scroll while loader is active
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const finishLoading = () => {
      if (!isMounted) return;
      setProgress(100);
      setTimeout(() => {
        if (!isMounted) return;
        setVisible(false);
        document.body.style.overflow = prevOverflow;
        onReady?.();
      }, 280);
    };

    const handleAssetDone = () => {
      if (!isMounted) return;
      loadedCount += 1;
      const pct = Math.round((loadedCount / total) * 100);
      setProgress(pct);
      if (loadedCount >= total) {
        if (document.fonts?.ready) {
          document.fonts.ready.then(finishLoading).catch(finishLoading);
        } else {
          finishLoading();
        }
      }
    };

    // Preload all portfolio images into browser cache
    const imageRefs = PORTFOLIO_IMAGES.map((src) => {
      const img = new Image();
      img.onload = handleAssetDone;
      img.onerror = handleAssetDone;
      img.src = src;
      if (img.complete) {
        // Already cached
        img.onload = null;
        img.onerror = null;
        handleAssetDone();
      }
      return img;
    });

    // Safety fallback so slow connections never get stuck indefinitely
    const safetyTimer = setTimeout(finishLoading, 8000);

    return () => {
      isMounted = false;
      clearTimeout(safetyTimer);
      document.body.style.overflow = prevOverflow;
      imageRefs.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [onReady]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio assets"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--black)] px-6 text-white"
        >
          {/* Brand Mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="text-center"
          >
            <p
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Zeeshan<span className="text-[var(--green)]">.</span>
            </p>
            <p className="mt-1.5 text-xs uppercase tracking-[0.24em] text-[var(--green)]/90">
              Full Stack Developer
            </p>
          </motion.div>

          {/* Progress Bar */}
          <div className="mt-8 w-full max-w-xs">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-[var(--green)]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs font-medium text-white/65">
              <span>Loading portfolio...</span>
              <span className="tabular-nums text-[var(--green)] font-semibold">
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
