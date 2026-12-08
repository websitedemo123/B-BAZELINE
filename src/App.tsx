import {
  Check,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CategoryTilesSection } from './components/CategoryTilesSection';
import { CheckoutModal } from './components/CheckoutModal';
import { FeaturedProductSection } from './components/FeaturedProductSection';
import { FilterDrawer, ProductFilters } from './components/FilterDrawer';
import { Footer } from './components/Footer';
import { HeroSlider } from './components/HeroSlider';
import { LookbookSection } from './components/LookbookSection';
import { Navbar, NavView } from './components/Navbar';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SupportWidget } from './components/SupportWidget';
import { WishlistDrawer } from './components/WishlistDrawer';
import { PRODUCTS } from './data/catalog';
import { CartItem, OrderRecord, OrderStatus, Product, ProductReview } from './types';
import {
  loadCart,
  loadOrders,
  loadRecentlyViewed,
  loadReviewsMap,
  loadWishlist,
  saveCart,
  saveOrder,
  saveRecentlyViewed,
  saveReviewForProduct,
  saveWishlist,
  updateOrderStatus,
} from './utils/storage';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const DEFAULT_FILTERS: ProductFilters = {
  size: null,
  priceRange: 'all',
  onSaleOnly: false,
  inStockOnly: false,
};

