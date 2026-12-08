import { ChevronLeft, ChevronRight, MessageCircle, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { Product } from '../types';
import { buildWhatsAppOrderUrl, formatBDT } from '../utils/storage';
import { GarmentIllustration } from './GarmentIllustration';

interface FeaturedProductSectionProps {
  products: Product[];
  onAddToCart: (
    product: Product,
    colorName: string,
    colorHex: string,
    size: string,
    quantity: number,
    openCheckoutDirectly?: boolean,
    colorImage?: string,
    colorFilter?: string
  ) => void;
  onWhatsAppNotify: (message: string) => void;
}

export function FeaturedProductSection({
  products,
  onAddToCart,
  onWhatsAppNotify,
}: FeaturedProductSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('S');
  const [quantity, setQuantity] = useState(1);
  const [imgFailed, setImgFailed] = useState(false);

  const product = products[activeIndex] || products[0];
  if (!product) return null;

  const color = product.colors[0] || {
    name: 'Standard',
    hex: product.defaultColorHex,
  };
  const showPhoto = Boolean(product.image) && !imgFailed;
  const resolvedSize = product.sizes.includes(selectedSize)
    ? selectedSize
    : product.sizes[0];

  const cycleProduct = (dir: -1 | 1) => {
    setImgFailed(false);
    setActiveIndex((prev) => (prev + dir + products.length) % products.length);
  };

  const whatsappMsg = `Assalamu Alaikum BAZELINE! I want to order:\n- ${product.name}\n- Color: ${color.name}\n- Size: ${resolvedSize}\n- Qty: ${quantity}\n- Price: ${formatBDT(product.price * quantity)}`;

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 lg:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Studio Portrait with carousel arrows */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#7A7B81]">
            {showPhoto ? (
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className={`h-full w-full object-cover object-top ${product.imageFilter || ''}`}
              />
            ) : (
              <GarmentIllustration
                shape={product.illustrationShape}
                colorHex={color.hex}
                label={product.name}
              />
            )}

            <button
              type="button"
              onClick={() => cycleProduct(-1)}
              aria-label="Previous featured item"
              className="absolute left-3 bottom-3 w-9 h-9 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center text-zinc-700 hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => cycleProduct(1)}
              aria-label="Next featured item"
              className="absolute right-3 bottom-3 w-9 h-9 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center text-zinc-700 hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Purchase Controls */}
        <div className="lg:col-span-6 lg:pt-2 max-w-xl">
          <h2 className="text-xl sm:text-2xl font-normal text-[#111111] leading-snug">
            {product.name}
          </h2>

          <div className="mt-4 flex items-baseline gap-3 text-base tabular-nums">
            <span className="font-normal text-[#111111]">
              {formatBDT(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-zinc-400 line-through">
                {formatBDT(product.compareAtPrice)}
              </span>
            )}
          </div>

          {/* Size Selector */}
          <div className="mt-7">
            <p className="text-xs text-zinc-500 mb-3">Size</p>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((s) => {
                const isSelected = resolvedSize === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-[74px] px-5 py-2.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#111111] border-zinc-300 hover:border-[#111111]'
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Add to cart row */}
          <div className="mt-7 flex items-center gap-3">
            <div className="inline-flex items-center justify-between border border-zinc-300 rounded-lg h-12 px-2 w-32 shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-2 text-zinc-500 hover:text-[#111111] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-sm font-normal tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                aria-label="Increase quantity"
                className="p-2 text-zinc-500 hover:text-[#111111] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                onAddToCart(
                  product,
                  color.name,
                  color.hex,
                  resolvedSize,
                  quantity,
                  false,
                  product.image,
                  product.imageFilter
                )
              }
              className="flex-1 h-12 rounded-lg border border-zinc-300 bg-white text-sm text-[#111111] hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-colors cursor-pointer"
            >
              Add to cart
            </button>
          </div>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() =>
                onAddToCart(
                  product,
                  color.name,
                  color.hex,
                  resolvedSize,
                  quantity,
                  true,
                  product.image,
                  product.imageFilter
                )
              }
              className="h-12 rounded-lg bg-[#111111] text-white text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Buy it now (COD)
            </button>

            <a
              href={buildWhatsAppOrderUrl(whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onWhatsAppNotify(whatsappMsg)}
              className="h-12 rounded-lg border border-emerald-700 text-emerald-800 text-sm font-medium hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order via WhatsApp</span>
            </a>
          </div>

          <p className="mt-5 text-xs text-zinc-500 leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>
    </section>
  );
}
