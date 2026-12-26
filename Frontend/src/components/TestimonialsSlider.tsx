import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import { FALLBACK_IMAGE, TOP_DONOR_TESTIMONIALS } from "../data/staticContent";

/**
 * Interactive slider showcasing Top 6 Donor Testimonials with keyboard and pause controls.
 */
export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const total = TOP_DONOR_TESTIMONIALS.length;
  const current = TOP_DONOR_TESTIMONIALS[index];

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + total) % total);
  };

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  return (
    <section
      className="border-y border-[#DCE4EC] bg-[#EDF3F7] py-16 sm:py-20"
      aria-label="Top Donor Testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#0E2235] sm:text-4xl">
              Top Donor Testimonials
            </h2>
            <p className="mt-2 text-base text-[#4A6075]">
              Verified reflections from six leading community donors and clinic partners backing recent disaster deployments.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-label={paused ? "Resume testimonial auto-advance" : "Pause testimonial auto-advance"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DCE4EC] bg-white text-[#0E2235] transition-colors hover:border-[#0B6E75]"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DCE4EC] bg-white text-[#0E2235] transition-colors hover:border-[#0B6E75]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DCE4EC] bg-white text-[#0E2235] transition-colors hover:border-[#0B6E75]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-[#DCE4EC] bg-white p-6 sm:p-10">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 32 : -32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -32 : 32 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="grid items-center gap-8 lg:grid-cols-[1fr_auto]"
            >
              <div>
                <Quote
                  className="h-8 w-8 text-[#0B6E75]"
                  aria-hidden="true"
                />
                <blockquote className="mt-4 font-display text-xl font-semibold leading-relaxed text-[#0E2235] sm:text-2xl">
                  "{current.quote}"
                </blockquote>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    onError={(event) => {
                      event.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="h-14 w-14 rounded-full border border-[#DCE4EC] object-cover"
                  />
                  <div>
                    <p className="font-display text-base font-bold text-[#0E2235]">
                      {current.name}
                    </p>
                    <p className="text-sm text-[#4A6075]">
                      {current.role}, {current.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#DCE4EC] bg-[#F7F9FB] p-5 lg:w-72">
                <p className="text-xs font-semibold text-[#4A6075]">
                  Verified Pledge Record
                </p>
                <p className="mt-2 font-display text-lg font-bold text-[#0B6E75]">
                  {current.contribution}
                </p>
                <p className="mt-2 text-xs text-[#4A6075]">
                  Donor {index + 1} of {total}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between border-t border-[#EDF3F7] pt-5">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose testimonial">
              {TOP_DONOR_TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`View testimonial from ${item.name}`}
                  onClick={() => {
                    setDirection(idx > index ? 1 : -1);
                    setIndex(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === index ? "w-8 bg-[#0B6E75]" : "w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-medium text-[#4A6075]">
              {paused ? "Paused" : "Auto-advancing"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
