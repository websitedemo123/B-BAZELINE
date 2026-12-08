import { Heart } from 'lucide-react';
import { useState } from 'react';
import { Product } from '../types';
import { formatBDT } from '../utils/storage';
import { GarmentIllustration } from './GarmentIllustration';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onOpenProduct: (product: Product) => void;
  onQuickAddSize: (
    product: Product,
    colorName: string,
    colorHex: string,
    size: string,
    colorImage?: string,
    colorFilter?: string
  ) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onOpenProduct,
  onQuickAddSize,
}: ProductCardProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const activeColor = product.colors[selectedColorIdx] || {
    name: 'Standard',
    hex: product.defaultColorHex,
  };

  const primarySrc = activeColor.image || product.image;
  const activeFilter =
    activeColor.imageFilter !== undefined ? activeColor.imageFilter : product.imageFilter;

  const displaySrc =
    hovered && product.secondaryImage && selectedColorIdx === 0
      ? product.secondaryImage
      : primarySrc;
  const displayFilter =
    hovered && product.secondaryImage && selectedColorIdx === 0 ? '' : activeFilter || '';

  const showPhoto = Boolean(displaySrc) && !imgFailed;

  const discountPct =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : null;

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#C6A78C]">
        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          className="block h-full w-full text-left cursor-pointer"
          aria-label={`View ${product.name}`}
        >
          {showPhoto ? (
            <img
              src={displaySrc}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] ${displayFilter}`}
            />
          ) : (
            <GarmentIllustration
              shape={product.illustrationShape}
              colorHex={activeColor.hex}
              label={product.name}
            />
          )}
        </button>

        {/* Top-left subtle discount or collection tag (max 1) */}
        {(discountPct || product.tag) && (
          <span className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-white/90 text-[11px] font-medium text-[#111111] tabular-nums">
            {discountPct ? `-${discountPct}%` : product.tag}
          </span>
        )}

        {/* Top-right Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-[#111111] hover:scale-105 transition-transform cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${isWishlisted ? 'fill-[#8B2635] text-[#8B2635]' : ''}`}
          />
        </button>

        {/* Quick-Add Size Bar on Hover (desktop) */}
        <div className="hidden sm:flex absolute inset-x-2.5 bottom-2.5 bg-white/95 backdrop-blur-sm rounded-lg p-1.5 items-center justify-between gap-1 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-sm">
          <span className="text-[10px] font-medium text-zinc-500 pl-1.5 shrink-0">
            Quick Add
          </span>
          <div className="flex items-center gap-1 overflow-x-auto">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickAddSize(
                    product,
                    activeColor.name,
                    activeColor.hex,
                    size,
                    primarySrc,
                    activeFilter
                  );
                }}
                className="px-2 py-1 rounded text-[11px] font-medium text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer shrink-0"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Info below image */}
      <div className="pt-3 space-y-1.5">
        {product.colors.length > 1 && (
          <div className="flex items-center gap-1.5">
            {product.colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                title={c.name}
                aria-label={`Preview ${c.name}`}
                className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                  idx === selectedColorIdx
                    ? 'ring-1 ring-[#111111] ring-offset-1 border-zinc-400 scale-110'
                    : 'border-zinc-300'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          className="block w-full text-left cursor-pointer"
        >
          <h3 className="text-[13px] sm:text-sm font-normal text-[#111111] leading-snug line-clamp-2 group-hover:underline underline-offset-4">
            {product.name}
          </h3>
        </button>

        <div className="flex items-baseline gap-2 text-[13px] tabular-nums">
          <span className="font-medium text-[#111111]">{formatBDT(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-zinc-400 line-through">
              {formatBDT(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
