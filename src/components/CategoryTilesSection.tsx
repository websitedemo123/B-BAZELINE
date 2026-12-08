import { ArrowUpRight } from 'lucide-react';
import { NavView } from './Navbar';

interface CategoryTilesSectionProps {
  onSelectView: (view: NavView) => void;
}

const CATEGORY_TILES: Array<{
  view: NavView;
  title: string;
  countLabel: string;
  image: string;
}> = [
  {
    view: 'Shirts',
    title: 'Shirts & Overshirts',
    countLabel: '12 Styles',
    image: '/src/assets/images/model_overshirt_navy_1796713772294.jpg',
  },
  {
    view: 'Pants',
    title: 'Pants & Chinos',
    countLabel: '3 Styles',
    image: '/src/assets/images/model_chino_pants_1796713772355.jpg',
  },
  {
    view: 'Katua',
    title: 'Slub & Seersucker Katua',
    countLabel: '3 Styles',
    image: '/src/assets/images/model_katua_oatmeal_1796713773960.jpg',
  },
  {
    view: 'Panjabi',
    title: 'Festive Panjabi',
    countLabel: '2 Styles',
    image: '/src/assets/images/product_panjabi_jacquard_1796713060359.jpg',
  },
];

export function CategoryTilesSection({ onSelectView }: CategoryTilesSectionProps) {
  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-normal text-[#111111]">Shop by Category</h2>
        <span className="text-xs text-zinc-500">Buy 2+ Shirts &amp; Save Tk 200</span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {CATEGORY_TILES.map((tile) => (
          <button
            key={tile.view}
            type="button"
            onClick={() => {
              onSelectView(tile.view);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#C6A78C] text-left cursor-pointer"
          >
            <img
              src={tile.image}
              alt={tile.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between text-white">
              <div>
                <p className="text-[11px] text-zinc-200">{tile.countLabel}</p>
                <p className="text-sm sm:text-base font-medium leading-tight mt-0.5">
                  {tile.title}
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 shrink-0 text-white/85 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