export default function App() {
  const [activeView, setActiveView] = useState<NavView>('Home');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [filters, setFilters] = useState<ProductFilters>(DEFAULT_FILTERS);

  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [wishlist, setWishlist] = useState<string[]>(() => loadWishlist());
  const [recentIds, setRecentIds] = useState<string[]>(() => loadRecentlyViewed());
  const [reviewsMap, setReviewsMap] = useState<Record<string, ProductReview[]>>(() =>
    loadReviewsMap()
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() => loadOrders());

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [trackerState, setTrackerState] = useState<{
    open: boolean;
    tab: 'track' | 'manage';
    orderId?: string;
  }>({ open: false, tab: 'track' });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    saveWishlist(wishlist);
  }, [wishlist]);

  useEffect(() => {
    saveRecentlyViewed(recentIds);
  }, [recentIds]);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const topStripProducts = useMemo(
    () => PRODUCTS.filter((p) => p.slug.includes('overshirt')),
    []
  );

  const featuredProducts = useMemo(() => {
    const formal = PRODUCTS.find((p) => p.id === 'luxury-supremacy-black');
    const rest = PRODUCTS.filter((p) => p.id !== 'luxury-supremacy-black');
    return formal ? [formal, ...rest] : PRODUCTS;
  }, []);

  const activeFilterCount =
    (filters.size ? 1 : 0) +
    (filters.priceRange !== 'all' ? 1 : 0) +
    (filters.onSaleOnly ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (activeView === 'SALE') {
        if (!p.compareAtPrice && p.tag !== 'SALE') return false;
      } else if (activeView !== 'Home') {
        if (p.category !== activeView) return false;
      }

      if (filters.size && !p.sizes.includes(filters.size)) return false;
      if (filters.onSaleOnly && !p.compareAtPrice && p.tag !== 'SALE') return false;
      if (filters.inStockOnly && p.stock <= 0) return false;
      if (filters.priceRange === 'under-1000' && p.price >= 1000) return false;
      if (
        filters.priceRange === '1000-1500' &&
        (p.price < 1000 || p.price > 1500)
      ) {
        return false;
      }
      if (filters.priceRange === 'over-1500' && p.price <= 1500) return false;

      if (q) {
        const hay = `${p.name} ${p.category} ${p.fabric} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeView, searchQuery, sortBy, filters]);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const recentlyViewedProducts = useMemo(
    () =>
      recentIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p))
        .slice(0, 4),
    [recentIds]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleOpenProduct = (product: Product) => {
    setSelectedProduct(product);
    setRecentIds((prev) => [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 6));
  };

  const handleAddToCart = (
    product: Product,
    colorName: string,
    colorHex: string,
    size: string,
    quantity: number,
    openCheckoutDirectly = false,
    colorImage?: string,
    colorFilter?: string
  ) => {
    const key = `${product.id}_${colorName}_${size}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          image: colorImage || product.image,
          imageFilter: colorFilter !== undefined ? colorFilter : product.imageFilter,
          illustrationShape: product.illustrationShape,
          colorName,
          colorHex,
          size,
          quantity,
        },
      ];
    });

    setSelectedProduct(null);
    if (openCheckoutDirectly) {
      setCartOpen(false);
      setCheckoutOpen(true);
    } else {
      setToastMessage(`Added ${product.name} (${size}) to bag`);
      setCartOpen(true);
    }
  };

  const handleQuickAddSize = (
    product: Product,
    colorName: string,
    colorHex: string,
    size: string,
    colorImage?: string,
    colorFilter?: string
  ) => {
    handleAddToCart(product, colorName, colorHex, size, 1, false, colorImage, colorFilter);
  };

  const handleAddLookBundle = (items: Product[]) => {
    items.forEach((p) => {
      const defaultColor = p.colors[0] || { name: 'Standard', hex: p.defaultColorHex };
      const defaultSize = p.sizes[1] || p.sizes[0];
      handleAddToCart(
        p,
        defaultColor.name,
        defaultColor.hex,
        defaultSize,
        1,
        false,
        defaultColor.image || p.image,
        defaultColor.imageFilter ?? p.imageFilter
      );
    });
    setToastMessage('Complete outfit added to bag');
  };

  const handleToggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      setToastMessage(exists ? 'Removed from saved items' : 'Saved to wishlist');
      return exists ? prev.filter((x) => x !== id) : [id, ...prev];
    });
  };

  const handleAddReview = (productId: string, review: ProductReview) => {
    const updated = saveReviewForProduct(productId, review);
    setReviewsMap(updated);
    setToastMessage('Thank you! Your review has been published.');
  };

  const handleWhatsAppNotify = (message: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(message).catch(() => {});
    }
    setToastMessage('WhatsApp order details ready & copied');
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    const updated = saveOrder(order);
    setOrders(updated);
    setCart([]);
  };

  const handleOrderStatusChange = (orderId: string, status: OrderStatus) => {
    const updated = updateOrderStatus(orderId, status);
    setOrders(updated);
  };

  const scrollCarousel = (dir: -1 | 1) => {
    if (!carouselRef.current) return;
    const width = carouselRef.current.clientWidth;
    carouselRef.current.scrollBy({
      left: dir * Math.max(320, width * 0.72),
      behavior: 'smooth',
    });
  };

  const isSearching = searchQuery.trim().length > 0;
  const showCollectionGrid = activeView !== 'Home' || isSearching || activeFilterCount > 0;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        activeView={activeView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectView={setActiveView}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenTrackOrder={() =>
          setTrackerState({ open: true, tab: 'track', orderId: orders[0]?.id })
        }
      />

      <main className="flex-1">
        {!showCollectionGrid ? (
          <>
            {/* 1. Seasonal Campaign Hero Slider */}
            <HeroSlider onSelectView={setActiveView} />

            {/* 2. Top Horizontal Product Carousel matching bazeline.shop */}
            <section className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-4 pb-8 relative">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-normal text-[#111111]">
                  RADIANT Overshirt Lineup
                </h2>
                <button
                  type="button"
                  onClick={() => setFilterOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 text-xs text-[#111111] hover:border-[#111111] cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Filter</span>
                </button>
              </div>

              <div
                ref={carouselRef}
                className="flex gap-3 sm:gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {topStripProducts.map((product) => (
                  <div
                    key={product.id}
                    className="w-[47.5%] sm:w-[31.5%] lg:w-[23.5%] shrink-0"
                  >
                    <ProductCard
                      product={product}
                      isWishlisted={wishlist.includes(product.id)}
                      onToggleWishlist={handleToggleWishlist}
                      onOpenProduct={handleOpenProduct}
                      onQuickAddSize={handleQuickAddSize}
                    />
                  </div>
                ))}
              </div>

              <div className="hidden sm:flex items-center justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => scrollCarousel(-1)}
                  aria-label="Scroll overshirts left"
                  className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-[#111111] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(1)}
                  aria-label="Scroll overshirts right"
                  className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-[#111111] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </section>

            {/* 3. Category Visual Tiles */}
            <CategoryTilesSection onSelectView={setActiveView} />

            {/* 4. Featured Product Split Module */}
            <FeaturedProductSection
              products={featuredProducts}
              onAddToCart={handleAddToCart}
              onWhatsAppNotify={handleWhatsAppNotify}
            />

            {/* 5. 2-Column Side-by-Side Product Grid */}
            <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-normal text-[#111111]">
                  Shirts &amp; Everyday Essentials
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setActiveView('Shirts');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-xs text-zinc-600 underline underline-offset-4 hover:text-[#111111] cursor-pointer"
                >
                  View all Shirts
                </button>
              </div>

              <div className="grid grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-8 sm:gap-y-12">
                {PRODUCTS.slice(6).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onOpenProduct={handleOpenProduct}
                    onQuickAddSize={handleQuickAddSize}
                  />
                ))}
              </div>
            </section>

            {/* 6. Shop The Look & Verified Reviews */}
            <LookbookSection
              onOpenProduct={handleOpenProduct}
              onAddLookBundle={handleAddLookBundle}
            />

            {/* 7. Recently Viewed Products */}
            {recentlyViewedProducts.length > 0 && (
              <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 border-t border-zinc-100">
                <h2 className="text-lg font-normal text-[#111111] mb-6">
                  Recently Viewed
                </h2>
                <div className="grid grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-8">
                  {recentlyViewedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlist.includes(product.id)}
                      onToggleWishlist={handleToggleWishlist}
                      onOpenProduct={handleOpenProduct}
                      onQuickAddSize={handleQuickAddSize}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          /* 2-Column Side-by-Side Collection / Filtered Grid Page */
          <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 lg:py-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-2xl font-normal text-[#111111]">
                  {isSearching
                    ? `Search results for "${searchQuery}"`
                    : activeView === 'SALE'
                    ? 'SALE!'
                    : activeView === 'Home'
                    ? 'Filtered Collection'
                    : activeView}
                </h1>
                <p className="text-xs text-zinc-500 mt-1 tabular-nums">
                  {filteredProducts.length} products
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setFilterOpen(true)}
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-zinc-200 bg-white text-xs font-medium text-[#111111] hover:border-[#111111] cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>
                    Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                  </span>
                </button>

                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setFilters(DEFAULT_FILTERS)}
                    className="text-xs text-zinc-500 underline underline-offset-4 hover:text-[#111111] cursor-pointer"
                  >
                    Clear filters
                  </button>
                )}

                <div className="flex items-center gap-2">
                  <label className="text-xs text-zinc-500" htmlFor="sort-select">
                    Sort by:
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="h-9 px-3 rounded-lg border border-zinc-200 bg-white text-xs text-[#111111] focus:outline-none focus:border-[#111111] cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price, low to high</option>
                    <option value="price-desc">Price, high to low</option>
                  </select>
                </div>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="py-16 text-center border border-zinc-100 rounded-xl">
                <p className="text-base text-[#111111]">No matching products found.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setFilters(DEFAULT_FILTERS);
                    setActiveView('Home');
                  }}
                  className="mt-4 px-5 py-2.5 rounded-lg bg-[#111111] text-white text-xs cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-8 sm:gap-y-12">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onOpenProduct={handleOpenProduct}
                    onQuickAddSize={handleQuickAddSize}
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <Footer
        onSelectView={setActiveView}
        onOpenTrackOrder={() =>
          setTrackerState({ open: true, tab: 'track', orderId: orders[0]?.id })
        }
        onOpenManageOrders={() => setTrackerState({ open: true, tab: 'manage' })}
      />

      {/* Product Detail Modal with Reviews, Related Products, WhatsApp, & Sticky Mobile Bar */}
      {selectedProduct && (
        <ProductDetailModal
          key={selectedProduct.id}
          product={selectedProduct}
          isWishlisted={wishlist.includes(selectedProduct.id)}
          reviews={reviewsMap[selectedProduct.id] || []}
          onToggleWishlist={handleToggleWishlist}
          onAddReview={handleAddReview}
          onOpenProduct={handleOpenProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onWhatsAppNotify={handleWhatsAppNotify}
        />
      )}

      {/* Slide-Over Filter Drawer */}
      <FilterDrawer
        open={filterOpen}
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        onClose={() => setFilterOpen(false)}
        resultCount={filteredProducts.length}
      />

      {/* Slide-Over Wishlist Drawer */}
      <WishlistDrawer
        open={wishlistOpen}
        products={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onOpenProduct={handleOpenProduct}
        onMoveToCart={(p) => {
          const c = p.colors[0] || { name: 'Standard', hex: p.defaultColorHex };
          const s = p.sizes[1] || p.sizes[0];
          setWishlistOpen(false);
          handleAddToCart(
            p,
            c.name,
            c.hex,
            s,
            1,
            false,
            c.image || p.image,
            c.imageFilter ?? p.imageFilter
          );
        }}
      />

      {/* Slide-Over Shopping Bag */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
        onWhatsAppNotify={handleWhatsAppNotify}
      />

      {/* COD & Payment Checkout Modal */}
      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        onClose={() => setCheckoutOpen(false)}
        onPlaceOrder={handlePlaceOrder}
        onTrackCreatedOrder={(id) =>
          setTrackerState({ open: true, tab: 'track', orderId: id })
        }
      />

      {/* Order Tracker & Store Orders Console */}
      <OrderTrackerModal
        key={`${trackerState.tab}-${trackerState.orderId || 'default'}-${trackerState.open}`}
        open={trackerState.open}
        initialTab={trackerState.tab}
        initialOrderId={trackerState.orderId}
        orders={orders}
        onClose={() => setTrackerState((prev) => ({ ...prev, open: false }))}
        onUpdateStatus={handleOrderStatusChange}
      />

      {/* Floating Bottom-Right Support Widget */}
      <SupportWidget />

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-[#111111] text-white text-xs font-medium shadow-lg flex items-center gap-2 whitespace-nowrap">
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
