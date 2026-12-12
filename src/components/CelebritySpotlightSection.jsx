import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Clapperboard, ExternalLink, Film, Sparkles, Star } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantData";
import { EASE_SMOOTH, VIEWPORT_IN_OUT, fadeScaleIn, fadeSlideLeft, fadeSlideRight, fadeSlideUp } from "../utils/motionPresets";

const SPOTLIGHT_FRAMES = [
  {
    id: "spotlight-1",
    frameCode: "ILA 35MM • 01A",
    src: "/images/spotlight-1.jpg",
    alt: "Cinema & sports guests visiting ILA Kochi outdoor courtyard",
    caption: "Courtyard Visits",
  },
  {
    id: "spotlight-2",
    frameCode: "ILA 35MM • 02A",
    src: "/images/spotlight-2.jpg",
    alt: "Malayalam film artists outside ILA Kochi storefront",
    caption: "Mollywood Evenings",
  },
  {
    id: "spotlight-3",
    frameCode: "ILA 35MM • 03A",
    src: "/images/spotlight-3.jpg",
    alt: "Celebrated actors and creators at ILA Kochi entrance",
    caption: "Star Gatherings",
  },
];

const FALLBACK_GOOGLE_REVIEWS = [
  {
    id: "rev-1",
    author: "Arjun Menon",
    initials: "AM",
    rating: 5,
    timeAgo: "2 weeks ago",
    text: "Tawa Karimeen fry and morning Pazhamkanji with thairu mulaku taste like authentic homestyle Kochi cooking.",
    highlight: "Tawa Fry • Pazhamkanji",
  },
  {
    id: "rev-2",
    author: "Sneha Nair",
    initials: "SN",
    rating: 5,
    timeAgo: "1 month ago",
    text: "Warm courtyard vibe and soulful seafood. Oonum Meenum at lunch is comforting and Kakka fry is a standout favourite.",
    highlight: "Oonum Meenum • Kakka Fry",
  },
  {
    id: "rev-3",
    author: "Rohan Mathew",
    initials: "RM",
    rating: 4,
    timeAgo: "1 month ago",
    text: "Meen Pollichathu wrapped in banana leaf is rich with shallots and coconut milk, and service is genuinely warm.",
    highlight: "Meen Pollichathu",
  },
  {
    id: "rev-4",
    author: "Devika Krishnan",
    initials: "DK",
    rating: 5,
    timeAgo: "3 weeks ago",
    text: "A true Fort Kochi coastal feel in Edappally—fresh catch daily, smoky curry leaf aromas, and relaxed late-evening dining.",
    highlight: "Chemeen Roast • Sadhya",
  },
];

