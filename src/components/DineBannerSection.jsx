import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function DineBannerSection() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // "Where Kochi" scrolls left -> right; "Loves to Dine" scrolls right -> left
  const lineOneX = useTransform(scrollYProgress, [0, 0.48, 1], ["-26%", "0%", "26%"]);
  const lineTwoX = useTransform(scrollYProgress, [0, 0.48, 1], ["26%", "0%", "-26%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [0.1, 1, 1, 0.1]);

  // Left-ila & Right-ila respond continuously to scroll, entering from their sides and disappearing as the section ends
  const leftLeafX = useTransform(scrollYProgress, [0, 0.38, 0.62, 1], ["-85%", "0%", "0%", "-105%"]);
  const rightLeafX = useTransform(scrollYProgress, [0, 0.38, 0.62, 1], ["85%", "0%", "0%", "105%"]);
  const leafOpacity = useTransform(scrollYProgress, [0, 0.2, 0.78, 1], [0, 1, 1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.08]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.25, 1, 1, 0.25]);

  return (
    <section
      ref={sectionRef}
      id="dine-banner"
      aria-label="Where Kochi Loves to Dine"
      className="relative flex aspect-[3/4] sm:aspect-auto sm:h-[460px] md:h-[540px] lg:h-[600px] w-full items-stretch justify-between overflow-hidden bg-black p-0 m-0"
    >
      {/* Courtyard Photo Background with continuous scroll-in & scroll-out depth */}
      <motion.img
        style={{ scale: bgScale, opacity: bgOpacity }}
        src="/images/ila-courtyard-bg.jpg"
        alt="ILA Kochi Kitchen courtyard entrance"
        loading="lazy"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover object-[center_45%] select-none"
      />

      {/* Lightened Black Overlay above background image so the courtyard shows through while text stays crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-black/40"
      />

      {/* Left Banana Leaf Image: fills 100% height edge-to-edge, scroll-driven enter & exit */}
      <motion.div
        style={{ x: leftLeafX, opacity: leafOpacity }}
        className="relative z-[5] w-[21%] sm:w-[25%] lg:w-[27%] max-w-[390px] h-full shrink-0 flex justify-start"
      >
        <img
          src="/images/Left-ila.png"
          alt="Fresh Kerala banana leaf"
          loading="lazy"
          className="block h-full w-full object-cover object-right select-none"
        />
      </motion.div>

      {/* Center Caption (z-20 on top of background, light black overlay, and leaf wings): Two Opposing Scroll-Linked Lines on both Mobile & Desktop */}
      <div className="relative z-20 flex flex-1 items-center justify-center px-2 sm:px-6 lg:px-10 text-center overflow-visible sm:overflow-hidden">
        <motion.h2
          style={{ opacity: textOpacity }}
          className="flex flex-col items-center font-display text-[10.5vw] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold uppercase tracking-wide leading-[1.12] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] w-full"
        >
          <motion.span style={{ x: lineOneX }} className="block whitespace-nowrap">
            Where Kochi
          </motion.span>
          <motion.span style={{ x: lineTwoX }} className="block whitespace-nowrap mt-1.5 sm:mt-2">
            Loves to{" "}
            <span className="font-[family-name:var(--font-serif-italic)] italic font-semibold normal-case text-[#f5a623] text-[1.16em] tracking-normal">
              Dine
            </span>
          </motion.span>
        </motion.h2>
      </div>

      {/* Right Banana Leaf Image: fills 100% height edge-to-edge, scroll-driven enter & exit */}
      <motion.div
        style={{ x: rightLeafX, opacity: leafOpacity }}
        className="relative z-[5] w-[21%] sm:w-[25%] lg:w-[27%] max-w-[390px] h-full shrink-0 flex justify-end"
      >
        <img
          src="/images/Right-ila.png"
          alt="Fresh Kerala banana leaf"
          loading="lazy"
          className="block h-full w-full object-cover object-left select-none"
        />
      </motion.div>
    </section>
  );
}
