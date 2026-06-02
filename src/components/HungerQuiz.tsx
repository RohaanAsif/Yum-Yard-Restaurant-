import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, HungerLevel } from '../types';
import { HUNGER_DEALS } from '../menuData';

interface HungerQuizProps {
  onAddToCart: (item: CartItem) => void;
}

export default function HungerQuiz({ onAddToCart }: HungerQuizProps) {
  const [activeLevel, setActiveLevel] = useState<HungerLevel>('starving');
  const [hasAdded, setHasAdded] = useState(false);
  const selectedDeal = HUNGER_DEALS.find((deal) => deal.level === activeLevel)!;

  const levels: { level: HungerLevel; label: string; note: string }[] = [
    { level: 'snacky', label: 'Light Bite', note: 'fries and a refresher' },
    { level: 'starving', label: 'Full Meal', note: 'burger, fries, shake' },
    { level: 'monster', label: 'Big Table', note: 'full spread deal' },
  ];

  const handleAddCombo = () => {
    onAddToCart({
      id: `combo-${selectedDeal.level}`,
      name: selectedDeal.title,
      price: selectedDeal.discountPrice,
      quantity: 1,
      image: selectedDeal.image,
      isCustom: false,
      customDetails: selectedDeal.items,
    });
    setHasAdded(true);
    setTimeout(() => setHasAdded(false), 1400);
  };

  return (
    <section id="quiz" className="border-y border-white/10 bg-[#111110] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-primary">Combo Deals</p>
            <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white sm:text-5xl">
              Pick the meal size. We will build the basket.
            </h2>
            <p className="mt-4 text-sm leading-7 text-neutral-400">
              Three simple meal paths for quick decisions: a snack, a proper feast, or a larger order for serious hunger.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
            {levels.map((item) => {
              const isActive = item.level === activeLevel;
              return (
                <button
                  key={item.level}
                  onClick={() => setActiveLevel(item.level)}
                  className={`rounded-2xl border p-5 text-left transition ${
                    isActive
                      ? 'border-primary bg-primary text-white shadow-xl shadow-primary/10'
                      : 'border-white/10 bg-white/[0.04] text-neutral-300 hover:bg-white/[0.07]'
                  }`}
                >
                  <span className="block font-display text-xl font-black">{item.label}</span>
                  <span className={`mt-2 block text-xs font-semibold ${isActive ? 'text-white/80' : 'text-neutral-500'}`}>
                    {item.note}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedDeal.level}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-10 grid overflow-hidden rounded-[28px] border border-white/10 bg-[#171716] shadow-2xl shadow-black/30 lg:grid-cols-2"
          >
            <img
              src={selectedDeal.image}
              alt={selectedDeal.title}
              referrerPolicy="no-referrer"
              className="h-72 w-full object-cover lg:h-full"
            />
            <div className="p-6 sm:p-8 lg:p-10">
              <p className="text-xs font-black uppercase tracking-[0.24em] text-primary">Chef Pick</p>
              <h3 className="mt-3 font-display text-3xl font-black text-white">{selectedDeal.title}</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-400">{selectedDeal.description}</p>

              <div className="mt-6 grid gap-2">
                {selectedDeal.items.map((name) => (
                  <div key={name} className="rounded-xl border border-white/8 bg-black/20 px-4 py-3 text-sm font-semibold text-neutral-200">
                    {name}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-end gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-neutral-500">Deal Price</p>
                  <p className="font-display text-4xl font-black text-primary">${selectedDeal.discountPrice.toFixed(2)}</p>
                </div>
                <p className="pb-1 text-sm font-semibold text-neutral-500 line-through">
                  ${selectedDeal.totalPrice.toFixed(2)}
                </p>
                <button
                  onClick={handleAddCombo}
                  disabled={hasAdded}
                  className="ml-auto rounded-full bg-white px-6 py-3 text-sm font-black text-neutral-950 transition hover:bg-neutral-200 disabled:bg-green-500 disabled:text-white"
                >
                  {hasAdded ? 'Added' : 'Add Combo'}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
