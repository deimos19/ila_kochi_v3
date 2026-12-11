import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useMotionValueEvent } from "framer-motion";
import { ArrowLeft, ArrowRight, Flame, Sparkles } from "lucide-react";

const ML_DURATION_MS = 2600;
const TOTAL_DISH_DURATION_MS = 5800;

export default function MenuHighlightWheel({ dishes, lang }) {
  const tawaDishes = dishes.slice(0, 3);
  const stepRef = useRef(0);

  const targetRot = useMotionValue(0);
  const smoothRot = useSpring(targetRot, { stiffness: 120, damping: 22, mass: 0.9 });

  const [rotDeg, setRotDeg] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [stepCount, setStepCount] = useState(0);
  const [displayLang, setDisplayLang] = useState("ml");

  useMotionValueEvent(smoothRot, "change", (latest) => {
    setRotDeg(latest);
  });

  // Discrete step helper: endless 3-dish circular loop (120° per dish)
  const stepBy = (dir) => {
    stepRef.current += dir;
    const nextStep = stepRef.current;
    const len = tawaDishes.length;
    targetRot.set(nextStep * (360 / len));
    setActiveIdx(((nextStep % len) + len) % len);
    setDisplayLang("ml");
    setStepCount((c) => c + 1);
  };

  // For every dish turn: show Malayalam first -> morph into English -> auto-advance to next dish
  useEffect(() => {
    setDisplayLang("ml");

    const mlToEnTimer = setTimeout(() => {
      setDisplayLang("en");
    }, ML_DURATION_MS);

    const nextDishTimer = setTimeout(() => {
      stepBy(1);
    }, TOTAL_DISH_DURATION_MS);

    return () => {
      clearTimeout(mlToEnTimer);
      clearTimeout(nextDishTimer);
    };
  }, [stepCount, tawaDishes.length]);

  const activeDish = tawaDishes[activeIdx] || tawaDishes[0];
  const isMlPhase = displayLang === "ml";

  return (
    <section
      id="menu-highlight"
      aria-label="Tawa Specials Showcase"
      className="relative flex h-[100dvh] min-h-[680px] w-full flex-col justify-end lg:justify-center overflow-hidden bg-[#0b0b0c] border-t border-white/10 px-6 pb-8 pt-6 sm:px-12 md:px-16 lg:pl-24 lg:pr-14 xl:pl-32"
    >
      {/* Hero Banana Leaf Background Image */}
      <img
        src="/images/hero-banana-leaf.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center select-none"
      />

      {/* Half-Page Black Overlay + Chalkboard Tiny Compact White Grains */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black via-black/92 via-[48%] to-black/25 lg:bg-gradient-to-r lg:from-black lg:via-black/95 lg:via-[46%] lg:to-black/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 chalkboard-grain opacity-95 [mask-image:linear-gradient(to_top,black_38%,transparent_72%)] lg:[mask-image:linear-gradient(to_right,black_38%,transparent_68%)]"
      />

      {/* Ambient Warm Tawa Ember Glow behind the Mannchatty (Desktop only — hidden on mobile view) */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-0 right-0 z-10 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(245,166,35,0.14)_0%,transparent_70%)]"
      />

      {/* KERALA STYLE TRADITIONAL BLACK MANNCHATTY (Mobile: semicircle attached to right side; Desktop: quarter-circle at top-right) */}
      <div className="pointer-events-none absolute inset-0 lg:inset-y-0 lg:left-auto lg:right-0 lg:h-full lg:w-[56%] z-20">
        <div className="pointer-events-none absolute top-[38%] sm:top-[42%] right-0 translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] sm:h-[540px] sm:w-[540px] lg:top-0 lg:left-auto lg:right-0 lg:translate-x-1/2 lg:-translate-y-1/2 lg:h-[1080px] lg:w-[1080px] xl:h-[1240px] xl:w-[1240px]">
          {/* Rotating Black Clay Mannchatty Exterior + Turned Earthen Collar & Side Ear Ridges */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full mannchatty-vessel"
            style={{ transform: `rotate(${rotDeg}deg)` }}
          >
            {/* Hand-burnished earthen clay pore texture on the vessel rim */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full mannchatty-clay-grain opacity-90"
            />
            {/* Three sculpted traditional Mannchatty rim ear ridges so pot rotation reads subtly */}
            {[0, 120, 240].map((angle) => (
              <div
                key={angle}
                aria-hidden="true"
                style={{ transform: `rotate(${angle}deg)` }}
                className="absolute inset-0 rounded-full"
              >
                <div className="mx-auto mt-[-4px] h-3.5 w-24 sm:w-28 lg:h-5 lg:w-44 rounded-full border border-[#5c483d]/45 bg-gradient-to-b from-[#352b25] via-[#1c1613] to-transparent shadow-[0_6px_14px_rgba(0,0,0,0.85)]" />
              </div>
            ))}
          </div>

          {/* Subtle Warm Terracotta Inner Lip Ring */}
          <div className="pointer-events-none absolute inset-[5.2%] rounded-full border border-[#6e523f]/35" />

          {/* DEEP SUNKEN MANNCHATTY INTERIOR: Featured Tawa Dish Sits Recessed Inside with Deep Inner-Border Black Shading */}
          <div className="pointer-events-none absolute inset-[7%] z-10 overflow-hidden rounded-full border-2 border-black bg-[#040303]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`pot-${activeDish.id}-${stepCount}`}
                initial={{ opacity: 0, scale: 0.9, rotate: -12 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.94, rotate: 12 }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 inset-y-0 h-full w-[56%] lg:inset-y-auto lg:left-0 lg:bottom-0 lg:h-[58%] lg:w-[58%] overflow-hidden"
              >
                <img
                  src={activeDish.imageCard}
                  alt={activeDish.nameEn}
                  className={`h-full w-full object-cover object-center ${activeDish.imageZoomClass || "scale-110"} brightness-[0.95] contrast-[1.06] select-none`}
                />
              </motion.div>
            </AnimatePresence>

            {/* 3D Sunken Bowl Depth Layers & Heavy Black Inner-Border Clay Wall Shade */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 rounded-full bg-[radial-gradient(circle,transparent_56%,rgba(0,0,0,0.52)_74%,rgba(0,0,0,0.88)_88%,#000000_100%)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 z-20 rounded-full shadow-[inset_0_0_90px_28px_rgba(0,0,0,0.98),inset_0_0_32px_10px_rgba(0,0,0,0.96)]"
            />
          </div>
        </div>
      </div>

      {/* Mobile-only subtle left scrim so overlapping top/dish text stays sharp over the right-side pot */}
      <div
        aria-hidden="true"
        className="lg:hidden pointer-events-none absolute inset-0 z-[25] bg-gradient-to-r from-black/65 via-black/25 to-transparent"
      />

      {/* LEFT / TOP CONTENT PANEL: Tawa Specials Pinned to Top on Mobile + Animated Malayalam -> English Dish Showcase */}
      <div className="relative z-30 h-full w-full lg:w-[48%] flex flex-col justify-between text-left py-2 sm:py-4 lg:py-10">
        {/* Left-Top Section Heading: Tawa Specials + 01 / 03 counter */}
        <div className="flex items-baseline gap-4 pb-2 lg:pt-2">
          <span className="font-display text-lg sm:text-2xl lg:text-3xl font-bold tracking-[0.14em] text-[#f5a623]">
            Tawa Specials
          </span>
          <span className="h-[2px] w-8 bg-[#f5a623]/70 self-center" />
          <span className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-wider text-white">
            0{activeIdx + 1} / 0{tawaDishes.length}
          </span>
        </div>

        {/* Dish Showcase: Always Begins in Malayalam, then Beautifully Morphs to English */}
        <div className="my-auto min-h-[225px] sm:min-h-[270px] lg:min-h-[300px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeDish.id}-${displayLang}-${stepCount}`}
              initial={{ opacity: 0, y: 16, x: -20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, x: 18, filter: "blur(6px)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 sm:mt-3"
            >
              {/* Raised Button-Style Dish Tag Badge + Active Bilingual Reveal Pill */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#f5a623]/65 bg-gradient-to-r from-[#f5a623]/25 via-[#f5a623]/15 to-[#f5a623]/10 px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#ffb940] shadow-[0_0_24px_rgba(245,166,35,0.22),inset_0_1px_0_rgba(255,255,255,0.18)]">
                  <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span className={isMlPhase ? "font-malayalam tracking-normal text-xs sm:text-sm" : ""}>
                    {isMlPhase ? activeDish.tagMl : activeDish.tagEn}
                  </span>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wider text-neutral-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                  <span
                    className={`h-2 w-2 rounded-full ${isMlPhase ? "bg-[#f5a623] animate-pulse" : "bg-emerald-400"
                      }`}
                  />
                  <span className={isMlPhase ? "font-malayalam" : "uppercase tracking-[0.16em]"}>
                    {isMlPhase ? "മലയാളം" : "English"}
                  </span>
                </span>
              </div>

              {/* Bigger Single-Line Animated Title (allowed to extend cleanly over right column) */}
              <motion.h2
                initial={{ opacity: 0, y: 12, filter: "blur(5px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className={`mt-4 whitespace-nowrap lg:w-max text-white drop-shadow-[0_6px_22px_rgba(0,0,0,0.9)] ${isMlPhase
                  ? "font-malayalam text-[clamp(1.6rem,6.6vw,3.1rem)] sm:text-5xl lg:text-[64px] xl:text-[74px] font-bold tracking-normal leading-[1.08]"
                  : "font-display text-[clamp(2rem,8.4vw,3.75rem)] sm:text-6xl lg:text-7xl xl:text-[86px] font-bold uppercase tracking-tight leading-[0.98]"
                  }`}
              >
                {isMlPhase ? activeDish.nameMl : activeDish.nameEn}
              </motion.h2>

              {/* Animated Golden Accent Line + Bilingual Sub-label */}
              <div className="mt-2.5 flex items-center gap-3">
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="h-[2px] w-12 origin-left bg-[#f5a623]"
                />
                <span
                  className={`text-xs sm:text-sm font-medium text-[#f5a623]/90 ${isMlPhase ? "uppercase tracking-[0.18em]" : "font-malayalam"
                    }`}
                >
                  {isMlPhase ? activeDish.nameEn : activeDish.nameMl}
                </span>
              </div>

              {/* Animated Description */}
              <motion.p
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.48, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`mt-3 sm:mt-4 max-w-lg text-xs sm:text-sm lg:text-base leading-relaxed text-neutral-300 line-clamp-3 sm:line-clamp-none ${isMlPhase ? "font-malayalam" : ""
                  }`}
              >
                {isMlPhase ? activeDish.descMl : activeDish.descEn}
              </motion.p>

              {/* Animated Spice Profile */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 sm:mt-5 flex items-center gap-3"
              >
                <span
                  className={`inline-flex items-center gap-1.5 text-xs tracking-wider text-neutral-300 ${isMlPhase ? "font-malayalam tracking-normal" : "uppercase"
                    }`}
                >
                  <Flame className="h-3.5 w-3.5 text-[#f5a623]" />
                  {isMlPhase ? activeDish.spiceMl : activeDish.spiceEn}
                </span>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Borderless, Background-Free Left/Right Control Arrows */}
        <div className="mt-4 sm:mt-6 flex items-center gap-5">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label={lang === "en" ? "Previous Tawa Special" : "മുമ്പത്തെ തവ വിഭവം"}
            className="bg-transparent border-0 p-1 text-neutral-300 transition-colors duration-200 hover:text-[#f5a623] active:scale-95 cursor-pointer focus:outline-none"
          >
            <ArrowLeft className="h-5 w-5 sm:h-6 sm:w-6 stroke-[1.6]" />
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label={lang === "en" ? "Next Tawa Special" : "അടുത്ത തവ വിഭവം"}
            className="bg-transparent border-0 p-1 text-neutral-300 transition-colors duration-200 hover:text-[#f5a623] active:scale-95 cursor-pointer focus:outline-none"
          >
            <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6 stroke-[1.6]" />
          </button>
        </div>
      </div>
    </section>
  );
}
