import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useState } from 'react';
import { ProductCategory } from '../types';

export type NavView = 'Home' | ProductCategory | 'SALE';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  activeView: NavView;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectView: (view: NavView) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenTrackOrder: () => void;
}

const NAV_ITEMS: Array<{ view: NavView; label: string }> = [
  { view: 'Home', label: 'Home' },
  { view: 'Shirts', label: 'Shirts' },
  { view: 'Pants', label: 'Pants' },
  { view: 'Katua', label: 'Katua' },
  { view: 'Panjabi', label: 'Panjabi' },
  { view: 'SALE', label: 'SALE!' },
];

export function Navbar({
  cartCount,
  wishlistCount,
  activeView,
  searchQuery,
  onSearchChange,
  onSelectView,
  onOpenCart,
  onOpenWishlist,
  onOpenTrackOrder,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: NavView) => {
    onSelectView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-zinc-100">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between lg:grid lg:grid-cols-3">
        {/* Left: 3-line Menu + Mobile Brand Lockup / Desktop Nav Links */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 -ml-2 text-[#111111] hover:text-zinc-600 cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Mobile/Tablet: Logo + Name right beside the 3-line icon */}
          <button
            type="button"
            onClick={() => handleNavClick('Home')}
            className="lg:hidden inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer group"
            aria-label="BAZELINE Home"
          >
            <svg
              viewBox="0 0 36 36"
              className="w-7 h-7 shrink-0 transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            >
              <circle cx="18" cy="18" r="17" fill="#111111" />
              <circle
                cx="18"
                cy="18"
                r="14.2"
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="0.9"
              />
              <text
                x="18"
                y="21.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="14.5"
                fontWeight="600"
                fontFamily="Outfit, sans-serif"
                letterSpacing="0.5"
              >
                B
              </text>
              <line
                x1="11.5"
                y1="25.5"
                x2="24.5"
                y2="25.5"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display text-sm sm:text-base font-medium tracking-[0.26em] text-[#111111]">
              BAZELINE
            </span>
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-[13px] text-zinc-700"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => handleNavClick(item.view)}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#111111] cursor-pointer ${
                    isActive
                      ? 'text-[#111111] font-medium underline underline-offset-4 decoration-[1.5px]'
                      : ''
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Desktop Center: Circular Logo + Spaced-out B A Z E L I N E Wordmark */}
        <div className="hidden lg:flex justify-center">
          <button
            type="button"
            onClick={() => handleNavClick('Home')}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group"
            aria-label="BAZELINE Home"
          >
            <svg
              viewBox="0 0 36 36"
              className="w-8 h-8 shrink-0 transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            >
              <circle cx="18" cy="18" r="17" fill="#111111" />
              <circle
                cx="18"
                cy="18"
                r="14.2"
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="0.9"
              />
              <text
                x="18"
                y="21.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="14.5"
                fontWeight="600"
                fontFamily="Outfit, sans-serif"
                letterSpacing="0.5"
              >
                B
              </text>
              <line
                x1="11.5"
                y1="25.5"
                x2="24.5"
                y2="25.5"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display text-lg font-medium tracking-[0.32em] text-[#111111]">
              BAZELINE
            </span>
          </button>
        </div>

        {/* Right: Search, Wishlist, Account/Orders, Bag Icons */}
        <div className="flex items-center justify-end gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search store"
            className="p-1.5 text-[#111111] hover:text-zinc-500 transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px] stroke-[1.6]" />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Saved items (${wishlistCount})`}
            className="relative p-1.5 text-[#111111] hover:text-zinc-500 transition-colors cursor-pointer"
          >
            <Heart className="w-[18px] h-[18px] stroke-[1.6]" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#8B2635] text-white text-[10px] font-medium flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenTrackOrder}
            aria-label="Track order or view store orders"
            className="p-1.5 text-[#111111] hover:text-zinc-500 transition-colors cursor-pointer"
          >
            <User className="w-[18px] h-[18px] stroke-[1.6]" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping bag with ${cartCount} items`}
            className="relative p-1.5 text-[#111111] hover:text-zinc-500 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px] stroke-[1.6]" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#111111] text-white text-[10px] font-medium flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Minimal Search Bar */}
      {searchOpen && (
        <div className="border-t border-zinc-100 bg-white px-4 sm:px-8 py-3">
          <div className="max-w-xl mx-auto flex items-center gap-3">
            <Search className="w-4 h-4 text-zinc-400 shrink-0" />
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search overshirts, formal shirts, katua, panjabi..."
              className="flex-1 text-sm text-[#111111] placeholder:text-zinc-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                setSearchOpen(false);
              }}
              aria-label="Close search"
              className="p-1 text-zinc-400 hover:text-[#111111] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-100 bg-white px-4 py-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => handleNavClick(item.view)}
              className={`block w-full text-left px-3 py-2 text-sm rounded-md ${
                activeView === item.view
                  ? 'font-medium text-[#111111] bg-zinc-50'
                  : 'text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
