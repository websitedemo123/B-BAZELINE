import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavView } from './Navbar';

interface HeroSliderProps {
  onSelectView: (view: NavView) => void;
}

const SLIDES: Array<{
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetView: NavView;
  image: string;
}> = [
  {
    id: 'overshirt-drop',
    kicker: 'Built From The Basics · Seasonal Drop',
    title: 'RADIANT Textured Double-Pocket Overshirts',
    subtitle:
      '260 GSM breathable cotton twill cut for effortless layering across six signature tones. Buy any 2+ and save Tk 200 automatically.',
    ctaLabel: 'Shop Shirts & Overshirts',
    targetView: 'Shirts',
    image: '/src/assets/images/hero_bazeline_editorial_1796713060572.jpg',
  },
  {
    id: 'heritage-panjabi',
    kicker: 'Heritage Collection · Festive Craft',
    title: 'Self-Jacquard Panjabis & Slub Cotton Katuas',
    subtitle:
      'Egyptian-grade tonal jacquard and handloom-inspired slub weaves tailored with clean mandarin collars.',
    ctaLabel: 'Explore Panjabi & Katua',
    targetView: 'Panjabi',
    image: '/src/assets/images/product_panjabi_jacquard_1796713060359.jpg',
  },
  {
    id: 'core-trousers',
    kicker: 'Core Tailoring · Up to 40% Off',
    title: 'Executive Formal Shirts & 4-Way Flex Trousers',
    subtitle:
      'Sharp office-ready silhouettes engineered with comfort-stretch waistbands and wrinkle-resistant drape.',
    ctaLabel: 'Shop SALE!',
    targetView: 'SALE',
    image: '/src/assets/images/product_trouser_flex_1796713059565.jpg',
  },
];

export function HeroSlider({ onSelectView }: HeroSliderProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[index];

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-4 pb-6">
      <div className="relative overflow-hidden rounded-2xl bg-[#18181B] text-white min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] flex items-end">
        <img
          src={slide.image}
          alt={slide.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/15" />

        <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-zinc-200 mb-2.5">
              {slide.kicker}
            </p>
            <h1
              className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {slide.title}
            </h1>
            <p className="mt-3 text-xs sm:text-sm text-zinc-200 leading-relaxed max-w-lg">
              {slide.subtitle}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onSelectView(slide.targetView);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#111111] text-xs sm:text-sm font-medium hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                <span>{slide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-end">
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
              aria-label="Previous campaign slide"
              className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-xs text-white flex items-center justify-center hover:bg-white/35 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1.5 px-2">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    i === index ? 'w-6 bg-white' : 'w-2 bg-white/45 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev + 1) % SLIDES.length)}
              aria-label="Next campaign slide"
              className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-xs text-white flex items-center justify-center hover:bg-white/35 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