function GoogleColorLogo({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

/** Continuous full-width white/silver line drawings flowing left -> right across one unified section */
function SectionSpanningDrawings() {
  return (
    <motion.svg
      viewBox="0 0 1440 760"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 0.18 }}
      viewport={VIEWPORT_IN_OUT}
      transition={{ duration: 0.8, ease: EASE_SMOOTH }}
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
    >
      {/* Sweeping continuous white ribbon crossing from Left Col into Right Col */}
      <path
        d="M -20,165 C 240,120 390,340 690,265 C 970,195 1130,360 1460,255"
        stroke="#ffffff"
        strokeWidth="1.35"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
      <path
        d="M -30,610 C 280,685 520,490 790,555 C 1060,620 1240,475 1470,545"
        stroke="#e2e8f0"
        strokeWidth="1.15"
        strokeDasharray="4 7"
        strokeLinecap="round"
      />

      {/* Left Side Filmy Camera & Reel Line Sketch */}
      <g transform="translate(36 470) rotate(-8)" stroke="#ffffff" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
        <rect x="0" y="22" width="54" height="36" rx="6" />
        <polygon points="54,32 76,20 76,60 54,48" />
        <circle cx="15" cy="11" r="10" />
        <circle cx="39" cy="11" r="10" />
        <circle cx="15" cy="11" r="2.5" />
        <circle cx="39" cy="11" r="2.5" />
      </g>

      {/* Top-Right Cinema Clapperboard Line Sketch */}
      <g transform="translate(1290 62) rotate(11)" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="0" y="16" width="60" height="40" rx="4" />
        <path d="M 0,16 L 60,4 L 63,14 L 3,26 Z" />
        <line x1="14" y1="13" x2="20" y2="22" />
        <line x1="30" y1="10" x2="36" y2="19" />
        <line x1="46" y1="7" x2="52" y2="16" />
      </g>

      {/* Center Bridge Hand-Drawn Stars */}
      <path
        d="M 685,175 L 690,190 L 705,195 L 690,200 L 685,215 L 680,200 L 665,195 L 680,190 Z"
        stroke="#ffffff"
        strokeWidth="1.35"
      />
      <path
        d="M 755,410 L 758,420 L 768,423 L 758,426 L 755,436 L 752,426 L 742,423 L 752,420 Z"
        stroke="#e2e8f0"
        strokeWidth="1.2"
      />
      <path
        d="M 1030,130 L 1033,139 L 1042,142 L 1033,145 L 1030,154 L 1027,145 L 1018,142 L 1027,139 Z"
        stroke="#ffffff"
        strokeWidth="1.2"
      />

      {/* Right-Bottom Kerala Curry Leaf Line Drawing */}
      <g transform="translate(1265 615) rotate(-6)" stroke="#e2e8f0" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 0,48 C 18,32 38,20 62,12" />
        <path d="M 18,35 C 14,22 24,14 32,26 C 28,33 22,36 18,35 Z" />
        <path d="M 36,24 C 33,11 43,4 50,17 C 46,23 40,26 36,24 Z" />
        <path d="M 28,38 C 36,44 46,38 40,28 C 34,30 30,34 28,38 Z" />
        <path d="M 48,26 C 56,31 65,25 58,16 C 53,18 50,22 48,26 Z" />
      </g>

      {/* Subtle White Accent Dots Left to Right */}
      <circle cx="120" cy="295" r="2.2" fill="#ffffff" />
      <circle cx="480" cy="675" r="2" fill="#e2e8f0" />
      <circle cx="645" cy="315" r="2.5" fill="#ffffff" />
      <circle cx="885" cy="145" r="2" fill="#e2e8f0" />
      <circle cx="1175" cy="495" r="2.4" fill="#ffffff" />
    </motion.svg>
  );
}

function SprocketColumn() {
  return (
    <div
      aria-hidden="true"
      className="flex w-4 sm:w-5 shrink-0 flex-col justify-between py-2 px-1 bg-[#0b0b0d]"
    >
      {Array.from({ length: 8 }).map((_, i) => (
        <span
          key={i}
          className="block h-2.5 w-full rounded-[2px] bg-[#1e1e24] border border-white/15"
        />
      ))}
    </div>
  );
}

