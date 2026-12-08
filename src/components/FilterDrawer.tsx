import { SlidersHorizontal, X } from 'lucide-react';

export interface ProductFilters {
  size: string | null;
  priceRange: 'all' | 'under-1000' | '1000-1500' | 'over-1500';
  onSaleOnly: boolean;
  inStockOnly: boolean;
}

interface FilterDrawerProps {
  open: boolean;
  filters: ProductFilters;
  onChange: (next: ProductFilters) => void;
  onReset: () => void;
  onClose: () => void;
  resultCount: number;
}

const ALL_SIZES = ['S', 'M', 'L', 'XL', '2XL', '30', '32', '34', '36'];

export function FilterDrawer({
  open,
  filters,
  onChange,
  onReset,
  onClose,
  resultCount,
}: FilterDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Filter Products"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-xs sm:max-w-sm bg-white h-full flex flex-col shadow-2xl border-r border-zinc-200">
        <div className="px-6 py-5 border-b border-zinc-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#111111]" />
            <h2 className="font-display text-base font-semibold text-[#111111]">
              Filters
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="w-8 h-8 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-[#111111] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Size */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#111111] mb-3">
              Size
            </p>
            <div className="flex flex-wrap gap-2">
              {ALL_SIZES.map((s) => {
                const active = filters.size === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() =>
                      onChange({ ...filters, size: active ? null : s })
                    }
                    className={`min-w-[46px] px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                      active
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

          {/* Price Range */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#111111] mb-3">
              Price Range
            </p>
            <div className="space-y-2">
              {(
                [
                  ['all', 'All Prices'],
                  ['under-1000', 'Under Tk 1,000'],
                  ['1000-1500', 'Tk 1,000 – Tk 1,500'],
                  ['over-1500', 'Above Tk 1,500'],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => onChange({ ...filters, priceRange: val })}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                    filters.priceRange === val
                      ? 'border-[#111111] bg-zinc-50 text-[#111111]'
                      : 'border-zinc-200 text-zinc-600 hover:border-zinc-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Availability & Deals */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#111111] mb-3">
              Availability &amp; Offers
            </p>
            <div className="space-y-2.5">
              <label className="flex items-center justify-between p-3 rounded-lg border border-zinc-200 cursor-pointer">
                <span className="text-xs font-medium text-[#111111]">
                  On Sale Only
                </span>
                <input
                  type="checkbox"
                  checked={filters.onSaleOnly}
                  onChange={(e) =>
                    onChange({ ...filters, onSaleOnly: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#111111]"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg border border-zinc-200 cursor-pointer">
                <span className="text-xs font-medium text-[#111111]">
                  In Stock Ready to Ship
                </span>
                <input
                  type="checkbox"
                  checked={filters.inStockOnly}
                  onChange={(e) =>
                    onChange({ ...filters, inStockOnly: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#111111]"
                />
              </label>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-zinc-200 bg-zinc-50 flex items-center gap-3">
          <button
            type="button"
            onClick={onReset}
            className="flex-1 h-11 rounded-lg border border-zinc-300 bg-white text-xs font-medium text-[#111111] hover:bg-zinc-100 cursor-pointer"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-11 rounded-lg bg-[#111111] text-white text-xs font-medium hover:bg-zinc-800 cursor-pointer tabular-nums"
          >
            Show {resultCount} Results
          </button>
        </div>
      </aside>
    </div>
  );
}
