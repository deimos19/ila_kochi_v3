import { motion } from "framer-motion";
import { EASE_SMOOTH, VIEWPORT_IN_OUT, fadeScaleIn, fadeSlideDown, fadeSlideLeft, fadeSlideUp } from "../utils/motionPresets";

const TAWA_SPECIALS_ITEMS = [
  { name: "CHEMMEEN ROAST", color: "#eef2ee" },
  { name: "KOONTHAL ROAST", color: "#eef2ee" },
  { name: "KOONTHAL KANTHARI", color: "#eef2ee" },
];

const TAWA_FRY_ITEMS = [
  { name: "KALANJI", color: "#eef2ee" },
  { name: "KARIMEEN", color: "#f3f3ee" },
  { name: "KILIMEEN", color: "#eef2ee" },
  { name: "NEY MEEN", color: "#f3f3ee" },
  { name: "KERA", color: "#ece3a9" },
  { name: "CHEMBALLY", color: "#c9e7d6" },
  { name: "AVOLI", color: "#f3f3ee" },
  { name: "SILOPI", color: "#f3f3ee" },
  { name: "HAMOOR", color: "#ece3a9" },
  { name: "MANTHAL", color: "#d7ece2" },
  { name: "VATTA", color: "#cfd8d5" },
];

const LEFT_CURRY_ITEMS = [
  { name: "KAKKA FRY", color: "#bae0e8" },
  { name: "KOZHUVA PEERA", color: "#bae0e8" },
  { name: "BEEF FRY / ROAST", color: "#d5e7dd" },
  { name: "KERA MULAKITAT", color: "#c7bce4" },
  { name: "MATHI VATTICHATHU", color: "#f2a4ba" },
  { name: "CHICKEN CURRY", color: "#f2a4ba" },
];

const MAIN_COURSE_ITEMS = [
  { name: "MEALS", color: "#f1efe8" },
  { name: "SPL KANJI", color: "#f1efe8" },
  { name: "PAZHAM KANJI", color: "#f1efe8" },
  { name: "KANJI", color: "#f1efe8" },
];

const NIGHT_SPECIAL_ITEMS = [
  { name: "PAAL KAPPA", color: "#bfe2e8" },
  { name: "PAAL PORATTA", color: "#bfe2e8" },
  { name: "KIZHI PORATTA", color: "#bfe2e8" },
  { name: "FISH MOLEE . (LIVE)", color: "#f4a7bc" },
  { name: "MEEN POLLICHATH", color: "#f4a7bc" },
  { name: "HAMOOR KANTARI", color: "#f4a7bc" },
  { name: "CKN KURUMULAKITTATH", color: "#cbc0e6" },
];

const BREADS_ITEMS = ["APPAM", "PUTTU", "PORATTA"];

