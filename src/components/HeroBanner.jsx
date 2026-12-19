import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, Pause, Play, Ruler } from 'lucide-react';
import { HERO_SLIDES } from '../data/editorial.js';

export default function HeroBanner() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused]);

  const slide = HERO_SLIDES[index];
  const prev = () => setIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % HERO_SLIDES.length);

  return (
    <section
      id="top"
      className="relative h-[86vh] min-h-[540px] max-h-[820px] w-full overflow-hidden bg-[#141414] text-white"
    >
      {/* Background slides */}
      {HERO_SLIDES.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={s.image}
            alt={s.title}
            style={{ objectPosition: s.objectPosition || 'center' }}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/30" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
              {slide.eyebrow}
            </p>
            <h1 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] tracking-[-0.01em]">
              {slide.title}
            </h1>
            <p className="mt-4 max-w-xl text-[14px] sm:text-[15.5px] text-white/85 leading-relaxed">
              {slide.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to={slide.ctaLink}
                className="inline-flex items-center gap-2 bg-white text-black px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-neutral-200 transition-colors"
              >
                {slide.ctaLabel} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={slide.secondaryLink}
                className="inline-flex items-center gap-2 border border-white/60 bg-black/25 backdrop-blur-[2px] text-white px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-white hover:text-black transition-colors"
              >
                {slide.secondaryLabel}
              </Link>
            </div>
          </div>

          {/* Floating FrameFit Prompt Card (echoes reference bottom-right floating prompt) */}
          <Link
            to="/framefit"
            className="hidden sm:flex items-center gap-3.5 bg-white text-[#111111] px-5 py-4 shadow-2xl border border-black/10 hover:translate-y-[-2px] transition-transform max-w-[300px]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-black text-white">
              <Ruler className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#666666]">
                Signature Tool
              </p>
              <p className="text-[13.5px] font-semibold">FrameFit — Find Your Size</p>
            </div>
            <ArrowRight className="w-4 h-4 ml-auto shrink-0" />
          </Link>
        </div>

        {/* Bottom Controls */}
        <div className="mt-8 flex items-center justify-between border-t border-white/20 pt-5">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-[2px] transition-all ${
                  i === index ? 'w-12 bg-white' : 'w-6 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              className="h-9 w-9 border border-white/35 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="h-9 w-9 border border-white/35 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="h-9 w-9 border border-white/35 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
