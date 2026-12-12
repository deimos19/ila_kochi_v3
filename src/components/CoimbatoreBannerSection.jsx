import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function CoimbatoreBannerSection() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Continuous opposing horizontal motion across the full scroll range:
  // "we are coming to" -> left to right only; "coimbatore" -> right to left only
  const lineOneX = useTransform(scrollYProgress, [0, 0.5, 1], ["-45%", "0%", "45%"]);
  const lineTwoX = useTransform(scrollYProgress, [0, 0.5, 1], ["45%", "0%", "-45%"]);
  const textOpacity = useTransform(scrollYProgress, [0.02, 0.2, 0.8, 0.98], [0.2, 1, 1, 0.2]);

  // Subtle depth zoom + IN/OUT opacity fade on full-width Coimbatore landscape background
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.06]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.25, 1, 1, 0.25]);

  // Dynamic bottom curve: flat at bottom edge before rising cleanly as the logo pushes up at scroll center,
  // then relaxes back flat down as scroll continues past center
  const archPeakY = useTransform(scrollYProgress, [0.14, 0.44, 0.56, 0.86], [174, 12, 12, 174]);
  const archBaseY = useTransform(scrollYProgress, [0.14, 0.44, 0.56, 0.86], [174, 166, 166, 174]);
  const archPath = useTransform(
    [archPeakY, archBaseY],
    ([pY, bY]) =>
      `M 0,180 L 0,${bY} L 200,${bY} C 460,${bY} 560,${pY} 720,${pY} C 880,${pY} 980,${bY} 1240,${bY} L 1440,${bY} L 1440,180 Z`
  );

  // Logo medallion pushes up from bottom in sync with the rising arch curve, then goes back down on further scroll
  const circleY = useTransform(scrollYProgress, [0.14, 0.44, 0.56, 0.86], ["135%", "0%", "0%", "135%"]);
  const circleOpacity = useTransform(scrollYProgress, [0.12, 0.24, 0.76, 0.88], [0, 1, 1, 0]);
  const circleScale = useTransform(scrollYProgress, [0.14, 0.42, 0.58, 0.86], [0.85, 1, 1, 0.85]);

  // Green -> Hero banana leaf -> Logo fade in -> Green -> Logo fade out scroll cycle
  const leafBgOpacity = useTransform(scrollYProgress, [0.20, 0.34, 0.56, 0.68], [0, 1, 1, 0]);
  const logoOpacity = useTransform(scrollYProgress, [0.34, 0.45, 0.64, 0.76], [0, 1, 1, 0]);
  const logoScale = useTransform(scrollYProgress, [0.34, 0.45, 0.64, 0.76], [0.84, 1, 1, 0.84]);

  return (
    <section
      ref={sectionRef}
      id="coimbatore-arrival"
      aria-label="We are coming to Coimbatore"
      className="relative w-full h-[460px] sm:h-[580px] md:h-[660px] lg:h-[86vh] min-h-[520px] overflow-hidden bg-[#0b0b0c] p-0 m-0"
    >
      {/* FULL-WIDTH SCREEN COIMBATORE LANDSCAPE PHOTOGRAPH BACKGROUND */}
      <motion.div
        style={{ scale: bgScale, opacity: bgOpacity }}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      >
        <img
          src="/images/coimbatore-landscape.jpg"
          alt="Coimbatore landscape featuring Marudhamalai temple, Western Ghats, and Adiyogi"
          loading="lazy"
          className="h-full w-full object-cover object-center select-none"
        />
      </motion.div>

      {/* Atmospheric Dark Gradient Scrim so Hollow Outline Typography Stands Out Crisply */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/45 via-black/25 to-black/60"
      />

      {/* CENTERED LARGER HOLLOW OUTLINE TITLES (z-20) */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 pb-10 sm:pb-14 text-center overflow-hidden">
        <motion.h2
          style={{ opacity: textOpacity }}
          className="flex flex-col items-center w-full"
        >
          <motion.span
            style={{ x: lineOneX }}
            className="block whitespace-nowrap font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[108px] font-bold uppercase tracking-[0.07em] leading-[1.0] outline-text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)]"
          >
            we are coming to
          </motion.span>

          <motion.span
            style={{ x: lineTwoX }}
            className="block whitespace-nowrap mt-1 sm:mt-2 font-display text-6xl sm:text-8xl md:text-[120px] lg:text-[168px] xl:text-[210px] font-extrabold uppercase tracking-[0.04em] leading-[0.9] outline-text-grey drop-shadow-[0_8px_24px_rgba(0,0,0,0.7)]"
          >
            coimbatore
          </motion.span>
        </motion.h2>
      </div>

      {/* DYNAMIC SCROLL-DRIVEN SMOOTH CURVE ARCH (#0b0b0c) PUSHED BY THE RISING CIRCLE (z-30) */}
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 z-30 h-[84px] sm:h-[125px] md:h-[150px] lg:h-[175px] xl:h-[190px] w-full"
      >
        <motion.path d={archPath} fill="#0b0b0c" />
      </svg>

      {/* BOTTOM-CENTER LEAF GREEN MEDALLION PUSHING UP INTO THE ARCH WITH 360-DEGREE SHADOW (z-40) */}
      <div className="pointer-events-none absolute bottom-1.5 sm:bottom-2.5 lg:bottom-3.5 left-1/2 -translate-x-1/2 z-40">
        <motion.div
          style={{ y: circleY, opacity: circleOpacity, scale: circleScale }}
          className="relative h-14 w-14 sm:h-20 sm:w-20 md:h-24 md:w-24 lg:h-28 lg:w-28 xl:h-32 xl:w-32 rounded-full border border-[#5ba347]/45 bg-gradient-to-br from-[#2e6f27] via-[#1c4b17] to-[#0f2e0d] overflow-hidden flex items-center justify-center shadow-[0_0_38px_10px_rgba(0,0,0,0.95),0_0_72px_18px_rgba(32,96,28,0.45),inset_0_0_20px_rgba(0,0,0,0.55)]"
        >
          {/* Step 2 -> 4: Hero Banana Leaf Background Texture inside the Circle */}
          <motion.div
            style={{ opacity: leafBgOpacity }}
            className="absolute inset-0 z-10"
          >
            <img
              src="/images/hero-banana-leaf.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-full w-full object-cover object-center scale-110 select-none"
            />
            <div className="absolute inset-0 bg-black/30" />
          </motion.div>

          {/* Step 3 -> 5: Centered ILA Kochi Logo Fading In & Out */}
          <motion.div
            style={{ opacity: logoOpacity, scale: logoScale }}
            className="relative z-20 flex h-full w-full items-center justify-center p-3 sm:p-4 lg:p-5"
          >
            <img
              src="/images/hero-logo-trimmed.png"
              alt="ILA Kochi Logo"
              loading="lazy"
              className="h-full w-full object-contain mix-blend-screen drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] select-none"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
