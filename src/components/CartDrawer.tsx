import {
  ArrowRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD } from '../data/catalog';
import { CartItem } from '../types';
import {
  buildWhatsAppOrderUrl,
  calculateComboDiscount,
  formatBDT,
} from '../utils/storage';
import { GarmentIllustration } from './GarmentIllustration';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCheckout: () => void;
  onWhatsAppNotify: (msg: string) => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onWhatsAppNotify,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const combo = calculateComboDiscount(items);
  const afterCombo = Math.max(0, subtotal - combo.amount);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const whatsappSummary = `Assalamu Alaikum BAZELINE! Cart Order:\n${items
    .map(
      (i) =>
        `- ${i.name} (${i.colorName}, Size ${i.size}) x${i.quantity} = ${formatBDT(
          i.price * i.quantity
        )}`
    )
    .join('\n')}\nSubtotal: ${formatBDT(subtotal)}${
    combo.amount > 0 ? `\n${combo.label}: -${formatBDT(combo.amount)}` : ''
  }\nPayable (before delivery): ${formatBDT(afterCombo)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-zinc-200">
        {/* Header */}
        <div className="px-6 py-5 border-b border-zinc-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#111111]" />
            <h2 className="font-display text-lg font-semibold text-[#111111]">
              Shopping Bag
            </h2>
            <span className="text-xs text-zinc-500 tabular-nums">
              ({items.reduce((s, i) => s + i.quantity, 0)} items)
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-[#111111] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free delivery & Combo Banner */}
        <div className="px-6 py-3.5 bg-zinc-50 border-b border-zinc-200 space-y-2">
          <p className="text-xs text-zinc-700">
            {remainingForFreeShipping === 0 ? (
              <span className="font-medium text-emerald-700">
                Unlocked: Free nationwide delivery on this order.
              </span>
            ) : (
              <>
                Add{' '}
                <span className="font-semibold text-[#111111] tabular-nums">
                  {formatBDT(remainingForFreeShipping)}
                </span>{' '}
                more for free delivery across Bangladesh.
              </>
            )}
          </p>
          <div className="h-1.5 w-full rounded-full bg-zinc-200 overflow-hidden">
            <div
              className="h-full bg-[#111111] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          {combo.amount > 0 ? (
            <p className="text-[11px] font-medium text-emerald-700">
              Combo Applied: {combo.label}
            </p>
          ) : (
            <p className="text-[11px] text-zinc-500">
              Bundle Offer: Add 2+ Shirts/Overshirts to save Tk 200 automatically.
            </p>
          )}
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-zinc-200">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-10 h-10 text-zinc-300 mb-3" />
              <p className="font-display text-base font-semibold text-[#111111]">
                Your bag is empty
              </p>
              <p className="text-sm text-zinc-500 mt-1 max-w-xs">
                Explore our overshirts, formal shirts, katuas, panjabis, and trousers to
                build your wardrobe.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 rounded-lg bg-[#111111] text-white text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className="py-4 flex gap-4">
                <div className="w-20 h-24 rounded-lg overflow-hidden bg-[#C6A78C] shrink-0">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover object-top ${
                        item.imageFilter || ''
                      }`}
                    />
                  ) : (
                    <GarmentIllustration
                      shape={item.illustrationShape}
                      colorHex={item.colorHex}
                      label={item.name}
                    />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-medium text-[#111111] line-clamp-2">
                      {item.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="text-zinc-400 hover:text-[#111111] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-xs text-zinc-500 mt-0.5">
                    {item.colorName} · Size {item.size}
                  </p>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-zinc-200 rounded-md h-8">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        aria-label="Decrease quantity"
                        className="px-2 h-full text-zinc-600 hover:text-[#111111] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        aria-label="Increase quantity"
                        className="px-2 h-full text-zinc-600 hover:text-[#111111] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-sm font-medium text-[#111111] tabular-nums">
                      {formatBDT(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-zinc-200 bg-zinc-50 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatBDT(subtotal)}</span>
              </div>
              {combo.amount > 0 && (
                <div className="flex justify-between text-emerald-700 text-xs font-medium">
                  <span>{combo.label}</span>
                  <span className="tabular-nums">-{formatBDT(combo.amount)}</span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-[#111111] pt-1">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatBDT(afterCombo)}</span>
              </div>
              <p className="text-[11px] text-zinc-500">
                Delivery (Dhaka Tk 70 / Outside Tk 130) calculated at checkout
              </p>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="w-full h-11 rounded-lg bg-[#111111] text-white text-sm font-medium hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={buildWhatsAppOrderUrl(whatsappSummary)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onWhatsAppNotify(whatsappSummary)}
              className="w-full h-10 rounded-lg border border-emerald-700 text-emerald-800 text-xs font-medium hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order Full Bag via WhatsApp</span>
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
