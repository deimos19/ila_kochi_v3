import { useState } from "react";
import { X, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SearchOverlay({
  isOpen,
  onClose,
  dishes,
  lang,
  copy,
  onSelectDish,
}) {
  const [query, setQuery] = useState("");

  const results = dishes.filter((d) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      d.nameEn.toLowerCase().includes(q) ||
      d.nameMl.toLowerCase().includes(q) ||
      d.descEn.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q)
    );
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/85 backdrop-blur-md pt-20 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#121214] p-5 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
              <Search className="h-4 w-4 text-[#f5a623]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="w-full bg-transparent text-sm text-white placeholder-neutral-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-full p-1 text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 max-h-80 overflow-y-auto divide-y divide-white/5">
              {results.map((dish) => (
                <button
                  key={dish.id}
                  type="button"
                  onClick={() => {
                    onSelectDish(dish);
                    onClose();
                  }}
                  className="flex w-full items-center gap-3.5 py-3 text-left transition-colors hover:bg-white/[0.04] rounded-lg px-2 cursor-pointer"
                >
                  <img
                    src={dish.imageCard}
                    alt={dish.nameEn}
                    className="h-12 w-16 rounded-md object-cover bg-black shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-base font-bold uppercase text-white truncate">
                      {lang === "en" ? dish.nameEn : dish.nameMl}
                    </p>
                    <p className="text-xs text-neutral-400 truncate">
                      {lang === "en" ? dish.nameMl : dish.nameEn}
                    </p>
                  </div>
                  <span className="font-display text-lg font-bold text-[#f5a623]">
                    {dish.priceDisplay}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
