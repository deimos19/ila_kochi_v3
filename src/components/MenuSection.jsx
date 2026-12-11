import { motion } from "framer-motion";
import { Plus, Flame, Sparkles } from "lucide-react";

export default function MenuSection({
  dishes,
  activeCategory,
  onSelectCategory,
  lang,
  copy,
  onAddToTray,
  onFocusDish,
}) {
  const categories = [
    { key: "all", label: copy.filterAll },
    { key: "seafood", label: copy.filterSeafood },
    { key: "sadhya", label: copy.filterSadhya },
    { key: "snacks", label: copy.filterSnacks },
    { key: "drinks", label: copy.filterDrinks },
  ];

  const filtered =
    activeCategory === "all"
      ? dishes
      : dishes.filter((d) => d.category === activeCategory);

  return (
    <section
      id="menu"
      className="relative bg-[#0b0b0c] py-20 sm:py-24 px-5 sm:px-10 md:px-14"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <p className="font-display text-xs sm:text-sm tracking-[0.22em] uppercase text-[#f5a623]">
              {lang === "en" ? "ERNAKULAM • KERALA KITCHEN" : "എറണാകുളം • കേരളീയ അടുക്കള"}
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white">
              {copy.menuHeading}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-neutral-400 leading-relaxed">
              {copy.menuSubheading}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => onSelectCategory(cat.key)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? "bg-[#f5a623] text-black shadow-md shadow-[#f5a623]/20"
                      : "border border-white/15 bg-white/[0.03] text-neutral-300 hover:border-[#f5a623]/60 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Dish Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dish, idx) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121214] transition-colors hover:border-[#f5a623]/45"
            >
              {/* Image with subtle hover zoom */}
              <div
                onClick={() => onFocusDish(dish)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") onFocusDish(dish);
                }}
                aria-label={`View ${dish.nameEn} in hero showcase`}
                className="relative aspect-[16/11] w-full overflow-hidden bg-black cursor-pointer"
              >
                <img
                  src={dish.imageCard}
                  alt={`${dish.nameEn} — ${dish.nameMl}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-black/30" />

                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#f5a623] backdrop-blur-sm border border-white/10">
                  <Sparkles className="h-3 w-3" />
                  {lang === "en" ? dish.tagEn : dish.tagMl}
                </span>

                <span className="absolute bottom-3 right-3 font-display text-2xl font-bold text-[#f5a623]">
                  {dish.priceDisplay}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                        {lang === "en" ? dish.nameEn : dish.nameMl}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#f5a623]/90">
                        {lang === "en" ? dish.nameMl : dish.nameEn}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-neutral-400">
                    {lang === "en" ? dish.descEn : dish.descMl}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-neutral-400">
                    <Flame className="h-3.5 w-3.5 text-[#f5a623]" />
                    {dish.spice}
                  </span>

                  <button
                    type="button"
                    onClick={() => onAddToTray(dish)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#f5a623] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-black transition-all hover:bg-[#ffb300] active:scale-95 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                    {copy.addToTray}
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