function ChalkDoodlesLayer() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      {/* Top-Left Corner: Pastel Vine, Blossom Flower & Tiny Dots */}
      <svg
        viewBox="0 0 110 95"
        className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 w-12 sm:w-20 lg:w-24 opacity-80"
        fill="none"
      >
        <path
          d="M 6,62 C 12,34 26,16 62,10"
          stroke="#c9e7d6"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M 18,38 C 6,32 6,22 18,24 C 24,25 22,34 18,38 Z"
          stroke="#c9e7d6"
          strokeWidth="1.5"
        />
        <path
          d="M 38,18 C 36,6 46,4 48,14"
          stroke="#c9e7d6"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* 5-petal chalk flower */}
        <circle cx="26" cy="20" r="2.6" fill="#ece3a9" />
        <circle cx="26" cy="13.5" r="3.2" stroke="#f2a8bc" strokeWidth="1.4" />
        <circle cx="32.2" cy="18" r="3.2" stroke="#f2a8bc" strokeWidth="1.4" />
        <circle cx="29.8" cy="25" r="3.2" stroke="#f2a8bc" strokeWidth="1.4" />
        <circle cx="22.2" cy="25" r="3.2" stroke="#f2a8bc" strokeWidth="1.4" />
        <circle cx="19.8" cy="18" r="3.2" stroke="#f2a8bc" strokeWidth="1.4" />
        {/* Tiny twinkle stars & chalk dots */}
        <path d="M 74,10 L 76,15 L 81,17 L 76,19 L 74,24 L 72,19 L 67,17 L 72,15 Z" stroke="#ece3a9" strokeWidth="1.3" />
        <circle cx="10" cy="76" r="1.4" fill="#bfe2e8" />
        <circle cx="15" cy="82" r="1" fill="#f2a8bc" />
      </svg>

      {/* Top-Right Corner: Starburst Flourish, Fish Bubbles & Stars */}
      <svg
        viewBox="0 0 115 95"
        className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 w-14 sm:w-20 lg:w-24 opacity-80"
        fill="none"
      >
        <path
          d="M 102,48 C 98,24 84,12 52,10"
          stroke="#bfe2e8"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        {/* Tiny chalk sunburst star */}
        <path
          d="M 88,20 L 90,26 L 96,28 L 90,30 L 88,36 L 86,30 L 80,28 L 86,26 Z"
          stroke="#ece3a9"
          strokeWidth="1.4"
        />
        <path
          d="M 66,22 L 67.2,25.5 L 71,26.5 L 67.2,27.5 L 66,31 L 64.8,27.5 L 61,26.5 L 64.8,25.5 Z"
          stroke="#f2a8bc"
          strokeWidth="1.2"
        />
        {/* Tiny swimming fish at top right */}
        <path
          d="M 82,56 C 72,49 60,51 54,57 C 60,63 72,65 82,56 Z M 82,56 L 91,50 L 89,56 L 91,62 Z"
          stroke="#bfe2e8"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="61" cy="56" r="1.1" fill="#bfe2e8" />
        <circle cx="47" cy="54" r="1.3" stroke="#bfe2e8" strokeWidth="1" />
        <circle cx="42" cy="50" r="1" stroke="#bfe2e8" strokeWidth="1" />
      </svg>

      {/* Top-Left Header Companion Fish next to ഇല KOCHI */}
      <svg
        viewBox="0 0 70 36"
        className="absolute top-3 sm:top-5 left-[18%] sm:left-[22%] w-8 sm:w-14 opacity-70"
        fill="none"
      >
        <path
          d="M 18,18 C 28,9 42,10 50,18 C 42,26 28,27 18,18 Z M 18,18 L 8,11 L 11,18 L 8,25 Z"
          stroke="#ece3a9"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="42" cy="17" r="1.2" fill="#ece3a9" />
        <circle cx="56" cy="14" r="1.2" stroke="#bfe2e8" strokeWidth="1" />
        <circle cx="61" cy="10" r="0.9" stroke="#bfe2e8" strokeWidth="1" />
      </svg>

      {/* Subtle Vertical Center Chalk Divider Line + Tiny Diamond Dots */}
      <svg
        viewBox="0 0 24 420"
        className="hidden sm:block absolute top-[14%] bottom-[8%] left-1/2 -translate-x-1/2 h-[76%] w-4 opacity-40"
        preserveAspectRatio="none"
        fill="none"
      >
        <line
          x1="12"
          y1="8"
          x2="12"
          y2="412"
          stroke="#eef2ee"
          strokeWidth="1.4"
          strokeDasharray="6 8"
          strokeLinecap="round"
        />
        <path d="M 12,110 L 15,115 L 12,120 L 9,115 Z" fill="#ece3a9" />
        <path d="M 12,260 L 15,265 L 12,270 L 9,265 Z" fill="#f2a8bc" />
      </svg>

      {/* Middle-Left Gap Filler (near AS PER SIZE bottom pocket): Cute Chalk Fish + Wave Line */}
      <svg
        viewBox="0 0 76 52"
        className="absolute top-[52%] left-[34%] sm:left-[33%] w-9 sm:w-14 lg:w-16 opacity-75"
        fill="none"
      >
        <path
          d="M 46,20 C 34,11 20,12 12,20 C 20,28 34,29 46,20 Z M 46,20 L 56,13 L 53,20 L 56,27 Z"
          stroke="#f2a8bc"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M 24,16 C 26,19 26,21 24,24" stroke="#f2a8bc" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="19" cy="19" r="1.2" fill="#f2a8bc" />
        <path
          d="M 8,36 C 18,31 28,41 38,36 C 48,31 58,41 68,36"
          stroke="#bfe2e8"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <circle cx="8" cy="14" r="1.2" stroke="#ece3a9" strokeWidth="1" />
      </svg>

      {/* Right Column Upper Gap Filler (next to MAIN Course.): Steaming Bowl / Flower + Sparkles */}
      <svg
        viewBox="0 0 72 64"
        className="absolute top-[19%] right-2 sm:right-5 w-8 sm:w-14 opacity-75"
        fill="none"
      >
        {/* Tiny steaming floweret & curls */}
        <path
          d="M 22,22 C 20,16 25,13 24,8 M 31,20 C 29,14 34,11 33,6"
          stroke="#ece3a9"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M 14,28 Q 28,44 42,28 Z"
          stroke="#c9e7d6"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M 52,18 L 53.5,22.5 L 58,24 L 53.5,25.5 L 52,30 L 50.5,25.5 L 46,24 L 50.5,22.5 Z"
          stroke="#cbc0e6"
          strokeWidth="1.3"
        />
        <circle cx="56" cy="38" r="1.4" fill="#f2a8bc" />
      </svg>

      {/* Right Column Indent Pocket (to the left of BREADS): Delicate Chalk Flower Stem & Star */}
      <svg
        viewBox="0 0 54 68"
        className="hidden sm:block absolute bottom-[22%] left-[52%] w-10 lg:w-12 opacity-75"
        fill="none"
      >
        <path
          d="M 22,58 C 20,44 24,34 26,24"
          stroke="#c9e7d6"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M 22,44 C 12,42 12,35 21,38"
          stroke="#c9e7d6"
          strokeWidth="1.4"
        />
        <circle cx="27" cy="18" r="2.2" fill="#ece3a9" />
        <circle cx="27" cy="12" r="2.7" stroke="#cbc0e6" strokeWidth="1.3" />
        <circle cx="32.5" cy="16" r="2.7" stroke="#cbc0e6" strokeWidth="1.3" />
        <circle cx="30.5" cy="22.5" r="2.7" stroke="#cbc0e6" strokeWidth="1.3" />
        <circle cx="23.5" cy="22.5" r="2.7" stroke="#cbc0e6" strokeWidth="1.3" />
        <circle cx="21.5" cy="16" r="2.7" stroke="#cbc0e6" strokeWidth="1.3" />
        <path d="M 42,42 L 43.2,45.5 L 47,46.5 L 43.2,47.5 L 42,51 L 40.8,47.5 L 37,46.5 L 40.8,45.5 Z" stroke="#ece3a9" strokeWidth="1.1" />
      </svg>

      {/* Bottom-Right Corner: Pastel Flower Blossom, Wave Curl & Tiny Stars */}
      <svg
        viewBox="0 0 115 80"
        className="absolute bottom-1 right-1.5 sm:bottom-2 sm:right-2.5 w-14 sm:w-22 lg:w-24 opacity-80"
        fill="none"
      >
        <path
          d="M 104,22 C 102,48 88,66 44,68"
          stroke="#bfe2e8"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M 38,56 C 48,50 58,64 68,56"
          stroke="#ece3a9"
          strokeWidth="1.4"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        {/* Corner Flower */}
        <circle cx="86" cy="50" r="2.4" fill="#ece3a9" />
        <circle cx="86" cy="43.5" r="3" stroke="#f2a8bc" strokeWidth="1.4" />
        <circle cx="92" cy="48" r="3" stroke="#f2a8bc" strokeWidth="1.4" />
        <circle cx="89.5" cy="55" r="3" stroke="#f2a8bc" strokeWidth="1.4" />
        <circle cx="82.5" cy="55" r="3" stroke="#f2a8bc" strokeWidth="1.4" />
        <circle cx="80" cy="48" r="3" stroke="#f2a8bc" strokeWidth="1.4" />
        {/* Tiny stars */}
        <path d="M 64,42 L 65.5,46 L 69.5,47.5 L 65.5,49 L 64,53 L 62.5,49 L 58.5,47.5 L 62.5,46 Z" stroke="#c9e7d6" strokeWidth="1.2" />
        <circle cx="52" cy="48" r="1.2" fill="#f2a8bc" />
        <circle cx="96" cy="28" r="1.2" fill="#ece3a9" />
      </svg>
    </div>
  );
}

