import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, Share2, Instagram, MapPin, MessageCircle } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantData";
import { EASE_SMOOTH } from "../utils/motionPresets";

export default function HeroShowcase({
  slides,
  currentIndex,
  onPrev,
  onNext,
  onSelectSlide,
  onPauseChange,
  lang,
  onToggleLang,
  copy,
  onExploreSpecials,
  onExploreAbout,
  onExploreTawa,
}) {
  const heroRef = useRef(null);
  const [sharedNotice, setSharedNotice] = useState(false);
  const slide = slides[currentIndex];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Bidirectional scroll-out / scroll-back-in transforms for Hero components
  const headerScrollOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const headerScrollY = useTransform(scrollYProgress, [0, 0.45], [0, -24]);
  const leftScrollOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const leftScrollX = useTransform(scrollYProgress, [0, 0.65], [0, -48]);
  const dishScrollOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const dishScrollScale = useTransform(scrollYProgress, [0, 0.72], [1, 0.88]);
  const dishScrollY = useTransform(scrollYProgress, [0, 0.72], [0, -36]);
  const bottomScrollOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const bottomScrollY = useTransform(scrollYProgress, [0, 0.5], [0, 22]);

  const handleShare = async () => {
    const shareData = {
      title: `ILA Kochi — ${slide.heroTitleMl} (${slide.heroTagEn})`,
      text: lang === "en" ? slide.descEn : slide.descMl,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareData.title} — ${window.location.href}`);
        setSharedNotice(true);
        setTimeout(() => setSharedNotice(false), 2400);
      }
    } catch {
      // User dismissed native share sheet
    }
  };

  const subheading = lang === "en" ? slide.subheadingEn : slide.subheadingMl;
  const description = lang === "en" ? slide.descEn : slide.descMl;

  return (
    <section
      ref={heroRef}
      id="hero"
      onMouseEnter={() => onPauseChange(true)}
      onMouseLeave={() => onPauseChange(false)}
      className="relative flex min-h-[100dvh] lg:h-[100dvh] lg:min-h-[680px] w-full flex-col justify-between overflow-hidden bg-[#0b0b0c] pt-5 sm:pt-6 pb-5 sm:pb-6 px-5 sm:px-10 md:px-14"
    >
      {/* Existing Banana Leaf (Vazhayila) Hero Background + Moody Dark Overlay */}
      <img
        src="/images/hero-banana-leaf.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#0b0b0c]/75 via-[#07180c]/52 to-[#0b0b0c]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_65%_45%,rgba(0,0,0,0.1)_0%,rgba(11,11,12,0.74)_100%)]"
      />

      {/* TOP HEADER ROW: Editorial Quick Links on Left, Centered ILA Kochi Logo, Hamburger Reserved Top-Right */}
      <motion.div
        style={{ opacity: headerScrollOpacity, y: headerScrollY }}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EASE_SMOOTH }}
        className="relative z-30 grid w-full shrink-0 grid-cols-3 items-start"
      >
        {/* Top-Left Vertical-Bar Quick Links (adapted from editorial reference) */}
        <div className="flex items-start gap-2.5 pt-1">
          <span className="mt-0.5 h-10 w-[2px] bg-[#f5a623]" aria-hidden="true" />
          <div className="flex flex-col items-start gap-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-300">
            <button
              type="button"
              onClick={onExploreSpecials}
              className="hover:text-[#f5a623] transition-colors cursor-pointer text-left"
            >
              {lang === "en" ? "Specials" : "സ്പെഷ്യൽസ്"}
            </button>
            <button
              type="button"
              onClick={onExploreAbout}
              className="hover:text-[#f5a623] transition-colors cursor-pointer text-left"
            >
              {lang === "en" ? "About Us" : "ഞങ്ങളെക്കുറിച്ച്"}
            </button>
            <button
              type="button"
              onClick={onExploreTawa}
              className="hover:text-[#f5a623] transition-colors cursor-pointer text-left"
            >
              {lang === "en" ? "Tawa Specials" : "തവ സ്പെഷ്യൽസ്"}
            </button>
          </div>
        </div>

        {/* Top-Center Stationary ILA Kochi Logo */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <img
              src="/images/hero-logo-trimmed.png"
              alt="ILA Kochi Kitchen Logo"
              className="h-20 sm:h-24 lg:h-28 w-auto object-contain mix-blend-screen select-none"
            />
          </motion.div>
        </div>

        {/* Right spacer matching fixed top-right circular hamburger */}
        <div aria-hidden="true" />
      </motion.div>

      {/* Dish Visuals (Mobile: upper-middle centered, attached left & enlarged so heading overlaps top and bottom touches description; Desktop: right side untouched) */}
      <motion.div
        style={{ opacity: dishScrollOpacity, scale: dishScrollScale, y: dishScrollY }}
        className="pointer-events-none absolute top-[42%] -translate-y-1/2 left-[-10%] sm:left-[-6%] w-[106vw] sm:w-[96vw] z-[15] flex items-center justify-start lg:inset-y-0 lg:top-0 lg:translate-y-0 lg:left-auto lg:right-0 lg:w-[54vw] xl:w-[56vw] lg:justify-center"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, scale: 0.96, x: 18 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.98, x: -12 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full items-center justify-start lg:justify-center"
          >
            <img
              src={slide.gifUrl}
              alt={`${slide.heroTitleEn} (${slide.heroTagEn}) at ILA Kochi`}
              className={
                slide.isPhoto
                  ? "h-[48vh] sm:h-[54vh] lg:h-[88vh] xl:h-[94vh] w-full object-contain object-left lg:object-center scale-[1.34] sm:scale-[1.32] lg:scale-[1.2] xl:scale-[1.24] drop-shadow-[0_28px_40px_rgba(0,0,0,0.92)] select-none"
                  : "h-[46vh] sm:h-[50vh] lg:h-[70vh] w-full max-w-[680px] object-contain object-left lg:object-center lg:my-auto lg:px-4 drop-shadow-[0_24px_34px_rgba(0,0,0,0.92)] select-none"
              }
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Mobile-only subtle top & bottom scrim keeping top heading & bottom copy sharp while dish stays vibrant in center */}
      <div
        aria-hidden="true"
        className="lg:hidden pointer-events-none absolute inset-0 z-[18] bg-[linear-gradient(180deg,rgba(11,11,12,0.8)_0%,rgba(11,11,12,0.16)_38%,rgba(11,11,12,0.22)_66%,rgba(11,11,12,0.88)_100%)]"
      />

      {/* MAIN EDITORIAL STAGE (Left Top Headline + Italic Flourish + Left-Bordered Description) */}
      <motion.div
        style={{ opacity: leftScrollOpacity, x: leftScrollX }}
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.08, ease: EASE_SMOOTH }}
        className="relative z-20 flex w-full flex-1 min-h-0 items-start lg:items-center pt-2 sm:pt-3 lg:pt-0"
      >
        <div className="flex w-full lg:w-[53%] h-full lg:h-auto flex-col items-start justify-between text-left lg:pr-6 py-2 min-h-0">
          {/* Top-Left Slide Counter + Bold English Hero Title + Italic Accent (min-h ensures description heading meets enlarged mobile dish) */}
          <div className="w-full min-h-[50vh] sm:min-h-[52vh] lg:min-h-0">
            <p className="font-[family-name:var(--font-serif-italic)] italic text-lg sm:text-xl text-neutral-300/90 tracking-wider mb-1">
              {currentIndex + 1} / {slides.length}
            </p>

            <div className="w-full py-1">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={`${slide.id}-bgtitle`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  aria-label={`${slide.heroTitleEn} ${slide.scriptAccentEn}`}
                  className="select-none font-display font-bold text-white leading-[1.24] sm:leading-[1.2] lg:leading-[1.18] tracking-tight text-[clamp(2.2rem,8vw,3.15rem)] sm:text-5xl lg:text-[60px] xl:text-[72px] drop-shadow-[0_6px_24px_rgba(0,0,0,0.9)]"
                >
                  {slide.heroTitleEn}
                </motion.h1>
              </AnimatePresence>
            </div>

            {/* Delicate Italic Serif Accent (kept at its existing position on mobile) */}
            <div className="relative z-30 mt-14 sm:mt-16 lg:mt-6 flex justify-end pr-4 sm:pr-6 lg:pr-2 lg:translate-x-4 xl:translate-x-8">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${slide.id}-accent`}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.3 }}
                  className="font-[family-name:var(--font-serif-italic)] italic text-4xl sm:text-5xl lg:text-[58px] xl:text-[66px] text-[#f5a623] drop-shadow-[0_4px_18px_rgba(0,0,0,0.92)] select-none"
                >
                  {slide.scriptAccentEn}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Left-Bordered Editorial Description Block (strictly below hero image on mobile) */}
          <div className="mt-2 sm:mt-3 lg:mt-8 w-full max-w-md border-l border-white/25 pl-4 sm:pl-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${slide.id}-editorial-${lang}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="min-h-[76px]"
              >
                <h2 className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#f5a623]">
                  {subheading}
                </h2>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-neutral-300 line-clamp-3">
                  {description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Share Action */}
            <div className="mt-2.5 flex items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-wider text-neutral-400 hover:text-[#f5a623] transition-colors cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5 text-neutral-300 group-hover:text-[#f5a623] transition-colors" />
                <span>{copy.shareLabel}</span>
              </button>
              {sharedNotice && (
                <span className="text-[11px] text-[#f5a623]">{copy.sharedToast}</span>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Subtle Bottom Fade for Crisp Bottom Bar Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#0b0b0c] via-[#0b0b0c]/60 to-transparent"
      />

      {/* BOTTOM ANCHOR ROW: Socials + EN|ML on Left, ILA Kochi Seal Ribbon + Thin Line Arrows on Right */}
      <motion.div
        style={{ opacity: bottomScrollOpacity, y: bottomScrollY }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.14, ease: EASE_SMOOTH }}
        className="relative z-30 w-full shrink-0 pt-2"
      >
        <div className="flex items-end justify-between">
          {/* Bottom-Left: Social Icons + Language Toggle */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-3.5 text-white">
              <a
                href={RESTAURANT_INFO.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp ILA Kochi"
                className="hover:text-[#f5a623] transition-colors"
              >
                <MessageCircle className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              </a>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="ILA Kochi Google Maps Location"
                className="hover:text-[#f5a623] transition-colors"
              >
                <MapPin className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              </a>
              <a
                href={RESTAURANT_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="ILA Kochi on Instagram"
                className="hover:text-[#f5a623] transition-colors"
              >
                <Instagram className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              </a>
            </div>

            <span className="h-3.5 w-[1px] bg-white/20" aria-hidden="true" />

            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider">
              <button
                type="button"
                onClick={() => onToggleLang("en")}
                className={`cursor-pointer transition-colors ${
                  lang === "en" ? "text-[#f5a623]" : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                EN
              </button>
              <span className="text-neutral-600">|</span>
              <button
                type="button"
                onClick={() => onToggleLang("ml")}
                className={`cursor-pointer transition-colors ${
                  lang === "ml" ? "text-[#f5a623]" : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                ML
              </button>
            </div>
          </div>

          {/* Bottom-Right: Unique ILA Kochi Notched Ribbon Seal + Thin Horizontal Carousel Arrows */}
          <div className="flex items-end gap-5 sm:gap-8">
            {/* Unique ILA Kochi Coastal Seal Ribbon (adapted from reference bottom-right badge) */}
            <div
              className="hidden sm:flex flex-col items-center justify-center bg-[#f5a623] text-black px-3 pt-2.5 pb-4 shadow-xl"
              style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%)" }}
            >
              <span className="font-malayalam text-sm font-bold leading-none">തനത്</span>
              <span className="mt-1 text-[8px] font-bold uppercase tracking-[0.2em]">KOCHI</span>
              <span className="text-[8px] font-bold uppercase tracking-[0.2em]">TASTE</span>
            </div>

            {/* Thin Editorial Line Arrows (← →) + Slide Indicator Dots */}
            <div className="flex flex-col items-end gap-2 pb-1">
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous dish"
                  className="text-neutral-400 hover:text-[#f5a623] transition-colors cursor-pointer p-1"
                >
                  <ArrowLeft className="h-5 w-5 stroke-[1.4]" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next dish"
                  className="text-neutral-400 hover:text-[#f5a623] transition-colors cursor-pointer p-1"
                >
                  <ArrowRight className="h-5 w-5 stroke-[1.4]" />
                </button>
              </div>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured dish slides">
                {slides.map((item, idx) => {
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show ${item.heroTagEn}`}
                      onClick={() => onSelectSlide(idx)}
                      className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                        active ? "w-5 bg-[#f5a623]" : "w-1.5 bg-neutral-600 hover:bg-neutral-400"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
