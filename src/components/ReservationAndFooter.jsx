import { useState } from "react";
import { MapPin, Clock, Phone, ExternalLink, MessageCircle, Instagram, Facebook } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantData";

export default function ReservationAndFooter({ lang, copy }) {
  const [form, setForm] = useState({
    name: "",
    guests: "2",
    date: "",
    time: "1:00 PM (Sadhya)",
    style: "Banana Leaf Sadhya",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      `Namaskaram ILA Kochi!`,
      `Table Enquiry:`,
      `• Name: ${form.name || "Guest"}`,
      `• Guests: ${form.guests}`,
      `• Date: ${form.date || "Flexible"}`,
      `• Time: ${form.time}`,
      `• Preference: ${form.style}`,
    ].join("\n");

    const url = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <footer
      id="reserve"
      className="border-t border-white/10 bg-[#080809] pt-20 pb-10 px-5 sm:px-10 md:px-14"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left: Table Enquiry Form (WhatsApp Integration) */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#111113] p-6 sm:p-8">
          <p className="font-display text-xs uppercase tracking-[0.22em] text-[#f5a623]">
            {lang === "en" ? "HOSPITALITY • ERNAKULAM" : "ആതിഥ്യം • എറണാകുളം"}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
            {copy.reserveHeading}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-neutral-400">
            {copy.reserveSubheading}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
                {copy.reserveName}
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={lang === "en" ? "e.g. Arun Nair" : "ഉദാ: അരുൺ നായർ"}
                className="w-full rounded-lg border border-white/15 bg-[#0b0b0c] px-3.5 py-2.5 text-sm text-white placeholder-neutral-600 focus:border-[#f5a623] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
                {copy.reserveGuests}
              </label>
              <select
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-[#0b0b0c] px-3.5 py-2.5 text-sm text-white focus:border-[#f5a623] focus:outline-none"
              >
                {["1", "2", "4", "6", "8", "10+"].map((g) => (
                  <option key={g} value={g}>
                    {g} {lang === "en" ? "Guests" : "അതിഥികൾ"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
                {copy.reserveDate}
              </label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-[#0b0b0c] px-3.5 py-2.5 text-sm text-white focus:border-[#f5a623] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
                {copy.reserveTime}
              </label>
              <select
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-[#0b0b0c] px-3.5 py-2.5 text-sm text-white focus:border-[#f5a623] focus:outline-none"
              >
                <option value="12:30 PM (Sadhya)">12:30 PM (Sadhya)</option>
                <option value="1:30 PM (Sadhya)">1:30 PM (Sadhya)</option>
                <option value="7:30 PM (Coastal Dinner)">7:30 PM (Coastal Dinner)</option>
                <option value="9:00 PM (Coastal Dinner)">9:00 PM (Coastal Dinner)</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
                {copy.reserveStyle}
              </label>
              <select
                value={form.style}
                onChange={(e) => setForm({ ...form, style: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-[#0b0b0c] px-3.5 py-2.5 text-sm text-white focus:border-[#f5a623] focus:outline-none"
              >
                <option value="Banana Leaf Sadhya">
                  {lang === "en" ? "Traditional Banana Leaf Sadhya" : "പരമ്പരാഗത വാഴയില സദ്യ"}
                </option>
                <option value="Kochi Seafood Dinner">
                  {lang === "en" ? "Kochi Seafood & Prawn Roast Dinner" : "കൊച്ചി സീഫുഡ് ഡിന്നർ"}
                </option>
                <option value="Family Table">
                  {lang === "en" ? "Family Dining Table" : "കുടുംബത്തോടൊപ്പം"}
                </option>
              </select>
            </div>

            <div className="sm:col-span-2 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f5a623] px-7 py-3 text-xs font-bold uppercase tracking-wider text-black transition-all hover:bg-[#ffb300] active:scale-95 cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                {copy.reserveSubmit}
              </button>
              <span className="text-[11px] text-neutral-500">
                {copy.reservePlaceholderNote}
              </span>
            </div>
          </form>
        </div>

        {/* Right: Location & Directions Card */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111113] p-6 sm:p-8">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.22em] text-[#f5a623]">
              {lang === "en" ? "ഇല കൊച്ചി • ILA KOCHI" : "ILA KOCHI • ഇല കൊച്ചി"}
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase text-white">
              {copy.findUs}
            </h3>

            <div className="mt-6 space-y-4 text-sm text-neutral-300">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f5a623]" />
                <span>
                  {lang === "en"
                    ? RESTAURANT_INFO.addressPlaceholderEn
                    : RESTAURANT_INFO.addressPlaceholderMl}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#f5a623]" />
                <span>
                  {lang === "en" ? RESTAURANT_INFO.hoursEn : RESTAURANT_INFO.hoursMl}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#f5a623]" />
                <span>
                  {RESTAURANT_INFO.phonePlaceholder}{" "}
                  <span className="text-xs text-neutral-500">(Placeholder)</span>
                </span>
              </div>
            </div>

            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#f5a623]/60 bg-[#f5a623]/10 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#f5a623] transition-colors hover:bg-[#f5a623] hover:text-black"
            >
              <span>{copy.directionsBtn}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
            <span className="text-xs text-neutral-500">
              © {new Date().getFullYear()} ILA Kochi (ഇല കൊച്ചി)
            </span>
            <div className="flex items-center gap-4 text-neutral-400">
              <a
                href={RESTAURANT_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="hover:text-[#f5a623] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={RESTAURANT_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="hover:text-[#f5a623] transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={RESTAURANT_INFO.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="hover:text-[#f5a623] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
