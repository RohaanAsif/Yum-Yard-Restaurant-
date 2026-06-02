import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CartItem, MenuItem } from '../types';
import { MENU_ITEMS } from '../menuData';

interface MenuGridProps {
  onAddToCart: (item: CartItem) => void;
}

type CategoryFilter = 'all' | 'burgers' | 'sides' | 'beverages' | 'desserts';

const FALLBACK_IMAGES: Record<MenuItem['category'], string> = {
  burgers: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=700',
  sides: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=700',
  beverages: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=700',
  desserts: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=700',
};

export default function MenuGrid({ onAddToCart }: MenuGridProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSpicy, setFilterSpicy] = useState(false);
  const [filterVeg, setFilterVeg] = useState(false);
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'burgers', label: 'Burgers' },
    { id: 'sides', label: 'Sides' },
    { id: 'beverages', label: 'Shakes & Sips' },
    { id: 'desserts', label: 'Desserts' },
  ];

  const filteredItems = useMemo(
    () =>
      MENU_ITEMS.filter((item) => {
        const matchCategory = activeCategory === 'all' || item.category === activeCategory;
        const query = searchQuery.toLowerCase();
        const matchSearch = item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
        const matchSpicy = !filterSpicy || item.isSpicy;
        const matchVeg = !filterVeg || item.isVeg;
        return matchCategory && matchSearch && matchSpicy && matchVeg;
      }),
    [activeCategory, searchQuery, filterSpicy, filterVeg],
  );

  const handleAddItem = (item: MenuItem) => {
    onAddToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      image: item.image || FALLBACK_IMAGES[item.category],
      isCustom: false,
    });
    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => setAddedItemIds((prev) => ({ ...prev, [item.id]: false })), 1000);
  };

  return (
    <section id="menu" className="border-y border-white/10 bg-[#111110] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-primary">Menu</p>
            <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white sm:text-5xl">
              Fresh fast food without the fuss.
            </h2>
            <p className="mt-4 text-sm leading-7 text-neutral-400">
              Browse the core menu, filter by preference, and add items directly to your basket.
            </p>
          </div>
          <input
            type="text"
            placeholder="Search menu"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="w-full rounded-full border border-white/10 bg-black/25 px-5 py-3 text-sm font-semibold text-white placeholder:text-neutral-500 focus:border-primary focus:outline-none lg:max-w-xs"
          />
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-black transition ${
                activeCategory === cat.id
                  ? 'bg-primary text-white'
                  : 'border border-white/10 bg-white/[0.04] text-neutral-300 hover:bg-white/[0.08]'
              }`}
            >
              {cat.label}
            </button>
          ))}
          <button
            onClick={() => setFilterVeg((value) => !value)}
            className={`rounded-full px-4 py-2 text-sm font-black transition ${
              filterVeg ? 'bg-emerald-500 text-white' : 'border border-white/10 bg-white/[0.04] text-neutral-300'
            }`}
          >
            Vegetarian
          </button>
          <button
            onClick={() => setFilterSpicy((value) => !value)}
            className={`rounded-full px-4 py-2 text-sm font-black transition ${
              filterSpicy ? 'bg-rose-500 text-white' : 'border border-white/10 bg-white/[0.04] text-neutral-300'
            }`}
          >
            Spicy
          </button>
        </div>

        <AnimatePresence mode="wait">
          {filteredItems.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredItems.map((item) => {
                const isAdded = addedItemIds[item.id];
                return (
                  <motion.article
                    key={item.id}
                    layout
                    className="overflow-hidden rounded-[24px] border border-white/10 bg-[#181817] shadow-xl shadow-black/20"
                  >
                    <img
                      src={item.image || FALLBACK_IMAGES[item.category]}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="h-56 w-full object-cover"
                    />
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-primary">
                            {item.category}
                          </p>
                          <h3 className="mt-2 font-display text-xl font-black text-white">{item.name}</h3>
                        </div>
                        <p className="font-display text-xl font-black text-primary">${item.price.toFixed(2)}</p>
                      </div>
                      <p className="mt-3 min-h-[64px] text-sm leading-6 text-neutral-400">{item.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-black uppercase tracking-wide">
                        <span className="rounded-full bg-black/25 px-3 py-1 text-neutral-400">{item.calories} kcal</span>
                        {item.isVeg && <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-300">Veg</span>}
                        {item.isSpicy && <span className="rounded-full bg-rose-500/15 px-3 py-1 text-rose-300">Spicy</span>}
                        {item.isPopular && <span className="rounded-full bg-primary/15 px-3 py-1 text-primary">Popular</span>}
                      </div>
                      <button
                        onClick={() => handleAddItem(item)}
                        disabled={isAdded}
                        className="mt-5 w-full rounded-full bg-white px-5 py-3 text-sm font-black text-neutral-950 transition hover:bg-neutral-200 disabled:bg-green-600 disabled:text-white"
                      >
                        {isAdded ? 'Added' : 'Add to Basket'}
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-10 text-center">
              <h3 className="font-display text-2xl font-black text-white">No items found</h3>
              <p className="mt-2 text-sm text-neutral-400">Clear the search or filters and try again.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
