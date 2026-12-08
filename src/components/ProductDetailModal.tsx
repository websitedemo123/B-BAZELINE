import {
  Check,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  Star,
  X,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import { Product, ProductReview } from '../types';
import { buildWhatsAppOrderUrl, formatBDT } from '../utils/storage';
import { GarmentIllustration } from './GarmentIllustration';

interface ProductDetailModalProps {
  product: Product;
  isWishlisted: boolean;
  reviews: ProductReview[];
  onToggleWishlist: (id: string) => void;
  onAddReview: (productId: string, review: ProductReview) => void;
  onOpenProduct: (product: Product) => void;
  onClose: () => void;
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

export function ProductDetailModal({
  product,
  isWishlisted,
  reviews,
  onToggleWishlist,
  onAddReview,
  onOpenProduct,
  onClose,
  onAddToCart,
  onWhatsAppNotify,
}: ProductDetailModalProps) {
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState(product.sizes[1] || product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewLocation, setReviewLocation] = useState('Dhaka');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  const selectedColor = product.colors[colorIdx] || {
    name: 'Standard',
    hex: product.defaultColorHex,
  };
  const activeImage = selectedColor.image || product.image;
  const activeFilter =
    selectedColor.imageFilter !== undefined
      ? selectedColor.imageFilter
      : product.imageFilter;
  const showPhoto = Boolean(activeImage) && !imgFailed;
  const isPant = product.category === 'Pants';

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 2);

  const whatsappMsg = `Assalamu Alaikum BAZELINE! I want to order:\n- ${product.name}\n- Color: ${selectedColor.name}\n- Size: ${size}\n- Qty: ${quantity}\n- Total: ${formatBDT(product.price * quantity)}`;

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    onAddReview(product.id, {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim(),
      location: reviewLocation.trim() || 'Bangladesh',
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: new Date().toISOString().slice(0, 10),
      verified: true,
    });
    setReviewAuthor('');
    setReviewComment('');
    setShowReviewForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div className="relative w-full max-w-4xl bg-white sm:rounded-2xl shadow-2xl border border-zinc-200 overflow-hidden my-auto max-h-[100dvh] sm:max-h-[92vh] flex flex-col">
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label="Toggle wishlist"
            className="w-10 h-10 rounded-full bg-white/90 border border-zinc-200 flex items-center justify-center text-[#111111] cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? 'fill-[#8B2635] text-[#8B2635]' : ''
              }`}
            />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="w-10 h-10 rounded-full bg-white/90 border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-[#111111] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Sticky Media */}
            <div className="md:col-span-6 bg-[#C6A78C] flex items-center justify-center min-h-[320px] sm:min-h-[420px] md:sticky md:top-0">
              {showPhoto ? (
                <img
                  src={activeImage}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className={`w-full h-full object-cover object-top ${activeFilter || ''}`}
                />
              ) : (
                <div className="w-full aspect-[4/5]">
                  <GarmentIllustration
                    shape={product.illustrationShape}
                    colorHex={selectedColor.hex}
                    label={product.name}
                  />
                </div>
              )}
            </div>

            {/* Right Contiguous Purchase Module */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col">
              <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                <span className="uppercase tracking-wider">{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 font-medium">In Stock</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#111111] tabular-nums">
                  <Star className="w-3 h-3 fill-[#111111]" /> {avgRating} (
                  {reviews.length})
                </span>
              </div>

              <h2
                id="pdp-title"
                className="text-xl sm:text-2xl font-normal text-[#111111] leading-snug pr-16"
              >
                {product.name}
              </h2>

              <div className="mt-3 flex items-baseline gap-3 tabular-nums">
                <span className="text-lg font-medium text-[#111111]">
                  {formatBDT(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-sm text-zinc-400 line-through">
                    {formatBDT(product.compareAtPrice)}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm text-zinc-600 leading-relaxed">
                {product.description}
              </p>

              {/* Color Selection */}
              {product.colors.length > 1 && (
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs mb-2.5">
                    <span className="text-zinc-500">Color</span>
                    <span className="text-[#111111]">{selectedColor.name}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    {product.colors.map((c, idx) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => {
                          setImgFailed(false);
                          setColorIdx(idx);
                        }}
                        aria-label={`Select color ${c.name}`}
                        className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                          idx === colorIdx
                            ? 'ring-2 ring-[#111111] ring-offset-2 border-zinc-400'
                            : 'border-zinc-300 hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      >
                        {idx === colorIdx && (
                          <Check
                            className={`w-3.5 h-3.5 ${
                              c.hex.toLowerCase().startsWith('#f') ||
                              c.hex.toLowerCase().startsWith('#e') ||
                              c.hex.toLowerCase().startsWith('#d')
                                ? 'text-[#111111]'
                                : 'text-white'
                            }`}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection + Size Guide */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="text-zinc-500">Size</span>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-zinc-600 hover:text-[#111111] underline underline-offset-4 cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>{showSizeGuide ? 'Hide Size Guide' : 'Size Guide'}</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`min-w-[60px] py-2.5 px-4 rounded-full text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        size === s
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-[#111111] border-zinc-300 hover:border-[#111111]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                {showSizeGuide && (
                  <div className="mt-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3">
                    <p className="text-xs font-semibold text-[#111111] mb-2">
                      Garment Measurements (Inches)
                    </p>
                    <table className="w-full text-xs text-left tabular-nums">
                      <thead>
                        <tr className="border-b border-zinc-200 text-zinc-500">
                          <th className="py-1.5 font-medium">Size</th>
                          <th className="py-1.5 font-medium">{isPant ? 'Waist' : 'Chest'}</th>
                          <th className="py-1.5 font-medium">Length</th>
                          <th className="py-1.5 font-medium">
                            {isPant ? 'Inseam' : 'Shoulder'}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200/70">
                        {product.sizeSpecs.map((row) => (
                          <tr key={row.size} className="text-zinc-700">
                            <td className="py-1.5 font-semibold">{row.size}</td>
                            <td className="py-1.5">{row.chestOrWaist}</td>
                            <td className="py-1.5">{row.length}</td>
                            <td className="py-1.5">{row.shoulderOrInseam}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Quantity & Action CTAs (Desktop/Tablet) */}
              <div className="mt-6 flex items-center gap-3">
                <div className="inline-flex items-center border border-zinc-300 rounded-lg h-11">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3 h-full text-zinc-600 hover:text-[#111111] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-normal tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    aria-label="Increase quantity"
                    className="px-3 h-full text-zinc-600 hover:text-[#111111] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onAddToCart(
                      product,
                      selectedColor.name,
                      selectedColor.hex,
                      size,
                      quantity,
                      false,
                      activeImage,
                      activeFilter
                    )
                  }
                  className="flex-1 h-11 px-4 rounded-lg border border-zinc-300 bg-white text-[#111111] text-sm font-medium hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Add to cart
                </button>
              </div>

              <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onAddToCart(
                      product,
                      selectedColor.name,
                      selectedColor.hex,
                      size,
                      quantity,
                      true,
                      activeImage,
                      activeFilter
                    )
                  }
                  className="h-11 px-4 rounded-lg bg-[#111111] text-white text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  Buy it now · {formatBDT(product.price * quantity)}
                </button>

                <a
                  href={buildWhatsAppOrderUrl(whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onWhatsAppNotify(whatsappMsg)}
                  className="h-11 px-4 rounded-lg border border-emerald-700 text-emerald-800 text-sm font-medium hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Order</span>
                </a>
              </div>

              {/* Specifications */}
              <dl className="mt-6 pt-5 border-t border-zinc-200 space-y-2 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Fabric</dt>
                  <dd className="text-zinc-900 font-medium text-right">{product.fabric}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Weight</dt>
                  <dd className="text-zinc-900 font-medium tabular-nums">
                    {product.gsmOrWeight}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Fit</dt>
                  <dd className="text-zinc-900 font-medium">{product.fit}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Care</dt>
                  <dd className="text-zinc-900 font-medium text-right">{product.care}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Customer Reviews & Related Products Section */}
          <div className="p-6 sm:p-8 border-t border-zinc-200 bg-zinc-50/70 space-y-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-base font-medium text-[#111111]">
                    Customer Reviews ({reviews.length})
                  </h3>
                  <p className="text-xs text-zinc-500">
                    Average {avgRating} / 5.0 from verified buyers
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowReviewForm((prev) => !prev)}
                  className="px-4 py-2 rounded-lg border border-zinc-300 bg-white text-xs font-medium text-[#111111] hover:border-[#111111] cursor-pointer"
                >
                  {showReviewForm ? 'Cancel' : 'Write a Review'}
                </button>
              </div>

              {showReviewForm && (
                <form
                  onSubmit={handleReviewSubmit}
                  className="mb-5 p-4 rounded-xl border border-zinc-200 bg-white space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      value={reviewAuthor}
                      onChange={(e) => setReviewAuthor(e.target.value)}
                      placeholder="Your Name"
                      className="h-10 px-3 rounded-lg border border-zinc-300 text-xs focus:outline-none focus:border-[#111111]"
                    />
                    <input
                      type="text"
                      value={reviewLocation}
                      onChange={(e) => setReviewLocation(e.target.value)}
                      placeholder="City (e.g. Dhaka)"
                      className="h-10 px-3 rounded-lg border border-zinc-300 text-xs focus:outline-none focus:border-[#111111]"
                    />
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      className="h-10 px-3 rounded-lg border border-zinc-300 text-xs bg-white focus:outline-none focus:border-[#111111]"
                    >
                      <option value={5}>5 Stars — Excellent</option>
                      <option value={4}>4 Stars — Very Good</option>
                      <option value={3}>3 Stars — Good</option>
                    </select>
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your feedback on fabric, fit, and delivery..."
                    className="w-full p-3 rounded-lg border border-zinc-300 text-xs focus:outline-none focus:border-[#111111]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-[#111111] text-white text-xs font-medium hover:bg-zinc-800 cursor-pointer"
                  >
                    Submit Review
                  </button>
                </form>
              )}

              {reviews.length === 0 ? (
                <p className="text-xs text-zinc-500">
                  No reviews yet for this piece. Be the first to share your experience.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 rounded-xl border border-zinc-200 bg-white"
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <div className="flex items-center gap-0.5 text-[#111111]">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-[#111111]" />
                          ))}
                        </div>
                        <span className="text-[11px] text-zinc-400 tabular-nums">
                          {rev.date}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-700 leading-relaxed">
                        {rev.comment}
                      </p>
                      <p className="text-[11px] text-zinc-500 mt-2">
                        <span className="font-medium text-[#111111]">{rev.author}</span> ·{' '}
                        {rev.location}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* You May Also Like */}
            {relatedProducts.length > 0 && (
              <div>
                <h3 className="text-base font-medium text-[#111111] mb-4">
                  You May Also Like
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {relatedProducts.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onOpenProduct(rel)}
                      className="group flex items-center gap-3 p-2.5 rounded-xl border border-zinc-200 bg-white text-left hover:border-[#111111] transition-colors cursor-pointer"
                    >
                      <div className="w-16 h-20 rounded-lg overflow-hidden bg-[#C6A78C] shrink-0">
                        {rel.image && (
                          <img
                            src={rel.image}
                            alt={rel.name}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover object-top ${
                              rel.imageFilter || ''
                            }`}
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-normal text-[#111111] line-clamp-2 group-hover:underline">
                          {rel.name}
                        </p>
                        <p className="text-xs font-medium text-[#111111] mt-1 tabular-nums">
                          {formatBDT(rel.price)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Mobile Order Bar */}
        <div className="md:hidden border-t border-zinc-200 bg-white px-4 py-2.5 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <p className="text-[11px] text-zinc-500">Size {size} · Qty {quantity}</p>
            <p className="text-sm font-semibold text-[#111111] tabular-nums">
              {formatBDT(product.price * quantity)}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onAddToCart(
                  product,
                  selectedColor.name,
                  selectedColor.hex,
                  size,
                  quantity,
                  false,
                  activeImage,
                  activeFilter
                )
              }
              className="px-3.5 py-2.5 rounded-lg border border-zinc-300 text-xs font-medium text-[#111111]"
            >
              Add
            </button>
            <button
              type="button"
              onClick={() =>
                onAddToCart(
                  product,
                  selectedColor.name,
                  selectedColor.hex,
                  size,
                  quantity,
                  true,
                  activeImage,
                  activeFilter
                )
              }
              className="px-4 py-2.5 rounded-lg bg-[#111111] text-white text-xs font-medium"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
