import { useState } from "react";
import { ConciergeBell, X, Search, User, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar({
  copy,
  activeCategory,
  onSelectNav,
  onOpenSearch,
  onOpenReserve,
  onOpenTray,
  trayCount,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { key: "all", label: copy.navMenu, sectionId: "our-menu" },
    { key: "about", label: "About Us", sectionId: "about" },
    { key: "tawa", label: "Tawa Specials", sectionId: "menu-highlight" },
    { key: "coimbatore", label: "Coimbatore", sectionId: "coimbatore-arrival" },
  ];

  const handleLinkClick = (key, sectionId) => {
    setIsOpen(false);
    if (key === "heritage" || key === "about") {
      onSelectNav("all", sectionId);
    } else {
      onSelectNav(key, sectionId);
    }
  };

  return (
    <>
      {/* Minimal Fixed Top-Right Dish Button: Scrolls directly to Our Menu section */}
      <div className="fixed top-5 right-5 sm:top-6 sm:right-10 md:right-14 z-40 flex items-center gap-3">
        <button
          type="button"
          onClick={() => onSelectNav("all", "our-menu")}
          aria-label="Scroll to Our Menu"
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-[#0b0b0c]/45 text-white backdrop-blur-sm transition-all duration-200 hover:border-[#f5a623] hover:text-[#f5a623] active:scale-95 cursor-pointer"
        >
          <ConciergeBell className="h-[18px] w-[18px] stroke-[1.75]" />
          {trayCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#f5a623] px-1 text-[10px] font-bold leading-none text-black">
              {trayCount}
            </span>
          )}
        </button>
      </div>

      {/* Slide-Out Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              aria-label="Site navigation"
              className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-xs sm:max-w-sm flex-col justify-between border-l border-white/10 bg-[#0d0d0f] p-6 sm:p-8 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <span className="font-display text-lg font-bold tracking-[0.08em] uppercase text-[#f5a623]">
                    {copy.navPromo}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close navigation menu"
                    className="rounded-full p-1.5 text-neutral-400 hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-7 flex flex-col gap-2">
                  {navLinks.map((item) => {
                    const isActive = activeCategory === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => handleLinkClick(item.key, item.sectionId)}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-left font-display text-xl uppercase tracking-wider transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#f5a623]/15 text-[#f5a623]"
                            : "text-neutral-200 hover:bg-white/[0.04] hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#f5a623]" />}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Quick Actions inside Drawer */}
              <div className="border-t border-white/10 pt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenSearch();
                  }}
                  className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-neutral-200 hover:border-[#f5a623]/60 hover:text-[#f5a623] transition-colors cursor-pointer"
                >
                  <Search className="h-4 w-4" />
                  <span>{copy.searchPlaceholder.replace("...", "")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenReserve();
                  }}
                  className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-neutral-200 hover:border-[#f5a623]/60 hover:text-[#f5a623] transition-colors cursor-pointer"
                >
                  <User className="h-4 w-4" />
                  <span>{copy.reserveHeading}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenTray();
                  }}
                  className="flex w-full items-center justify-between rounded-xl bg-[#f5a623] px-4 py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-[#ffb300] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <ShoppingBag className="h-4 w-4" />
                    <span>{copy.trayTitle}</span>
                  </span>
                  <span className="rounded-full bg-black/15 px-2 py-0.5 text-[11px] font-bold">
                    {trayCount}
                  </span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
