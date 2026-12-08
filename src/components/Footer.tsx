import { NavView } from './Navbar';

interface FooterProps {
  onSelectView: (view: NavView) => void;
  onOpenTrackOrder: () => void;
  onOpenManageOrders: () => void;
}

export function Footer({
  onSelectView,
  onOpenTrackOrder,
  onOpenManageOrders,
}: FooterProps) {
  const goView = (view: NavView) => {
    onSelectView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-zinc-200 text-zinc-600 mt-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <svg
                viewBox="0 0 36 36"
                className="w-7 h-7 shrink-0"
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
              <p className="font-display text-base font-medium tracking-[0.28em] text-[#111111]">
                BAZELINE
              </p>
            </div>
            <p className="mt-3 text-sm text-zinc-500 leading-relaxed">
              Built From The Basics. Minimalist menswear essentials — textured overshirts,
              executive shirts, katuas, panjabis, and tailored trousers.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#111111] mb-3">
              Collections
            </p>
            <ul className="space-y-2 text-sm">
              {(
                [
                  ['Shirts', 'Shirts & Overshirts'],
                  ['Pants', 'Pants'],
                  ['Katua', 'Katua'],
                  ['Panjabi', 'Panjabi'],
                  ['SALE', 'SALE!'],
                ] as Array<[NavView, string]>
              ).map(([view, label]) => (
                <li key={view}>
                  <button
                    type="button"
                    onClick={() => goView(view)}
                    className="hover:text-[#111111] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#111111] mb-3">
              Customer Care
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={onOpenTrackOrder}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Track Your Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenManageOrders}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Store Orders Console
                </button>
              </li>
              <li>
                <span className="text-zinc-500">7-Day Size Exchange</span>
              </li>
              <li>
                <span className="text-zinc-500">Cash on Delivery Nationwide</span>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#111111] mb-3">
              Dispatch &amp; Delivery
            </p>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Dhaka Studio Hub · Banani, Dhaka 1213
              <br />
              Inside Dhaka: Tk 70 · Outside Dhaka: Tk 130
              <br />
              Free shipping on orders over Tk 2,500
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} BAZELINE — Built From The Basics.</p>
          <p>Use code BAZE10 at checkout for 10% off</p>
        </div>
      </div>
    </footer>
  );
}