export default function ChalkMenuBoardSection() {
  return (
    <section
      id="our-menu"
      aria-label="Our Menu Chalkboard"
      className="relative w-full lg:min-h-[100dvh] flex items-center overflow-hidden bg-[#0b0b0c] py-14 sm:py-16 lg:py-8 px-4 sm:px-8 lg:px-14 xl:px-24"
    >
      {/* Burned Old-Model Traditional Brick Wall Background */}
      <img
        src="/images/burned-brick-wall.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center brightness-[0.6] contrast-[1.08] select-none"
      />

      {/* Seamless Top/Bottom Dark Blend & Warm Gallery Wall Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,#0b0b0c_0%,rgba(11,11,12,0.32)_16%,rgba(11,11,12,0.32)_84%,#0b0b0c_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_66%_62%_at_65%_50%,rgba(255,195,120,0.09)_0%,rgba(0,0,0,0.72)_88%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
        {/* LEFT COLUMN: Bigger "OUR MENU" Title + Eye-Catchy Kochi Punch Sentence */}
        <div className="w-full lg:w-[44%] text-center lg:text-left">
          <motion.p
            {...fadeSlideLeft(0.02)}
            className="font-display text-xs sm:text-sm uppercase tracking-[0.28em] text-[#f5a623]"
          >
            TODAY ON THE SLATE • THE REAL TASTE OF KOCHI
          </motion.p>

          <motion.h2
            {...fadeSlideLeft(0.08)}
            className="mt-2 font-display flex items-baseline justify-center lg:justify-start gap-3 sm:gap-4 text-6xl sm:text-7xl lg:text-8xl xl:text-[110px] font-extrabold uppercase tracking-tight leading-none"
          >
            <span className="outline-text-white [-webkit-text-stroke-width:1.8px] md:[-webkit-text-stroke-width:2.8px] drop-shadow-[0_6px_18px_rgba(0,0,0,0.75)]">
              OUR
            </span>
            <span className="text-white drop-shadow-[0_6px_22px_rgba(0,0,0,0.85)]">
              MENU
            </span>
          </motion.h2>

          {/* Headline */}
          <motion.p
            {...fadeSlideLeft(0.14)}
            className="mt-4 sm:mt-5 font-['Playfair_Display',Georgia,serif] italic text-base sm:text-lg lg:text-xl xl:text-[22px] font-medium leading-snug tracking-wide text-white/95 drop-shadow-[0_4px_14px_rgba(0,0,0,0.8)]"
          >
            Where Every Flavour Leaves A Memory.
          </motion.p>

          <motion.div
            {...fadeSlideLeft(0.18)}
            className="mt-4 mx-auto lg:mx-0 h-[2px] w-16 bg-[#f5a623]/80"
          />

          <motion.p
            {...fadeSlideLeft(0.22)}
            className="mt-4 max-w-md mx-auto lg:mx-0 text-xs sm:text-sm lg:text-base leading-relaxed text-neutral-200 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
          >
            At Ila Kochi, every dish is a tribute to Kerala’s culinary roots—slow-roasted
            masalas, fresh daily catch, and comforting classics that taste just like home.
          </motion.p>
        </div>

        {/* RIGHT COLUMN: Hanging Chalk Menu Board Sized Cleanly Inside Viewport (Reduced Width on Mobile) */}
        <div className="w-full lg:w-[56%] flex flex-col items-center lg:items-end justify-center">
          <div className="w-[82%] max-w-[330px] sm:w-[74%] sm:max-w-[440px] lg:w-full lg:max-w-[540px] xl:max-w-[590px] flex flex-col items-center">
            {/* Wall Hook Nail + V-Shaped Hanging Wire */}
            <motion.div
              {...fadeSlideDown(0.05, 14)}
              className="relative z-20 -mb-1.5 flex flex-col items-center"
            >
              <div className="h-3 w-3 rounded-full border border-[#d6b36a]/80 bg-gradient-to-br from-[#f5d07a] to-[#7c5c22] shadow-[0_3px_8px_rgba(0,0,0,0.9)]" />
              <svg
                viewBox="0 0 260 44"
                className="h-6 w-36 sm:h-8 sm:w-48 lg:h-8 lg:w-52 overflow-visible"
                aria-hidden="true"
              >
                <line
                  x1="130"
                  y1="2"
                  x2="22"
                  y2="44"
                  stroke="rgba(214,206,192,0.65)"
                  strokeWidth="2"
                />
                <line
                  x1="130"
                  y1="2"
                  x2="238"
                  y2="44"
                  stroke="rgba(214,206,192,0.65)"
                  strokeWidth="2"
                />
              </svg>
            </motion.div>

            {/* HANGING CREAM WOODEN CHALKBOARD FRAME */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96, rotate: -0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              viewport={VIEWPORT_IN_OUT}
              transition={{ duration: 0.65, ease: EASE_SMOOTH }}
              className="w-full rounded-[4px] bg-gradient-to-br from-[#f2efe8] via-[#e4e0d5] to-[#cbc6ba] p-1.5 sm:p-2.5 lg:p-3 shadow-[0_32px_80px_rgba(0,0,0,0.94),0_14px_30px_rgba(0,0,0,0.88)] ring-1 ring-black/60"
            >
              {/* Inner Frame Bevel Trim */}
              <div className="rounded-[2px] border border-[#c2bdb0] sm:border-2 bg-[#dfdbd0] p-0.5 sm:p-1 shadow-[inset_0_2px_4px_rgba(0,0,0,0.22)]">
                {/* GREEN CHALK SLATE BOARD SURFACE */}
                <div className="relative overflow-hidden chalk-slate-green px-2.5 py-3.5 sm:px-5 sm:py-5 lg:px-7 lg:py-5 text-left">
                  {/* Chalk Dust Texture Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 chalkboard-grain opacity-75 mix-blend-screen"
                  />

                  {/* Multi-Color Corner Chalk Drawings & Gap Filler Doodles */}
                  <ChalkDoodlesLayer />

                  {/* BOARD HEADER: ഇല KOCHI */}
                  <motion.div
                    {...fadeScaleIn(0.08, 0.92)}
                    className="relative z-10 flex items-center justify-center mb-2.5 sm:mb-4"
                  >
                    <div className="flex items-center justify-center gap-2 sm:gap-4">
                      <span
                        className="font-[family-name:var(--font-malayalam-old)] text-xl sm:text-3xl lg:text-[38px] font-bold tracking-normal text-[#cce7ec] select-none"
                        style={{
                          textShadow: "0 0 2px rgba(204,231,236,0.35), 1px 1px 1px rgba(0,0,0,0.35)",
                        }}
                      >
                        ഇല
                      </span>
                      <span className="chalk-hand text-lg sm:text-2xl lg:text-[32px] font-bold tracking-[0.12em] text-[#f2f2ed] uppercase">
                        KOCHI
                      </span>
                    </div>
                  </motion.div>

                  {/* ALWAYS TWO-COLUMN CHALKBOARD BODY (Mobile + Desktop) */}
                  <div className="relative z-10 grid grid-cols-2 gap-x-2 sm:gap-x-5 lg:gap-x-7">
                    {/* LEFT COLUMN */}
                    <div className="flex flex-col min-w-0">
                      {/* TAWA Specials */}
                      <motion.div {...fadeSlideUp(0.08, 16)}>
                        <div className="inline-flex items-baseline gap-1 sm:gap-1.5 border-b border-[#e8ecd8]/60 pb-0.5 mb-1">
                          <span className="chalk-hand text-[11px] sm:text-base lg:text-lg tracking-wider text-[#f3f3ed] uppercase">
                            TAWA
                          </span>
                          <span className="chalk-hand-script text-[14px] sm:text-xl lg:text-2xl text-[#f2ecc6] leading-none">
                            Specials
                          </span>
                        </div>
                        <ul className="space-y-0.5">
                          {TAWA_SPECIALS_ITEMS.map((item) => (
                            <li
                              key={item.name}
                              className="chalk-hand text-[9.5px] sm:text-sm lg:text-[15.5px] leading-[1.2] tracking-normal sm:tracking-wide whitespace-nowrap"
                              style={{ color: item.color }}
                            >
                              {item.name}
                            </li>
                          ))}
                        </ul>
                      </motion.div>

                      {/* TAWA FRY + Hand-Drawn Chalk Brace & AS PER SIZE */}
                      <motion.div {...fadeSlideUp(0.14, 16)} className="mt-2 sm:mt-3">
                        <div className="inline-block border-b sm:border-b-2 border-double border-[#f2a8bc]/75 pb-0.5 mb-1">
                          <span className="chalk-hand text-[11px] sm:text-base lg:text-lg tracking-[0.08em] text-[#f2a8bc] uppercase">
                            TAWA FRY
                          </span>
                        </div>

                        <div className="flex items-stretch gap-1 sm:gap-1.5">
                          <ul className="space-y-[1px] sm:space-y-0.5 pl-0.5">
                            {TAWA_FRY_ITEMS.map((fish) => (
                              <li
                                key={fish.name}
                                className="chalk-hand text-[9.5px] sm:text-sm lg:text-[15px] leading-[1.16] tracking-normal sm:tracking-wider whitespace-nowrap"
                                style={{ color: fish.color }}
                              >
                                {fish.name}
                              </li>
                            ))}
                          </ul>

                          {/* Curved Chalk Bracket + AS PER SIZE Note */}
                          <div className="flex items-center gap-0.5 sm:gap-1 pl-0.5">
                            <svg
                              viewBox="0 0 30 220"
                              className="h-[118px] sm:h-[175px] lg:h-[195px] w-3 sm:w-5 lg:w-6 overflow-visible"
                              aria-hidden="true"
                            >
                              <path
                                d="M 4,4 C 24,6 24,84 26,110 C 24,136 24,214 4,216"
                                fill="none"
                                stroke="rgba(240, 242, 238, 0.78)"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                              />
                            </svg>
                            <div className="chalk-hand flex flex-col leading-tight text-[8px] sm:text-xs lg:text-[13px] tracking-wide text-[#eef2ee] uppercase">
                              <span>AS</span>
                              <span>PER</span>
                              <span>SIZE</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>

                      {/* LOWER LEFT SPECIALTIES */}
                      <motion.ul {...fadeSlideUp(0.2, 16)} className="mt-2 sm:mt-3 space-y-[1px] sm:space-y-0.5 pl-0.5">
                        {LEFT_CURRY_ITEMS.map((item) => (
                          <li
                            key={item.name}
                            className="chalk-hand text-[9.5px] sm:text-sm lg:text-[15px] leading-[1.2] tracking-normal sm:tracking-wider whitespace-nowrap"
                            style={{ color: item.color }}
                          >
                            {item.name}
                          </li>
                        ))}
                      </motion.ul>
                    </div>

                    {/* RIGHT COLUMN */}
                    <div className="flex flex-col min-w-0">
                      {/* MAIN Course. */}
                      <motion.div {...fadeSlideUp(0.1, 16)}>
                        <div className="inline-flex items-baseline gap-1 sm:gap-1.5 border-b border-[#cce5ea]/65 pb-0.5 mb-1">
                          <span className="chalk-hand text-[11px] sm:text-base lg:text-lg tracking-wider text-[#f3f3ed] uppercase">
                            MAIN
                          </span>
                          <span className="chalk-hand-script text-[14px] sm:text-xl lg:text-2xl text-[#cce5ea] leading-none">
                            Course.
                          </span>
                        </div>
                        <ul className="space-y-0.5 pl-0.5">
                          {MAIN_COURSE_ITEMS.map((item) => (
                            <li
                              key={item.name}
                              className="chalk-hand text-[9.5px] sm:text-sm lg:text-[15px] leading-[1.2] tracking-normal sm:tracking-wider whitespace-nowrap"
                              style={{ color: item.color }}
                            >
                              {item.name}
                            </li>
                          ))}
                        </ul>
                      </motion.div>

                      {/* NIGHT SPECIAL - LIVE */}
                      <motion.div {...fadeSlideUp(0.16, 16)} className="mt-2 sm:mt-3">
                        <div className="inline-flex items-baseline gap-1 pb-0.5 mb-1 whitespace-nowrap">
                          <span className="chalk-hand border-b border-[#c8e4ea]/70 text-[10px] sm:text-[15px] lg:text-[17px] tracking-normal sm:tracking-wider text-[#c8e4ea] uppercase">
                            NIGHT SPECIAL -
                          </span>
                          <span className="chalk-hand text-[10px] sm:text-[15px] lg:text-[17px] tracking-normal sm:tracking-wider text-[#f4a7bc] uppercase">
                            LIVE
                          </span>
                        </div>
                        <ul className="space-y-[1px] sm:space-y-0.5 pl-0.5">
                          {NIGHT_SPECIAL_ITEMS.map((item) => (
                            <li
                              key={item.name}
                              className="chalk-hand text-[9px] sm:text-sm lg:text-[16px] leading-[1.18] tracking-normal sm:tracking-wider whitespace-nowrap"
                              style={{ color: item.color }}
                            >
                              {item.name}
                            </li>
                          ))}
                        </ul>
                      </motion.div>

                      {/* BREADS */}
                      <motion.div {...fadeSlideUp(0.22, 16)} className="mt-2.5 sm:mt-4 pl-2 sm:pl-6 lg:pl-8">
                        <div className="inline-block border-b border-[#d4d0e6]/70 pb-0.5 mb-1">
                          <span className="chalk-hand text-[11px] sm:text-base lg:text-lg tracking-[0.1em] text-[#d4d0e6] uppercase">
                            BREADS
                          </span>
                        </div>
                        <ul className="space-y-0.5 pl-0.5">
                          {BREADS_ITEMS.map((bread) => (
                            <li
                              key={bread}
                              className="chalk-hand flex items-center gap-1 text-[9.5px] sm:text-sm lg:text-[16px] leading-[1.2] tracking-normal sm:tracking-wider text-[#bdded9]"
                            >
                              <span className="text-[8px] sm:text-xs leading-none">*</span>
                              <span>{bread}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>

                      {/* Bottom Right: പായസം */}
                      <motion.div {...fadeSlideUp(0.26, 14)} className="mt-2.5 sm:mt-auto pt-1.5 sm:pt-2 pl-1 sm:pl-3">
                        <div className="inline-flex items-baseline gap-1 border-b border-[#bde1e8]/65 pb-0.5">
                          <span className="chalk-hand text-xs sm:text-base text-[#bde1e8]">“</span>
                          <span
                            className="font-[family-name:var(--font-malayalam-old)] text-sm sm:text-xl lg:text-2xl tracking-wide text-[#bde1e8]"
                            style={{
                              textShadow:
                                "0 0 1px rgba(189,225,232,0.35), 0.5px 0.8px 1px rgba(0,0,0,0.4)",
                            }}
                          >
                            പായസം
                          </span>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
