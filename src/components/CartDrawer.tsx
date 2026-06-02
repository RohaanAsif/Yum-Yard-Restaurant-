import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [activeDiscount, setActiveDiscount] = useState<{ code: string; percent: number; value: number } | null>(null);
  const [promoMessage, setPromoMessage] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [deliveryProgress, setDeliveryProgress] = useState(0);

  const subtotal = useMemo(() => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0), [cartItems]);
  const discountAmount = useMemo(() => {
    if (!activeDiscount) return 0;
    return activeDiscount.percent > 0 ? subtotal * (activeDiscount.percent / 100) : activeDiscount.value;
  }, [subtotal, activeDiscount]);
  const grandTotal = Math.max(subtotal - discountAmount, 0);

  const deliveryTimeMinutes = useMemo(() => {
    const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    return Math.min(15 + Math.max(totalQuantity - 1, 0) * 2, 35);
  }, [cartItems]);

  const handleApplyPromo = (event: React.FormEvent) => {
    event.preventDefault();
    const formattedCode = promoCode.trim().toUpperCase();

    if (formattedCode === 'YUMYARD50') {
      setActiveDiscount({ code: 'YUMYARD50', percent: 50, value: 0 });
      setPromoMessage('YUMYARD50 applied.');
    } else if (formattedCode === 'FREEFRIES') {
      setActiveDiscount({ code: 'FREEFRIES', percent: 0, value: 3.99 });
      setPromoMessage('FREEFRIES applied.');
    } else {
      setPromoMessage('Try YUMYARD50 or FREEFRIES.');
    }

    setPromoCode('');
  };

  const handleCheckoutSubmit = () => {
    if (cartItems.length === 0) return;
    setIsCheckingOut(true);
    setDeliveryProgress(0);

    const timer = window.setInterval(() => {
      setDeliveryProgress((progress) => {
        if (progress >= 100) {
          window.clearInterval(timer);
          return 100;
        }
        return progress + 25;
      });
    }, 1200);
  };

  const handleResetCheckout = () => {
    onClearCart();
    setActiveDiscount(null);
    setPromoMessage('');
    setIsCheckingOut(false);
    setDeliveryProgress(0);
    onClose();
  };

  const statusText =
    deliveryProgress < 25
      ? 'Order received'
      : deliveryProgress < 50
      ? 'Burger on the griddle'
      : deliveryProgress < 75
      ? 'Sides and shakes packed'
      : deliveryProgress < 100
      ? 'Ready for handoff'
      : 'Order ready';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.56 }}
            exit={{ opacity: 0 }}
            onClick={isCheckingOut ? undefined : onClose}
            className="fixed inset-0 z-50 bg-black backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 230 }}
            className="fixed bottom-0 right-0 top-0 z-[55] flex w-full flex-col border-l border-white/10 bg-[#121211] shadow-2xl sm:max-w-md"
          >
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <div>
                <h3 className="font-display text-xl font-black text-white">Basket</h3>
                <p className="mt-1 text-xs font-semibold text-neutral-500">{cartItems.length} item types</p>
              </div>
              {!isCheckingOut && (
                <button
                  onClick={onClose}
                  className="rounded-full border border-white/10 px-4 py-2 text-xs font-black text-neutral-300 hover:bg-white/[0.06]"
                >
                  Close
                </button>
              )}
            </div>

            {!isCheckingOut ? (
              <>
                <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
                  {cartItems.length > 0 ? (
                    <div className="grid gap-4">
                      {cartItems.map((item) => (
                        <div key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                          <div className="flex gap-4">
                            {item.image && (
                              <img
                                src={item.image}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="h-16 w-16 rounded-xl object-cover"
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <h4 className="truncate text-sm font-black text-white">{item.name}</h4>
                              <p className="mt-1 text-sm font-black text-primary">${item.price.toFixed(2)}</p>
                              {item.customDetails && (
                                <p className="mt-1 truncate text-[11px] font-semibold text-neutral-500">
                                  {item.customDetails.join(', ')}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between">
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-xs font-black uppercase tracking-wide text-neutral-500 hover:text-rose-400"
                            >
                              Remove
                            </button>
                            <div className="flex items-center rounded-full border border-white/10 bg-black/20 p-1">
                              <button
                                onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                                className="h-8 w-8 rounded-full text-sm font-black text-white hover:bg-white/10"
                              >
                                -
                              </button>
                              <span className="w-8 text-center text-sm font-black text-white">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                                className="h-8 w-8 rounded-full text-sm font-black text-white hover:bg-white/10"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid h-full place-items-center py-20 text-center">
                      <div>
                        <h4 className="font-display text-2xl font-black text-white">Your basket is empty</h4>
                        <p className="mt-2 max-w-xs text-sm leading-6 text-neutral-400">
                          Add a burger, combo, side, or shake to start your order.
                        </p>
                        <button
                          onClick={onClose}
                          className="mt-5 rounded-full bg-primary px-5 py-3 text-sm font-black text-white"
                        >
                          Browse Menu
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {cartItems.length > 0 && (
                  <div className="border-t border-white/10 bg-[#171716] p-5">
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <input
                        value={promoCode}
                        onChange={(event) => setPromoCode(event.target.value)}
                        placeholder="Promo code"
                        className="min-w-0 flex-1 rounded-full border border-white/10 bg-black/25 px-4 py-3 text-xs font-bold uppercase text-white placeholder:text-neutral-500 focus:border-primary focus:outline-none"
                      />
                      <button className="rounded-full bg-white px-5 py-3 text-xs font-black text-neutral-950">Apply</button>
                    </form>
                    {promoMessage && <p className="mt-2 text-xs font-semibold text-neutral-400">{promoMessage}</p>}

                    <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm">
                      <div className="flex justify-between text-neutral-400">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      {activeDiscount && (
                        <div className="mt-2 flex justify-between text-green-400">
                          <span>Discount ({activeDiscount.code})</span>
                          <span>-${discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="mt-2 flex justify-between text-neutral-400">
                        <span>Delivery</span>
                        <span>Free</span>
                      </div>
                      <div className="mt-4 flex justify-between border-t border-white/10 pt-4 font-display text-xl font-black text-white">
                        <span>Total</span>
                        <span className="text-primary">${grandTotal.toFixed(2)}</span>
                      </div>
                      <p className="mt-2 text-xs font-semibold text-neutral-500">Estimated delivery: {deliveryTimeMinutes} minutes</p>
                    </div>

                    <button
                      onClick={handleCheckoutSubmit}
                      className="mt-4 w-full rounded-full bg-primary px-6 py-4 text-sm font-black text-white shadow-xl shadow-primary/15 hover:bg-primary-dark"
                    >
                      Confirm Order
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-1 flex-col justify-center p-8 text-center">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-primary">Order Status</p>
                <h3 className="mt-3 font-display text-3xl font-black text-white">{statusText}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-neutral-400">
                  Your YumYard order is moving through the kitchen. Keep your phone nearby for updates.
                </p>
                <div className="mt-8 h-3 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${deliveryProgress}%` }}
                    className="h-full rounded-full bg-green-500"
                  />
                </div>
                {deliveryProgress >= 100 && (
                  <button
                    onClick={handleResetCheckout}
                    className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-black text-neutral-950"
                  >
                    Start a New Order
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
