/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HungerQuiz from './components/HungerQuiz';
import BurgerBuilder from './components/BurgerBuilder';
import MenuGrid from './components/MenuGrid';
import StoryAndReviews from './components/StoryAndReviews';
import CartDrawer from './components/CartDrawer';
import { CartItem } from './types';

const WHATSAPP_URL = 'https://wa.me/923001274712';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (newItem: CartItem) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex((item) => {
        if (item.id === newItem.id && !newItem.isCustom) return true;
        if (item.isCustom && newItem.isCustom) {
          return JSON.stringify(item.customDetails) === JSON.stringify(newItem.customDetails);
        }
        return false;
      });

      if (existingItemIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: updatedCart[existingItemIndex].quantity + newItem.quantity,
        };
        return updatedCart;
      }

      return [...prevCart, newItem];
    });

    setIsCartOpen(true);
  };

  const handleUpdateQty = (id: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }

    setCart((prevCart) => prevCart.map((item) => (item.id === id ? { ...item, quantity } : item)));
  };

  const handleRemoveItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const offset = 76;
    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
  };

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div id="yumyard-landing-root" className="min-h-screen bg-[#0d0d0c] text-neutral-100">
      <Navbar
        cartCount={cartItemsCount}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={scrollToSection}
      />

      <main>
        <Hero onScrollToSection={scrollToSection} />
        <HungerQuiz onAddToCart={handleAddToCart} />
        <BurgerBuilder onAddToCart={handleAddToCart} />
        <MenuGrid onAddToCart={handleAddToCart} />
        <StoryAndReviews />
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <footer id="yumyard-footer" className="border-t border-white/10 bg-[#10100f] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-sm font-black text-white">
                  YY
                </span>
                <div>
                  <p className="font-display text-2xl font-black tracking-tight">YumYard</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-neutral-500">Smash Burgers</p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-400">
                A fast casual burger house built around hot griddles, hand-cut sides, cold shakes, and easy WhatsApp
                ordering.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-full bg-[#25D366] px-5 py-3 text-sm font-black text-[#062b14] transition hover:bg-[#32e276]"
              >
                Order on WhatsApp
              </a>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-xs font-black uppercase tracking-[0.24em] text-primary">Explore</h4>
              <div className="mt-4 grid gap-2 text-sm font-semibold text-neutral-400">
                <button onClick={() => scrollToSection('home')} className="w-fit hover:text-white">Home</button>
                <button onClick={() => scrollToSection('quiz')} className="w-fit hover:text-white">Combo Deals</button>
                <button onClick={() => scrollToSection('builder')} className="w-fit hover:text-white">Burger Builder</button>
                <button onClick={() => scrollToSection('menu')} className="w-fit hover:text-white">Menu</button>
                <button onClick={() => scrollToSection('story-and-reviews')} className="w-fit hover:text-white">Reviews</button>
              </div>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-xs font-black uppercase tracking-[0.24em] text-primary">Visit & Order</h4>
              <div className="mt-4 grid gap-3 text-sm text-neutral-400">
                <p>Daily: <strong className="text-neutral-200">11:00 AM - 11:00 PM</strong></p>
                <p>Address: <strong className="text-neutral-200">Gulshan Iqbal Near Khanpur Road</strong></p>
                <p>WhatsApp: <strong className="text-neutral-200">+92 300 1274712</strong></p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 pt-8 text-xs font-semibold text-neutral-500 sm:flex-row">
            <span>YumYard Fast Food Restaurant © {new Date().getFullYear()}</span>
            <span>Fresh burgers. Fast pickup. Direct WhatsApp ordering.</span>
          </div>
        </div>
      </footer>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 rounded-full bg-[#25D366] px-5 py-3 text-sm font-black text-[#062b14] shadow-2xl shadow-[#25D366]/20 transition hover:-translate-y-0.5 hover:bg-[#32e276]"
      >
        WhatsApp Order
      </a>
    </div>
  );
}
