import { X, Plus, Minus, Trash2, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { RESTAURANT_INFO } from "../data/restaurantData";

export default function OrderDrawer({
  isOpen,
  onClose,
  tray,
  onUpdateQty,
  onRemove,
  lang,
  copy,
}) {
  const subtotal = tray.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleWhatsAppOrder = () => {
    const lines = tray.map(
      (item) =>
        `• ${item.qty}x ${item.nameEn} (${item.nameMl}) - ₹${item.price * item.qty}`
    );
    const msg = [
      "Namaskaram ILA Kochi! I would like to enquire about an order:",
      ...lines,
      `Estimated Total (Sample Menu): ₹${subtotal}`,
    ].join("\n");

    window.open(
      `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            aria-label="Order tray drawer"
            className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-md flex-col border-l border-white/10 bg-[#101012] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-[#f5a623]">
                {copy.trayTitle}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close tray"
                className="rounded-full p-1.5 text-neutral-400 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-5 space-y-4">
              {tray.length === 0 ? (
                <p className="text-sm text-neutral-400 py-10 text-center">
                  {copy.trayEmpty}
                </p>
              ) : (
                tray.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#161618] p-3"
                  >
                    <img
                      src={item.imageCard}
                      alt={item.nameEn}
                      className="h-16 w-20 rounded-lg object-cover bg-black shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="truncate font-display text-base font-bold uppercase text-white">
                        {lang === "en" ? item.nameEn : item.nameMl}
                      </h3>
                      <p className="text-xs text-[#f5a623]">₹{item.price}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-neutral-300 hover:border-[#f5a623] hover:text-white cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs font-semibold w-5 text-center">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-neutral-300 hover:border-[#f5a623] hover:text-white cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Remove ${item.nameEn}`}
                      className="p-1.5 text-neutral-500 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {tray.length > 0 && (
              <div className="border-t border-white/10 pt-4 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-400">{copy.traySubtotal}</span>
                  <span className="font-display text-2xl font-bold text-[#f5a623]">
                    ₹ {subtotal}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleWhatsAppOrder}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#f5a623] py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-[#ffb300] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  {copy.trayWhatsApp}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
