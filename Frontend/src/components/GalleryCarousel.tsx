import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { FALLBACK_IMAGE, HUMANITARIAN_GALLERY } from "../data/staticContent";

/**
 * Editorial photo carousel documenting field distribution and humanitarian transparency.
 */
export function GalleryCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HUMANITARIAN_GALLERY[activeIndex];

  const prevSlide = () => {
    setActiveIndex((prev) =>
      (prev - 1 + HUMANITARIAN_GALLERY.length) % HUMANITARIAN_GALLERY.length
    );
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % HUMANITARIAN_GALLERY.length);
  };

  return (
    <section className="py-16 sm:py-20" aria-label="Humanitarian Field Gallery">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#0E2235] sm:text-4xl">
              Field Relief Gallery
            </h2>
            <p className="mt-2 text-base text-[#4A6075]">
              Documentary snapshots from warehouse staging hubs, riverboat food drops, and clinic setups.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous gallery photo"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DCE4EC] bg-white text-[#0E2235] transition-colors hover:border-[#0B6E75]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next gallery photo"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DCE4EC] bg-white text-[#0E2235] transition-colors hover:border-[#0B6E75]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-[#DCE4EC] bg-white">
          <div className="grid lg:grid-cols-[1.6fr_1fr]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDF3F7]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0.25, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  onError={(event) => {
                    event.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-md bg-[#E4F2F3] px-3 py-1 text-xs font-semibold text-[#085459]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {current.region}
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#0E2235]">
                  {current.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#4A6075]">
                  {current.caption}
                </p>
              </div>

              <div className="mt-8">
                <p className="text-xs font-semibold text-[#4A6075]">
                  Select Field Dispatch ({activeIndex + 1} / {HUMANITARIAN_GALLERY.length})
                </p>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {HUMANITARIAN_GALLERY.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View ${slide.title}`}
                      className={`overflow-hidden rounded-md border-2 transition-all ${
                        idx === activeIndex
                          ? "border-[#0B6E75]"
                          : "border-transparent opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        onError={(event) => {
                          event.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="aspect-square w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
