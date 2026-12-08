import { Star } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { Product } from '../types';
import { formatBDT } from '../utils/storage';

interface LookbookSectionProps {
  onOpenProduct: (product: Product) => void;
  onAddLookBundle: (products: Product[]) => void;
}

const LOOKS = [
  {
    id: 'look-1',
    title: 'Everyday Urban Layer',
    description: 'Jet Black Double-Pocket Overshirt paired with Sand Khaki Stretch Chinos.',
    heroImage: '/src/assets/images/model_overshirt_black_1796713770373.jpg',
    productIds: ['radiant-jet-black', 'bl-pt-chino'],
  },
  {
    id: 'look-2',
    title: 'Smart Heritage Pairing',
    description: 'Oatmeal Slub Mandarin Katua paired with Semi-Formal Charcoal Flex Trousers.',
    heroImage: '/src/assets/images/model_katua_oatmeal_1796713773960.jpg',
    productIds: ['bl-katua-slub', 'bl-pt-flex'],
  },
];

const CUSTOMER_HIGHLIGHTS = [
  {
    name: 'Tariqul Islam',
    city: 'Banani, Dhaka',
    item: 'RADIANT Jet Black Overshirt',
    quote: 'Clean boxy drape and solid fabric weight. Worn it three times this week already.',
  },
  {
    name: 'Sabbir Rahman',
    city: 'Sylhet',
    item: 'HERITAGE Self-Jacquard Panjabi',
    quote: 'Subtle jacquard weave looks far more expensive than the tag. Cash on Delivery was smooth.',
  },
  {
    name: 'Mahmudul Hasan',
    city: 'Dhanmondi, Dhaka',
    item: 'LUXURY Executive Formal Shirt',
    quote: 'Picked up two at Tk 990 each. Collar stays sharp through an entire office day.',
  },
];

export function LookbookSection({
  onOpenProduct,
  onAddLookBundle,
}: LookbookSectionProps) {
  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 border-t border-zinc-100">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">
            Shop The Look
          </p>
          <h2 className="text-lg sm:text-xl font-normal text-[#111111] mt-1">
            Curated Outfit Pairings
          </h2>
        </div>
        <p className="text-xs text-zinc-500">
          Add a complete outfit to unlock automatic bundle savings
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {LOOKS.map((look) => {
          const items = look.productIds
            .map((id) => PRODUCTS.find((p) => p.id === id))
            .filter((p): p is Product => Boolean(p));
          const combinedPrice = items.reduce((s, i) => s + i.price, 0);

          return (
            <div
              key={look.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-4 rounded-xl border border-zinc-200 p-4 bg-white"
            >
              <div className="sm:col-span-5 aspect-[4/5] rounded-lg overflow-hidden bg-[#C6A78C]">
                <img
                  src={look.heroImage}
                  alt={look.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="sm:col-span-7 flex flex-col justify-between py-1">
                <div>
                  <h3 className="text-base font-medium text-[#111111]">{look.title}</h3>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                    {look.description}
                  </p>

                  <div className="mt-4 divide-y divide-zinc-100">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onOpenProduct(item)}
                        className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-zinc-50 rounded px-1 transition-colors cursor-pointer"
                      >
                        <span className="text-xs text-[#111111] line-clamp-1">
                          {item.name}
                        </span>
                        <span className="text-xs font-medium text-[#111111] tabular-nums shrink-0">
                          {formatBDT(item.price)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onAddLookBundle(items)}
                  className="mt-4 w-full h-10 rounded-lg bg-[#111111] text-white text-xs font-medium hover:bg-zinc-800 transition-colors cursor-pointer tabular-nums"
                >
                  Add Complete Look · {formatBDT(combinedPrice)}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Verified Customer Reviews Strip */}
      <div className="mt-10 pt-8 border-t border-zinc-100 grid grid-cols-1 md:grid-cols-3 gap-5">
        {CUSTOMER_HIGHLIGHTS.map((rev) => (
          <div key={rev.name} className="p-4 rounded-xl bg-zinc-50 border border-zinc-100">
            <div className="flex items-center gap-0.5 text-[#111111] mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#111111]" />
              ))}
            </div>
            <p className="text-xs text-zinc-700 leading-relaxed">&ldquo;{rev.quote}&rdquo;</p>
            <p className="mt-3 text-[11px] text-zinc-500">
              <span className="font-medium text-[#111111]">{rev.name}</span> · {rev.city} ·{' '}
              {rev.item}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
