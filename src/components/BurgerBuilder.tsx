import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BURGER_INGREDIENTS } from '../menuData';
import { CartItem } from '../types';

interface BurgerBuilderProps {
  onAddToCart: (item: CartItem) => void;
}

const DEFAULT_INGREDIENTS = BURGER_INGREDIENTS.filter(
  (item) => item.id !== 'topping-pickles' && item.id !== 'topping-bacon',
).map((item) => item.id);

export default function BurgerBuilder({ onAddToCart }: BurgerBuilderProps) {
  const [activeIngredientIds, setActiveIngredientIds] = useState<string[]>(DEFAULT_INGREDIENTS);
  const [hasAdded, setHasAdded] = useState(false);

  const visualIngredientStack = useMemo(
    () =>
      BURGER_INGREDIENTS.filter((item) => activeIngredientIds.includes(item.id)).sort(
        (a, b) => b.zIndex - a.zIndex,
      ),
    [activeIngredientIds],
  );

  const totals = useMemo(
    () =>
      BURGER_INGREDIENTS.filter((item) => activeIngredientIds.includes(item.id)).reduce(
        (acc, item) => ({ price: acc.price + item.price, calories: acc.calories + item.calories }),
        { price: 0, calories: 0 },
      ),
    [activeIngredientIds],
  );

  const handleToggleIngredient = (id: string) => {
    if (id === 'bun-top' || id === 'bun-bottom') return;
    setActiveIngredientIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleCreateBurger = () => {
    const ingredientNames = BURGER_INGREDIENTS.filter((item) => activeIngredientIds.includes(item.id)).map(
      (item) => item.name,
    );

    onAddToCart({
      id: `custom-burger-${Date.now()}`,
      name: 'Custom YumYard Smash',
      price: totals.price,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400',
      isCustom: true,
      customDetails: ingredientNames,
    });

    setHasAdded(true);
    setTimeout(() => setHasAdded(false), 1400);
  };

  return (
    <section id="builder" className="bg-[#0d0d0c] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-primary">Custom Burger</p>
          <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white sm:text-5xl">
            Build a smash burger your way.
          </h2>
          <p className="mt-4 text-sm leading-7 text-neutral-400">
            Choose the layers, check the price, and add the finished burger straight to your basket.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="rounded-[28px] border border-white/10 bg-[#171716] p-6 shadow-2xl shadow-black/25 lg:col-span-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-black text-white">Live Stack</h3>
                <p className="mt-1 text-xs font-semibold text-neutral-500">Buns stay fixed for structure.</p>
              </div>
              <button
                onClick={() => setActiveIngredientIds(DEFAULT_INGREDIENTS)}
                className="rounded-full border border-white/10 px-4 py-2 text-xs font-black text-neutral-300 hover:bg-white/[0.06]"
              >
                Reset
              </button>
            </div>

            <div className="mt-10 flex min-h-[310px] flex-col items-center justify-center">
              <div className="flex w-full max-w-[330px] flex-col items-stretch gap-1">
                <AnimatePresence initial={false}>
                  {visualIngredientStack.map((ing) => (
                    <motion.div
                      key={ing.id}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      className={`relative w-full ${ing.color} ${ing.heightClass}`}
                    />
                  ))}
                </AnimatePresence>
              </div>
              <div className="mt-1 h-4 w-full max-w-[390px] rounded-full border border-white/10 bg-neutral-800 shadow-2xl shadow-black" />
            </div>

            <div className="mt-6 grid grid-cols-3 rounded-2xl border border-white/10 bg-black/20 p-4 text-center">
              <div>
                <p className="text-[10px] font-black uppercase tracking-wide text-neutral-500">Price</p>
                <p className="mt-1 font-display text-xl font-black text-primary">${totals.price.toFixed(2)}</p>
              </div>
              <div className="border-x border-white/10">
                <p className="text-[10px] font-black uppercase tracking-wide text-neutral-500">Energy</p>
                <p className="mt-1 font-display text-xl font-black text-white">{totals.calories}</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-wide text-neutral-500">Layers</p>
                <p className="mt-1 font-display text-xl font-black text-white">{activeIngredientIds.length}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-2">
              {BURGER_INGREDIENTS.map((ing) => {
                const isSelected = activeIngredientIds.includes(ing.id);
                const isBun = ing.category === 'bun';

                return (
                  <button
                    key={ing.id}
                    onClick={() => handleToggleIngredient(ing.id)}
                    disabled={isBun}
                    className={`rounded-2xl border p-4 text-left transition ${
                      isSelected
                        ? 'border-primary/60 bg-primary/10'
                        : 'border-white/10 bg-white/[0.04] hover:bg-white/[0.07]'
                    } ${isBun ? 'cursor-not-allowed opacity-55' : ''}`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-bold text-neutral-100">{ing.name}</span>
                      <span className="rounded-full bg-black/25 px-2 py-1 text-[10px] font-black uppercase text-neutral-400">
                        {isSelected ? 'On' : 'Off'}
                      </span>
                    </span>
                    <span className="mt-2 block text-xs font-semibold text-neutral-500">
                      +${ing.price.toFixed(2)} / {ing.calories} kcal
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleCreateBurger}
              disabled={hasAdded}
              className="mt-6 w-full rounded-full bg-primary px-7 py-4 text-sm font-black text-white shadow-xl shadow-primary/15 transition hover:bg-primary-dark disabled:bg-green-600"
            >
              {hasAdded ? 'Added to Basket' : `Add Custom Burger - $${totals.price.toFixed(2)}`}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
