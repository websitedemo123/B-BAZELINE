import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { Product } from '../types';
import { formatBDT } from '../utils/storage';

interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onMoveToCart: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  products,
  onClose,
  onRemove,
  onMoveToCart,
  onOpenProduct,
}: WishlistDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Wishlist Items"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-zinc-200">
        <div className="px-6 py-5 border-b border-zinc-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-[#8B2635] fill-[#8B2635]" />
            <h2 className="font-display text-lg font-semibold text-[#111111]">
              Saved Items
            </h2>
            <span className="text-xs text-zinc-500 tabular-nums">({products.length})</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-[#111111] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-zinc-200">
          {products.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <Heart className="w-10 h-10 text-zinc-300 mb-3" />
              <p className="font-display text-base font-semibold text-[#111111]">
                No saved items yet
              </p>
              <p className="text-sm text-zinc-500 mt-1 max-w-xs">
                Tap the heart icon on any overshirt, shirt, katua, panjabi, or trouser to save it
                for later.
              </p>
            </div>
          ) : (
            products.map((p) => (
              <div key={p.id} className="py-4 flex gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenProduct(p);
                  }}
                  className="w-20 h-24 rounded-lg overflow-hidden bg-[#C6A78C] shrink-0 cursor-pointer"
                >
                  {p.image && (
                    <img
                      src={p.image}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover object-top ${p.imageFilter || ''}`}
                    />
                  )}
                </button>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenProduct(p);
                        }}
                        className="text-left text-sm font-medium text-[#111111] line-clamp-2 hover:underline cursor-pointer"
                      >
                        {p.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(p.id)}
                        aria-label={`Remove ${p.name} from saved`}
                        className="text-zinc-400 hover:text-[#111111] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs font-medium text-[#111111] mt-1 tabular-nums">
                      {formatBDT(p.price)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onMoveToCart(p)}
                    className="mt-2 inline-flex items-center justify-center gap-1.5 h-8 px-3 rounded-md bg-[#111111] text-white text-xs font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Bag</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
