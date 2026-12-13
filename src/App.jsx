import { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Lenis from "lenis";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import SplashLoader from "./components/SplashLoader";
import HeroShowcase from "./components/HeroShowcase";
import VideoBannerSection from "./components/VideoBannerSection";
import AboutUsFlipSection from "./components/AboutUsFlipSection";
import DineBannerSection from "./components/DineBannerSection";
import MenuHighlightWheel from "./components/MenuHighlightWheel";
import CoimbatoreBannerSection from "./components/CoimbatoreBannerSection";
import ChalkMenuBoardSection from "./components/ChalkMenuBoardSection";
import CelebritySpotlightSection from "./components/CelebritySpotlightSection";
import FooterSection from "./components/FooterSection";
import OrderDrawer from "./components/OrderDrawer";
import SearchOverlay from "./components/SearchOverlay";
import { DISHES, HERO_SLIDES, TAWA_SPECIALS, UI_COPY } from "./data/restaurantData";

function HomePage() {
  const [lang, setLang] = useState("en");
  const [heroIndex, setHeroIndex] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [tray, setTray] = useState([{ ...DISHES[0], qty: 1 }]);
  const [isTrayOpen, setIsTrayOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSplashDone, setIsSplashDone] = useState(false);
  const [toast, setToast] = useState("");
  const lenisRef = useRef(null);

  const copy = UI_COPY[lang];

  useEffect(() => {
    if (!isSplashDone || isCarouselPaused || isTrayOpen || isSearchOpen) return undefined;

    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [heroIndex, isSplashDone, isCarouselPaused, isTrayOpen, isSearchOpen]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2200);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectNav = (categoryKey, sectionId) => {
    setActiveCategory(categoryKey);
    scrollToSection(sectionId);
  };

  const handlePrevDish = () => {
    setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextDish = () => {
    setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const addDishToTray = (dish, openDrawer = false) => {
    setTray((prev) => {
      const exists = prev.find((item) => item.id === dish.id);
      if (exists) {
        return prev.map((item) =>
          item.id === dish.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...dish, qty: 1 }];
    });
    if (openDrawer) {
      setIsTrayOpen(true);
    } else {
      showToast(copy.addedToast);
    }
  };

  const handleUpdateQty = (id, delta) => {
    setTray((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (id) => {
    setTray((prev) => prev.filter((item) => item.id !== id));
  };

  const handleFocusDish = (dish) => {
    const slideIdx = HERO_SLIDES.findIndex((s) => s.id === dish.id);
    if (slideIdx !== -1) {
      setHeroIndex(slideIdx);
      scrollToSection("hero");
    } else {
      addDishToTray(dish, true);
    }
  };

  const trayCount = tray.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white">
      {!isSplashDone && <SplashLoader onComplete={() => setIsSplashDone(true)} />}

      <Navbar
        copy={copy}
        activeCategory={activeCategory}
        onSelectNav={handleSelectNav}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenReserve={() => scrollToSection("our-menu")}
        onOpenTray={() => setIsTrayOpen(true)}
        trayCount={trayCount}
      />

      <main>
        <HeroShowcase
          slides={HERO_SLIDES}
          currentIndex={heroIndex}
          onPrev={handlePrevDish}
          onNext={handleNextDish}
          onSelectSlide={setHeroIndex}
          onPauseChange={setIsCarouselPaused}
          lang={lang}
          onToggleLang={setLang}
          copy={copy}
          onExploreSpecials={() => scrollToSection("showcase-video")}
          onExploreAbout={() => scrollToSection("about")}
          onExploreTawa={() => scrollToSection("menu-highlight")}
          isHeroLogoHidden={!isSplashDone}
        />

        <VideoBannerSection />

        <AboutUsFlipSection />

        <DineBannerSection />

        <MenuHighlightWheel
          dishes={TAWA_SPECIALS}
          lang={lang}
        />

        <CoimbatoreBannerSection />

        <ChalkMenuBoardSection />

        <CelebritySpotlightSection />
      </main>

      <FooterSection />

      <OrderDrawer
        isOpen={isTrayOpen}
        onClose={() => setIsTrayOpen(false)}
        tray={tray}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        lang={lang}
        copy={copy}
      />

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        dishes={DISHES}
        lang={lang}
        copy={copy}
        onSelectDish={handleFocusDish}
      />

      {/* Subtle Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full border border-[#f5a623]/40 bg-[#141416]/95 px-5 py-2 text-xs font-semibold text-[#f5a623] shadow-xl backdrop-blur-md"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
