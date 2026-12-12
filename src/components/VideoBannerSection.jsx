import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fadeScaleIn, fadeSlideDown, fadeSlideLeft, fadeSlideRight } from "../utils/motionPresets";

const ILA_SPECIALS = [
  {
    id: "tawa-fry",
    num: "01",
    title: "Tawa Fry",
    subtitle: "Fresh Harbour Catch",
    description:
      "Wild-caught pearl spot karimeen, seer, or red snapper hand-rubbed with freshly cracked pepper, shallots, Kashmiri chilli, and turmeric, seared crisp on cast-iron tawa in virgin coconut oil and curry leaves.",
  },
  {
    id: "pazhamkanji",
    num: "02",
    title: "Pazhamkanji",
    subtitle: "Earthen Clay-Pot Heritage",
    description:
      "Overnight fermented Kerala matta rice steeped in chilled spiced buttermilk with pearl shallots, green kanthari chillies, crispy curd-soaked thairu mulaku, and rich clay-pot red fish curry on the side.",
  },
  {
    id: "oonum-meenum",
    num: "03",
    title: "Oonum Meenum",
    subtitle: "Kochi Midday Ritual",
    description:
      "Comforting red matta rice served warm alongside tangy Malabar kudampuli fish curry, homestyle vegetable sides, and crackling hot coastal fish fry straight off the kitchen griddle.",
  },
  {
    id: "meen-pollichathu",
    num: "04",
    title: "Meen Pollichathu",
    subtitle: "Grilled Banana Leaf Parcel",
    description:
      "Whole marinated karimeen coated in slow-caramelized shallot-ginger masala and thick first-press coconut milk, sealed inside flame-wilted banana leaf and slow-roasted until smoky and tender.",
  },
  {
    id: "kakka-fry",
    num: "05",
    title: "Kakka Fry",
    subtitle: "Backwater Clam Delicacy",
    description:
      "Tender Cochin backwater black clams slow-roasted to a dark, aromatic finish with crispy coconut slivers, crushed Tellicherry black pepper, caramelized shallots, fennel, and crackling curry leaves.",
  },
];

export default function VideoBannerSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ILA_SPECIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeItem = ILA_SPECIALS[activeIndex];

  return (
    <section
      id="showcase-video"
      aria-label="ILA Specials Video Showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full md:h-[100dvh] overflow-hidden bg-[#0b0b0c] p-0 m-0 leading-normal"
    >
      {/* Full-Width Looping Video (Mobile preserves video height; Desktop locks strictly to 100dvh) */}
      <motion.div
        {...fadeScaleIn(0, 1.04)}
        className="h-full w-full"
      >
        <video
          src="/images/video.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          className="block w-full h-auto md:h-full md:object-cover md:object-center pointer-events-none select-none"
        />
      </motion.div>

      {/* Balanced Dark Edge Vignette Scrim so live video shines cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-[linear-gradient(180deg,rgba(11,11,12,0.72)_0%,rgba(11,11,12,0.12)_32%,transparent_65%,rgba(11,11,12,0.28)_100%)] md:bg-[radial-gradient(ellipse_at_center,rgba(11,11,12,0.16)_28%,rgba(11,11,12,0.82)_100%)]"
      />

      {/* ILA SPECIALS Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col justify-between px-4 py-5 sm:px-8 sm:py-8 md:px-14 md:py-10 lg:px-20 lg:py-12">
        {/* Top Centered Section Title */}
        <motion.div
          {...fadeSlideDown(0.05)}
          className="flex flex-col items-center text-center shrink-0"
        >
          <span className="font-display text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#f5a623]">
            Signature Curations
          </span>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-[0.1em] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]">
            ILA{" "}
            <span className="font-[family-name:var(--font-serif-italic)] italic font-semibold normal-case tracking-normal text-[#f5a623] text-[1.12em]">
              Specials
            </span>
          </h2>
        </motion.div>

        {/* Left & Right Columns (Desktop/Tablet only — hidden on mobile view so only ILA Specials title shows) */}
        <div className="hidden md:flex w-full flex-1 items-center justify-between gap-6">
          {/* LEFT COLUMN: Numbered Special Item Titles */}
          <motion.div
            {...fadeSlideLeft(0.1)}
            className="w-[41%] sm:w-[36%] md:w-[26%] lg:w-[22%]"
          >
            <ul className="flex flex-col gap-1.5 sm:gap-2.5 md:gap-3" aria-label="ILA Specials list">
              {ILA_SPECIALS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`group flex w-full items-center gap-1.5 sm:gap-2.5 border-l-2 py-0.5 pl-2 sm:pl-3.5 text-left transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "border-[#f5a623] text-white translate-x-1"
                          : "border-white/20 text-zinc-300/75 hover:border-white/60 hover:text-white"
                      }`}
                    >
                      <span
                        className={`font-display text-[10px] sm:text-xs tracking-[0.16em] ${
                          isActive ? "text-[#f5a623]" : "text-zinc-400/70"
                        }`}
                      >
                        {item.num}.
                      </span>
                      <span
                        className={`font-display text-xs sm:text-base md:text-lg lg:text-xl font-bold uppercase tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] ${
                          isActive ? "text-[#f5a623]" : "text-white/85 group-hover:text-white"
                        }`}
                      >
                        {item.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* RIGHT COLUMN: Enlarged Description of Active Special Dish */}
          <motion.div
            {...fadeSlideRight(0.14)}
            className="w-[56%] sm:w-[54%] md:w-[40%] lg:w-[36%] flex justify-end"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="w-full border-r-2 border-[#f5a623] pr-3 sm:pr-5 md:pr-6 text-right"
              >
                <p className="font-display text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-[#f5a623] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                  {activeItem.subtitle}
                </p>
                <h3 className="mt-0.5 sm:mt-1 font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold uppercase tracking-wide leading-[1.05] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.95)]">
                  {activeItem.title}
                </h3>
                <p className="mt-2 sm:mt-3 text-xs sm:text-base md:text-lg lg:text-xl leading-relaxed text-zinc-100/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                  {activeItem.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bottom Spacer on desktop so left/right columns stay centered nicely below top title */}
        <div className="hidden md:block h-4 shrink-0" aria-hidden="true" />
      </div>
    </section>
  );
}
