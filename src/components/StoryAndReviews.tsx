import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TESTIMONIALS } from '../menuData';

export default function StoryAndReviews() {
  const [reviews, setReviews] = useState(() => [
    ...TESTIMONIALS,
    {
      name: 'Rohan Asif',
      role: 'Crispy Fries Regular',
      text: 'The waffle fries arrive crisp and the burger has that proper griddle crust. Easy repeat order.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120',
    },
    {
      name: 'Clara Jenkins',
      role: 'Shake Fan',
      text: 'The Oreo shake is thick, cold, and not watery. Exactly what I want with a smash burger.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
    },
  ]);

  const [formName, setFormName] = useState('');
  const [formRole, setFormRole] = useState('');
  const [formText, setFormText] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleSubmitReview = (event: React.FormEvent) => {
    event.preventDefault();
    if (!formName || !formText) return;

    setReviews((prev) => [
      {
        name: formName,
        role: formRole || 'YumYard Guest',
        text: formText,
        rating: formRating,
        avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(formName)}`,
      },
      ...prev,
    ]);
    setHasSubmitted(true);
    setTimeout(() => {
      setFormName('');
      setFormRole('');
      setFormText('');
      setFormRating(5);
      setHasSubmitted(false);
    }, 1400);
  };

  return (
    <section id="story-and-reviews" className="bg-[#0d0d0c] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-primary">The Kitchen</p>
            <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white sm:text-5xl">
              Fast food with a tighter standard.
            </h2>
            <p className="mt-5 text-sm leading-7 text-neutral-400">
              YumYard keeps the menu focused: smash burgers, fries, sides, shakes, and desserts that can be made
              quickly without feeling careless.
            </p>

            <div className="mt-8 grid gap-4">
              {[
                ['Fresh prep', 'Buns, sides, sauces, and toppings are handled daily.'],
                ['Hot griddle', 'Patties are pressed for crisp edges and a juicy center.'],
                ['Direct ordering', 'The WhatsApp button opens the order chat instantly.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <h3 className="font-display text-lg font-black text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-400">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[28px] border border-white/10 bg-[#171716] p-6 shadow-2xl shadow-black/25">
              <h3 className="font-display text-2xl font-black text-white">Leave a Review</h3>
              <form onSubmit={handleSubmitReview} className="mt-5 grid gap-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    value={formName}
                    onChange={(event) => setFormName(event.target.value)}
                    placeholder="Your name"
                    className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm font-semibold text-white placeholder:text-neutral-500 focus:border-primary focus:outline-none"
                  />
                  <input
                    value={formRole}
                    onChange={(event) => setFormRole(event.target.value)}
                    placeholder="Short label"
                    className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm font-semibold text-white placeholder:text-neutral-500 focus:border-primary focus:outline-none"
                  />
                </div>
                <textarea
                  required
                  rows={3}
                  maxLength={180}
                  value={formText}
                  onChange={(event) => setFormText(event.target.value)}
                  placeholder="Your review"
                  className="resize-none rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm font-semibold text-white placeholder:text-neutral-500 focus:border-primary focus:outline-none"
                />
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-neutral-500">Rating</span>
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => setFormRating(rating)}
                        className={`h-8 w-8 rounded-full text-xs font-black ${
                          rating <= formRating ? 'bg-primary text-white' : 'bg-white/[0.06] text-neutral-500'
                        }`}
                      >
                        {rating}
                      </button>
                    ))}
                  </div>
                  <button
                    disabled={hasSubmitted}
                    className="rounded-full bg-primary px-6 py-3 text-sm font-black text-white hover:bg-primary-dark disabled:bg-green-600"
                  >
                    {hasSubmitted ? 'Published' : 'Publish Review'}
                  </button>
                </div>
              </form>
            </div>

            <div className="mt-6 grid max-h-[430px] gap-4 overflow-y-auto pr-1 custom-scrollbar">
              <AnimatePresence initial={false}>
                {reviews.map((review, index) => (
                  <motion.article
                    key={`${review.name}-${index}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                  >
                    <div className="flex gap-4">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        referrerPolicy="no-referrer"
                        className="h-12 w-12 rounded-full object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <h4 className="font-bold text-white">{review.name}</h4>
                            <p className="mt-1 text-xs font-semibold text-neutral-500">{review.role}</p>
                          </div>
                          <p className="text-xs font-black uppercase tracking-wide text-primary">{review.rating}/5</p>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-neutral-300">"{review.text}"</p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
