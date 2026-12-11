import { motion } from "framer-motion";
import { Anchor } from "lucide-react";

export default function HeritageSection({ lang, copy }) {
  return (
    <section
      id="heritage"
      className="relative overflow-hidden border-t border-white/10 bg-[#0b0b0c] py-20 sm:py-24 px-5 sm:px-10 md:px-14"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left: Editorial Heritage Image */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative lg:col-span-6"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
            <img
              src="/images/kochi-heritage.jpg"
              alt="Fort Kochi Chinese fishing nets (Cheena Vala) at golden dusk"
              loading="lazy"
              className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-neutral-400">
            <span>{lang === "en" ? "ERNAKULAM • FORT KOCHI" : "എറണാകുളം • ഫോർട്ട് കൊച്ചി"}</span>
            <span className="text-[#f5a623]">ചീനവല • CHEENA VALA</span>
          </div>
        </motion.div>

        {/* Right: Cultural Story & Pillars */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#f5a623]">
            <Anchor className="h-3.5 w-3.5" />
            <span>{copy.heritageTag}</span>
          </div>

          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white leading-[1.02]">
            {copy.heritageTitle}
          </h2>
          <div className="my-4 h-[2px] w-12 bg-[#f5a623]" />
          <p className="text-sm sm:text-base leading-relaxed text-neutral-300">
            {copy.heritageBody}
          </p>

          <div className="mt-8 space-y-5">
            {copy.heritagePoints.map((pt, i) => (
              <div
                key={pt.title}
                className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#121214] p-4"
              >
                <span className="font-display text-lg font-bold text-[#f5a623]">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
                    {pt.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                    {pt.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
