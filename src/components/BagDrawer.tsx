import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../data/seed';
import { ProductArtwork } from './ProductArtwork';

export const BagDrawer: React.FC = () => {
  const {
    isBagOpen,
    setIsBagOpen,
    cart,
    subtotal,
    discount,
    deliveryCharge,
    total,
    remainingForFreeDelivery,
    freeDeliveryProgress,
    appliedCouponCode,
    applyCoupon,
    removeCoupon,
    updateCartQuantity,
    removeFromBag,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const navigate = useNavigate();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCouponInput('');
  };

  return (
    <AnimatePresence>
      {isBagOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#111111]/40 backdrop-blur-[2px]"
          onClick={() => setIsBagOpen(false)}
        >
          <motion.aside
            role="dialog"
            aria-label="Shopping Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E8E7E5] px-6 py-5">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-serif text-[26px] leading-none text-[#111111]">
                  Shopping Bag
                </h2>
                <span className="text-[12px] tabular-nums text-[#111111]/55">
                  ({cart.reduce((s, i) => s + i.quantity, 0)})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsBagOpen(false)}
                aria-label="Close shopping bag"
                className="flex h-9 w-9 items-center justify-center text-[#111111]/70 hover:text-[#111111]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Complimentary Delivery Progress */}
            <div className="border-b border-[#E8E7E5] bg-[#F8F7F5] px-6 py-3.5">
              <p className="text-[12px] text-[#111111]/80">
                {remainingForFreeDelivery > 0 ? (
                  <>
                    Add{' '}
                    <span className="font-semibold tabular-nums text-[#111111]">
                      {formatBDT(remainingForFreeDelivery)}
                    </span>{' '}
                    more for complimentary delivery
                  </>
                ) : (
                  <span className="font-medium text-[#8064F5]">
                    Your order qualifies for complimentary delivery.
                  </span>
                )}
              </p>
              <div className="mt-2 h-1 w-full overflow-hidden bg-[#E8E7E5]">
                <motion.div
                  initial={false}
                  animate={{ width: `${freeDeliveryProgress}%` }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-[#8064F5]"
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="mb-4 h-9 w-9 text-[#B8B8B8]" strokeWidth={1.1} />
                  <p className="font-serif text-[24px] text-[#111111]">Your bag is empty</p>
                  <p className="mt-2 max-w-xs text-[13px] text-[#111111]/60">
                    Explore Gleamine skincare and soft-focus cosmetics crafted for your daily
                    ritual.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setIsBagOpen(false)}
                    className="mt-6 bg-[#111111] px-7 py-3 text-[11px] font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#8064F5]"
                  >
                    Shop the Collection
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E8E7E5]">
                  {cart.map((item) => (
                    <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={() => setIsBagOpen(false)}
                        className="h-24 w-20 shrink-0 overflow-hidden bg-[#F8F7F5]"
                      >
                        <ProductArtwork
                          variant={item.artworkVariant}
                          name={item.name}
                          image={item.image}
                          accentHex={item.shadeHex || item.accentHex}
                          sizeLabel={item.size}
                        />
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              to={`/product/${item.slug}`}
                              onClick={() => setIsBagOpen(false)}
                              className="font-serif text-[18px] leading-snug text-[#111111] hover:text-[#8064F5]"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-0.5 text-[11px] text-[#111111]/55">
                              {item.size}
                              {item.shadeName ? ` · ${item.shadeName}` : ''}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromBag(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#111111]/40 transition-colors hover:text-[#111111]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="inline-flex items-center border border-[#E8E7E5]">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center text-[#111111]/70 hover:text-[#111111]"
                            >
                              <Minus className="h-3 w-3" strokeWidth={1.5} />
                            </button>
                            <span className="w-7 text-center text-[12px] font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.key, 1)}
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center text-[#111111]/70 hover:text-[#111111]"
                            >
                              <Plus className="h-3 w-3" strokeWidth={1.5} />
                            </button>
                          </div>
                          <span className="text-[13px] font-medium tabular-nums text-[#111111]">
                            {formatBDT(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals & Checkout */}
            {cart.length > 0 && (
              <div className="border-t border-[#E8E7E5] bg-white px-6 py-5">
                {/* Promo Code */}
                <form onSubmit={handleApplyCoupon} className="mb-4">
                  {appliedCouponCode ? (
                    <div className="flex items-center justify-between border border-[#EAE5FF] bg-[#F8F6FF] px-3 py-2 text-[12px]">
                      <span>
                        Promo applied: <strong className="font-semibold">{appliedCouponCode}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          removeCoupon();
                          setCouponMsg(null);
                        }}
                        className="text-[11px] font-medium text-[#8064F5] hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Promo code (try GLEAMINE10)"
                        className="flex-1 border border-[#E8E7E5] px-3 py-2 text-[12px] text-[#111111] placeholder:text-[#111111]/40 focus:border-[#8064F5]"
                      />
                      <button
                        type="submit"
                        className="border border-[#111111] px-4 py-2 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors hover:bg-[#111111] hover:text-white"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                  {couponMsg && (
                    <p
                      className={`mt-1.5 text-[11px] ${
                        couponMsg.ok ? 'text-[#8064F5]' : 'text-[#A63A3A]'
                      }`}
                    >
                      {couponMsg.text}
                    </p>
                  )}
                </form>

                <dl className="space-y-1.5 text-[13px] tabular-nums">
                  <div className="flex justify-between text-[#111111]/70">
                    <dt>Subtotal</dt>
                    <dd>{formatBDT(subtotal)}</dd>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#8064F5]">
                      <dt>Discount</dt>
                      <dd>-{formatBDT(discount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-[#111111]/70">
                    <dt>Delivery</dt>
                    <dd>{deliveryCharge === 0 ? 'Complimentary' : formatBDT(deliveryCharge)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-[#E8E7E5] pt-2.5 text-[15px] font-semibold text-[#111111]">
                    <dt>Total</dt>
                    <dd>{formatBDT(total)}</dd>
                  </div>
                </dl>

                <div className="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsBagOpen(false);
                      navigate('/checkout');
                    }}
                    className="h-12 w-full bg-[#111111] text-[12px] font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#8064F5]"
                  >
                    Proceed to Checkout
                  </button>
                  <Link
                    to="/bag"
                    onClick={() => setIsBagOpen(false)}
                    className="py-1.5 text-center text-[11px] font-medium tracking-[0.1em] text-[#111111]/65 uppercase hover:text-[#111111]"
                  >
                    View Full Shopping Bag
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
