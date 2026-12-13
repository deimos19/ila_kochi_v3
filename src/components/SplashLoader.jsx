import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SITE_IMAGES = [
  "/images/hero-logo-trimmed.png",
  "/images/hero-banana-leaf.jpg",
  "/images/hero-prawn-flatlay.png",
  "/images/hero-mussels-flatlay.png",
  "/images/hero-pazhamkanji-flatlay.png",
  "/images/about_us_mobile.png",
  "/images/about_us_desktop.png",
  "/images/kochi-harbor-etching.png",
  "/images/Left-ila.png",
  "/images/Right-ila.png",
  "/images/ila-courtyard-bg.jpg",
  "/images/chemeen-roast-topview.jpg",
  "/images/koonthal-roast.jpg",
  "/images/koonthal-kanthari.jpg",
  "/images/coimbatore-landscape.jpg",
  "/images/burned-brick-wall.jpg",
  "/images/spotlight-1.jpg",
  "/images/spotlight-2.jpg",
  "/images/spotlight-3.jpg",
  "/images/swiggy-logo-white.png",
  "/images/zomato-logo-white.png",
];

const STATUS_MESSAGES = [
  "Checking internet connection",
  "Loading images and assets",
  "Preparing your experience",
];

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    const safetyTimer = setTimeout(finish, 8000);

    img.onload = async () => {
      try {
        if (typeof img.decode === "function") {
          await img.decode();
        }
      } catch {
        // Ignore decode errors on browsers with strict decode constraints
      } finally {
        clearTimeout(safetyTimer);
        finish();
      }
    };

    img.onerror = () => {
      clearTimeout(safetyTimer);
      finish();
    };

    img.src = src;
  });
}

function waitForOnline() {
  if (typeof navigator === "undefined" || navigator.onLine !== false) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const onOnline = () => {
      window.removeEventListener("online", onOnline);
      resolve();
    };
    window.addEventListener("online", onOnline);
    setTimeout(() => {
      window.removeEventListener("online", onOnline);
      resolve();
    }, 5000);
  });
}

export default function SplashLoader({ onComplete }) {
  const [stageIndex, setStageIndex] = useState(0);
  const [progress, setProgress] = useState(8);
  const [isSplitting, setIsSplitting] = useState(false);
  const [logoTarget, setLogoTarget] = useState({ x: 0, y: 0, scale: 1 });
  const splashLogoRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    async function runPreload() {
      // Step 1: Checking internet connection
      setStageIndex(0);
      setProgress(18);
      await waitForOnline();
      await new Promise((r) => setTimeout(r, 420));
      if (cancelled) return;

      // Step 2: Loading images and assets
      setStageIndex(1);
      setProgress(24);

      const total = SITE_IMAGES.length;
      let loaded = 0;

      const imagePromises = SITE_IMAGES.map((src) =>
        preloadImage(src).then(() => {
          if (cancelled) return;
          loaded += 1;
          const pct = 24 + Math.round((loaded / total) * 66);
          setProgress(pct);
        })
      );

      const fontsReady =
        document.fonts?.ready?.catch(() => undefined) ?? Promise.resolve();

      await Promise.all([...imagePromises, fontsReady]);
      if (cancelled) return;

      // Step 3: Preparing your experience
      setStageIndex(2);
      setProgress(100);
      await new Promise((r) => setTimeout(r, 550));
      if (cancelled) return;

      // Measure exact destination rect of the Hero top-center logo before splitting
      const heroLogoEl = document.getElementById("hero-brand-logo");
      const splashLogoEl = splashLogoRef.current;
      if (heroLogoEl && splashLogoEl) {
        const heroRect = heroLogoEl.getBoundingClientRect();
        const splashRect = splashLogoEl.getBoundingClientRect();
        if (heroRect.height > 0 && splashRect.height > 0) {
          setLogoTarget({
            x:
              heroRect.left +
              heroRect.width / 2 -
              (splashRect.left + splashRect.width / 2),
            y:
              heroRect.top +
              heroRect.height / 2 -
              (splashRect.top + splashRect.height / 2),
            scale: heroRect.height / splashRect.height,
          });
        }
      }

      setIsSplitting(true);
    }

    runPreload();

    return () => {
      cancelled = true;
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={STATUS_MESSAGES[stageIndex]}
      data-lenis-prevent
      className="fixed inset-0 z-[100] pointer-events-auto select-none overflow-hidden"
    >
      {/* UPPER BLACK CURTAIN HALF (moves UP past the seated logo on split) */}
      <motion.div
        initial={{ y: "0%" }}
        animate={isSplitting ? { y: "-100%" } : { y: "0%" }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        onAnimationComplete={() => {
          if (isSplitting) {
            document.body.style.overflow = "";
            onComplete?.();
          }
        }}
        className={`absolute top-0 inset-x-0 z-10 h-1/2 bg-black ${
          isSplitting
            ? "border-b border-[#22c55e] shadow-[0_4px_24px_rgba(34,197,94,0.45)]"
            : ""
        }`}
      />

      {/* LOWER BLACK CURTAIN HALF (moves DOWN on split, carrying the small grey status sentence) */}
      <motion.div
        initial={{ y: "0%" }}
        animate={isSplitting ? { y: "100%" } : { y: "0%" }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        className={`absolute bottom-0 inset-x-0 z-10 h-1/2 bg-black flex flex-col items-center justify-start pt-6 sm:pt-7 px-4 ${
          isSplitting
            ? "border-t border-[#22c55e] shadow-[0_-4px_24px_rgba(34,197,94,0.45)]"
            : ""
        }`}
      >
        <div className="h-5 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={stageIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={isSplitting ? { opacity: 0 } : { opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.24 }}
              className="text-xs sm:text-[13px] font-normal tracking-wide text-zinc-400 text-center"
            >
              {STATUS_MESSAGES[stageIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* FLOATING LOGO LAYER (above the curtains: glides UP to fit into Hero logo spot while upper curtain continues moving UP past it) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-1/2 z-30 flex justify-center pb-7 sm:pb-9">
        <motion.img
          ref={splashLogoRef}
          src="/images/hero-logo-trimmed.png"
          alt="ILA Kochi Logo"
          initial={{ opacity: 0, scale: 0.94, x: 0, y: 0 }}
          animate={
            isSplitting
              ? {
                  opacity: 1,
                  x: logoTarget.x,
                  y: logoTarget.y,
                  scale: logoTarget.scale,
                }
              : { opacity: 1, scale: 1, x: 0, y: 0 }
          }
          transition={
            isSplitting
              ? { duration: 0.62, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
          }
          className="h-24 sm:h-28 lg:h-32 w-auto origin-center object-contain mix-blend-screen"
        />
      </div>

      {/* THIN GREEN LINE LOADER AT VERTICAL MIDPOINT (expands across full screen width before splitting the halves) */}
      {!isSplitting && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 inset-x-0 z-20 flex items-center justify-center"
        >
          <div className="relative h-[2px] w-full bg-white/[0.08] overflow-hidden">
            <motion.div
              className="mx-auto h-full w-full origin-center bg-gradient-to-r from-[#16a34a] via-[#4ade80] to-[#16a34a] shadow-[0_0_12px_rgba(74,222,128,0.75)]"
              initial={{ scaleX: 0.05 }}
              animate={{ scaleX: progress / 100 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
