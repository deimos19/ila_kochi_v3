import { motion } from "framer-motion";
import { Phone, Mail, Navigation, MapPin } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantData";
import { fadeSlideLeft, fadeSlideRight, fadeSlideUp } from "../utils/motionPresets";

const GOOGLE_MAPS_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.7488092617614!2d76.3142699!3d10.0375751!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d90ecea7d77%3A0x792586086d39bcff!2sIla%20kochi%20restaurant!5e0!3m2!1sen!2sin!4v1796972736643!5m2!1sen!2sin";

export default function FooterSection() {
  const directionsUrl = RESTAURANT_INFO.mapsUrl;

  return (
    <footer
      id="footer"
      aria-label="ILA Kochi Footer"
      className="relative w-full overflow-hidden border-t border-white/15 chalkboard-surface text-white"
    >
      {/* Chalkboard Dust & Grain Texture Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 chalkboard-grain opacity-90"
      />

      {/* Subtle White Top Rim Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-14 xl:px-20 pt-10 sm:pt-12 pb-8">
        {/* TOP HORIZONTAL BAND: Center-Aligned White Swiggy & Zomato Logos */}
        <motion.div
          {...fadeSlideUp(0.04)}
          className="flex flex-col items-center justify-center border-b border-white/15 pb-8 sm:pb-10"
        >
          <span className="font-display text-[11px] uppercase tracking-[0.28em] text-zinc-400">
            Order Online Across Kochi
          </span>

          <div className="mt-5 flex flex-row flex-wrap items-center justify-center gap-8 sm:gap-14">
            <a
              href="https://www.swiggy.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Order ILA Kochi on Swiggy"
              className="inline-flex items-center justify-center opacity-90 transition-all duration-300 hover:opacity-100 hover:scale-105"
            >
              <img
                src="/images/swiggy-logo-white.png"
                alt="Swiggy"
                loading="lazy"
                className="h-10 sm:h-12 w-auto object-contain select-none"
              />
            </a>

            <span className="h-7 w-px bg-white/20" aria-hidden="true" />

            <a
              href="https://www.zomato.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Order ILA Kochi on Zomato"
              className="inline-flex items-center justify-center opacity-90 transition-all duration-300 hover:opacity-100 hover:scale-105"
            >
              <img
                src="/images/zomato-logo-white.png"
                alt="Zomato"
                loading="lazy"
                className="h-7 sm:h-9 w-auto object-contain select-none"
              />
            </a>
          </div>
        </motion.div>

        {/* MAIN FOOTER BODY: Borderless Center-Aligned Contact Left + Monochrome Dark Map Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-10 py-10 border-b border-white/15">
          {/* LEFT COLUMN: Clean Center-Aligned Contact Details (No Visible Box Container) */}
          <motion.div
            {...fadeSlideLeft(0.08)}
            className="lg:col-span-5 flex flex-col items-center justify-center text-center py-2"
          >
            <span className="font-display text-[11px] uppercase tracking-[0.26em] text-zinc-400">
              Contact &amp; Visit
            </span>

            <div className="mt-5 flex flex-col items-center gap-3.5 text-sm sm:text-base text-zinc-200">
              <a
                href={`tel:${RESTAURANT_INFO.phonePlaceholder.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2.5 text-zinc-200 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 text-zinc-300" />
                <span>{RESTAURANT_INFO.phonePlaceholder}</span>
              </a>

              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="inline-flex items-center justify-center gap-2.5 text-zinc-200 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-zinc-300" />
                <span>{RESTAURANT_INFO.email}</span>
              </a>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/[0.08] px-6 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>Get Direction</span>
            </a>

            {/* Text Social Media Links (White & Grey Theme) */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-5 font-display text-xs uppercase tracking-[0.22em] text-zinc-400">
              <a
                href={RESTAURANT_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
              <span className="text-zinc-600" aria-hidden="true">
                /
              </span>
              <a
                href={RESTAURANT_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Facebook
              </a>
              <span className="text-zinc-600" aria-hidden="true">
                /
              </span>
              <a
                href={RESTAURANT_INFO.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Monochrome Dark-Mode Embedded Google Map (White Lettering & White Pointer) */}
          <motion.div
            {...fadeSlideRight(0.1)}
            className="lg:col-span-7 flex flex-col justify-between gap-3"
          >
            <div className="relative h-[250px] sm:h-[290px] w-full overflow-hidden rounded-2xl border border-white/25 bg-[#0d0e11]">
              <iframe
                title="ILA Kochi Restaurant Location Map"
                src={GOOGLE_MAPS_EMBED_SRC}
                width="400"
                height="300"
                style={{
                  border: 0,
                  filter: "grayscale(100%) invert(92%) contrast(1.2)",
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="block h-full w-full"
              />
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Open ILA Kochi on Google Maps"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/85 px-3.5 py-1.5 text-[10px] font-display uppercase tracking-[0.18em] text-white backdrop-blur-md hover:border-white hover:bg-black transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-white" />
                <span>Open Map</span>
              </a>
            </div>

            <p className="text-center lg:text-left text-xs leading-relaxed text-zinc-400">
              {RESTAURANT_INFO.addressPlaceholderEn}
            </p>
          </motion.div>
        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <motion.div
          {...fadeSlideUp(0.12, 14)}
          className="pt-6 text-center text-xs tracking-wide text-zinc-400"
        >
          Copyright 2026 - Ilakochi All Right Reserved | Powered by{" "}
          <a
            href="https://ryphtech.in"
            target="_blank"
            rel="noreferrer"
            className="text-white font-medium hover:underline underline-offset-4 transition-colors"
          >
            Ryphtech
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