export default function CelebritySpotlightSection() {
  const [reviews, setReviews] = useState(FALLBACK_GOOGLE_REVIEWS);
  const [overallRating, setOverallRating] = useState("4.0");
  const [totalReviewsLabel, setTotalReviewsLabel] = useState("Google Maps");
  const [isReelPaused, setIsReelPaused] = useState(false);
  const [isReviewsPaused, setIsReviewsPaused] = useState(false);
  const [reviewPage, setReviewPage] = useState(0);

  // Optional live Google Places API v1 auto-fetch when Vite env credentials are configured
  useEffect(() => {
    const apiKey = import.meta.env.VITE_GOOGLE_PLACES_API_KEY;
    const placeId = import.meta.env.VITE_GOOGLE_PLACE_ID;
    if (!apiKey || !placeId) return;

    const controller = new AbortController();

    async function fetchGoogleReviews() {
      try {
        const res = await fetch(
          `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
          {
            headers: {
              "X-Goog-Api-Key": apiKey,
              "X-Goog-FieldMask": "rating,userRatingCount,reviews",
            },
            signal: controller.signal,
          }
        );
        if (!res.ok) return;
        const data = await res.json();
        if (typeof data.rating === "number") {
          setOverallRating(data.rating.toFixed(1));
        }
        if (typeof data.userRatingCount === "number") {
          setTotalReviewsLabel(`${data.userRatingCount}+ Google reviews`);
        }
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          const parsed = data.reviews
            .map((rev, idx) => {
              const name = rev.authorAttribution?.displayName || "Google Guest";
              const initials = name
                .split(" ")
                .map((p) => p[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();
              return {
                id: rev.name || `live-rev-${idx}`,
                author: name,
                initials: initials || "G",
                rating: rev.rating || 5,
                timeAgo: rev.relativePublishTimeDescription || "Verified guest",
                text: rev.text?.text || rev.originalText?.text || "",
                highlight: "Google Verified Visit",
              };
            })
            .filter((r) => r.text);
          if (parsed.length > 0) {
            setReviews(parsed);
            setReviewPage(0);
          }
        }
      } catch {
        // Keep curated fallback silently if aborted or offline
      }
    }

    fetchGoogleReviews();
    return () => controller.abort();
  }, []);

  // Group reviews into windows of exactly 2 cards for horizontal auto-scroll
  const reviewPages = useMemo(() => {
    const pages = [];
    for (let i = 0; i < reviews.length; i += 2) {
      const pair = reviews.slice(i, i + 2);
      if (pair.length === 1 && reviews.length > 1) {
        pair.push(reviews[0]);
      }
      pages.push(pair);
    }
    return pages;
  }, [reviews]);

  useEffect(() => {
    if (isReviewsPaused || reviewPages.length <= 1) return undefined;
    const timer = setInterval(() => {
      setReviewPage((prev) => (prev + 1) % reviewPages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isReviewsPaused, reviewPages.length]);

  const loopFrames = [...SPOTLIGHT_FRAMES, ...SPOTLIGHT_FRAMES];

  return (
    <section
      id="spotlight"
      aria-label="Celebrity Spotlight and Google Reviews"
      className="relative w-full lg:h-[100dvh] lg:max-h-[100dvh] flex items-center overflow-hidden bg-[#0b0b0c] py-12 sm:py-14 lg:py-8 px-4 sm:px-8 lg:px-14 xl:px-20"
    >
      {/* Unified Cool White / Slate Ambient Glow Bridging Both Columns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_55%_65%_at_28%_45%,rgba(255,255,255,0.06)_0%,rgba(148,163,184,0.03)_42%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_50%_60%_at_76%_50%,rgba(226,232,240,0.04)_0%,transparent_72%)]"
      />

      {/* Continuous Left-to-Right White Hand-Drawn Cinema & Culinary Sketches */}
      <SectionSpanningDrawings />

      <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
        {/* ================= LEFT COLUMN: DIAGONAL SIGNATURE TITLE + TOP-TO-DOWN 35MM FILM REEL ================= */}
        <div className="relative lg:col-span-6 flex flex-col items-start">
          {/* Top-Left Diagonal Signature Title */}
          <motion.div
            {...fadeSlideLeft(0.05)}
            className="relative z-20 self-start -rotate-[6deg] origin-top-left pl-1 sm:pl-2 mb-4 sm:mb-5 lg:mb-3"
          >
            <div className="inline-flex items-center gap-2 font-display text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#f5a623]/90">
              <Clapperboard className="h-3.5 w-3.5 text-[#f5a623]" />
              <span>Cinema &amp; Social Moments</span>
            </div>

            <h2 className="mt-1 font-['Dancing_Script',cursive] text-3xl sm:text-4xl xl:text-[48px] font-bold leading-[1.04] text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
              When the Taste
              <span className="block pl-6 sm:pl-8 text-[#f5a623]">
                Steals the Spotlight
              </span>
            </h2>

            {/* White diagonal signature flourish stroke */}
            <svg
              viewBox="0 0 280 22"
              fill="none"
              aria-hidden="true"
              className="mt-0.5 ml-6 sm:ml-8 h-3.5 w-44 sm:w-56 opacity-80"
            >
              <path
                d="M 4,14 C 72,4 165,4 274,11"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M 195,16 C 224,14 252,14 268,18"
                stroke="#ffffff"
                strokeWidth="1.3"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>
          </motion.div>

          {/* 35mm Cinema Filmstrip Reel Viewport (Fits comfortably within 100dvh, Continuous Top -> Down Loop) */}
          <motion.div
            {...fadeScaleIn(0.08, 0.94)}
            onMouseEnter={() => setIsReelPaused(true)}
            onMouseLeave={() => setIsReelPaused(false)}
            className="relative mx-auto w-full max-w-[360px] sm:max-w-[380px] h-[360px] sm:h-[410px] lg:h-[calc(100dvh-13rem)] max-h-[500px] overflow-hidden rounded-lg border border-white/20 bg-[#0d0d10] shadow-[0_24px_60px_rgba(0,0,0,0.9)] transition-colors duration-300 hover:border-white/40"
          >
            {/* Projector Gate Badge with white border */}
            <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/75 px-3 py-1 backdrop-blur-md">
              <Film className="h-3 w-3 text-[#f5a623]" />
              <span className="font-display text-[10px] uppercase tracking-[0.24em] text-zinc-200">
                ILA Spotlight Reel
              </span>
            </div>

            {/* Smooth Top & Bottom Feather Vignettes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-[#0b0b0c] via-[#0b0b0c]/60 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-[#0b0b0c] via-[#0b0b0c]/60 to-transparent"
            />

            {/* Continuously Moving Filmstrip Track (Top to Down: y -50% -> 0%) */}
            <motion.div
              animate={isReelPaused ? undefined : { y: ["-50%", "0%"] }}
              transition={{
                repeat: Infinity,
                duration: 22,
                ease: "linear",
              }}
              className="flex flex-col will-change-transform"
            >
              {loopFrames.map((frame, index) => (
                <div
                  key={`${frame.id}-${index}`}
                  className="flex flex-col border-b-2 border-white/10 bg-[#121216]"
                >
                  {/* Film Frame Header Bar */}
                  <div className="flex items-center justify-between px-6 py-1 text-[9px] font-mono tracking-[0.2em] text-zinc-300/80 bg-[#0d0d10]">
                    <span>{frame.frameCode}</span>
                    <span>▶ 24 FPS</span>
                  </div>

                  {/* Frame Row: Left Sprockets | Celebrity Photo | Right Sprockets */}
                  <div className="flex items-stretch">
                    <SprocketColumn />

                    <div className="relative flex-1 aspect-[4/5] overflow-hidden bg-zinc-950">
                      <img
                        src={frame.src}
                        alt={frame.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03] select-none"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,transparent_45%,rgba(11,11,12,0.75)_100%)]"
                      />
                      <div className="pointer-events-none absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[10px] uppercase tracking-[0.18em]">
                        <span className="font-display font-semibold text-white/95 drop-shadow">
                          {frame.caption}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#f5a623]">
                          <Sparkles className="h-2.5 w-2.5" />
                          ILA Kochi
                        </span>
                      </div>
                    </div>

                    <SprocketColumn />
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* ================= RIGHT COLUMN: COMPACT 2-CARD HORIZONTAL AUTO-SCROLL GOOGLE REVIEWS ================= */}
        <div
          className="relative lg:col-span-6 flex flex-col justify-center"
          onMouseEnter={() => setIsReviewsPaused(true)}
          onMouseLeave={() => setIsReviewsPaused(false)}
        >
          {/* Header & Live Google Rating Summary (White border + slate glass + white hover) */}
          <motion.div
            {...fadeSlideRight(0.06)}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/15 pb-4"
          >
            <div>
              <div className="inline-flex items-center gap-2">
                <GoogleColorLogo className="h-4 w-4" />
                <span className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-[#f5a623]">
                  Google Reviews
                </span>
              </div>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold uppercase tracking-wide text-white leading-none">
                Guest{" "}
                <span className="font-[family-name:var(--font-serif-italic)] italic font-semibold normal-case text-[#f5a623] text-[1.12em]">
                  Applause
                </span>
              </h3>
            </div>

            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 self-start sm:self-auto rounded-xl border border-white/20 bg-slate-900/60 px-3.5 py-2 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-300 hover:border-white/55 hover:bg-slate-800/75"
            >
              <span className="font-display text-xl sm:text-2xl font-bold leading-none text-white">
                {overallRating}
              </span>
              <div className="flex flex-col">
                <div className="flex items-center gap-0.5" aria-label={`${overallRating} out of 5 stars`}>
                  {[0, 1, 2, 3].map((i) => (
                    <Star key={i} className="h-3 w-3 fill-[#f5a623] text-[#f5a623]" />
                  ))}
                  <Star
                    className={`h-3 w-3 ${
                      Number(overallRating) >= 4.5
                        ? "fill-[#f5a623] text-[#f5a623]"
                        : "text-neutral-500"
                    }`}
                  />
                </div>
                <span className="mt-0.5 text-[9px] uppercase tracking-[0.14em] text-zinc-400 group-hover:text-white transition-colors">
                  {totalReviewsLabel}
                </span>
              </div>
              <ExternalLink className="h-3.5 w-3.5 text-zinc-400 group-hover:text-white transition-colors" />
            </a>
          </motion.div>

          {/* Horizontal Auto-Scrolling Window (Strictly 2 Compact Slate Glass Cards per Window) */}
          <motion.div
            {...fadeSlideUp(0.12)}
            className="mt-5 w-full overflow-hidden"
          >
            <motion.div
              animate={{ x: `-${reviewPage * 100}%` }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full will-change-transform"
            >
              {reviewPages.map((pair, pageIdx) => (
                <div
                  key={`page-${pageIdx}`}
                  className="grid w-full shrink-0 grid-cols-2 gap-2.5 sm:gap-4"
                >
                  {pair.map((review, cardIdx) => (
                    <article
                      key={`${review.id}-${pageIdx}-${cardIdx}`}
                      className="group flex flex-col justify-between rounded-xl border border-white/20 bg-slate-900/55 p-3 sm:p-4 backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] transition-all duration-300 hover:border-white/50 hover:bg-slate-800/70"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 font-display text-xs font-bold tracking-wider text-[#4ade80]">
                              {review.initials}
                            </div>
                            <div className="min-w-0">
                              <h4 className="truncate font-display text-sm sm:text-base font-semibold tracking-wide text-white">
                                {review.author}
                              </h4>
                              <div className="flex items-center gap-1.5">
                                <div className="flex items-center gap-0.5">
                                  {Array.from({ length: 5 }).map((_, starIdx) => (
                                    <Star
                                      key={starIdx}
                                      className={`h-2.5 w-2.5 ${
                                        starIdx < review.rating
                                          ? "fill-[#f5a623] text-[#f5a623]"
                                          : "text-zinc-600"
                                      }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-[10px] text-zinc-400 truncate">
                                  {review.timeAgo}
                                </span>
                              </div>
                            </div>
                          </div>

                          <GoogleColorLogo className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                        </div>

                        <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-zinc-200/95">
                          &ldquo;{review.text}&rdquo;
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Window Pagination Indicators + Direct Google Maps Link (White borders/bg/hover) */}
          <motion.div
            {...fadeSlideUp(0.18, 18)}
            className="mt-5 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2" aria-label="Review carousel pages">
              {reviewPages.map((_, idx) => {
                const isActive = idx === reviewPage;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setReviewPage(idx)}
                    aria-label={`Show review window ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-7 bg-white"
                        : "w-2 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                );
              })}
            </div>

            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-slate-900/60 px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md transition-all duration-300 hover:border-white/75 hover:bg-white/15"
            >
              <GoogleColorLogo className="h-3.5 w-3.5" />
              <span>View All Reviews on Google</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
