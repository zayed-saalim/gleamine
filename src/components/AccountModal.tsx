import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Package, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../data/seed';
import { ProductArtwork } from './ProductArtwork';

export const AccountModal: React.FC = () => {
  const {
    isAccountOpen,
    setIsAccountOpen,
    wishlist,
    products,
    orders,
    toggleWishlist,
    addToBag,
  } = useStore();
  const [tab, setTab] = useState<'wishlist' | 'orders'>('wishlist');

  const wishedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {isAccountOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#111111]/40 backdrop-blur-[2px]"
          onClick={() => setIsAccountOpen(false)}
        >
          <motion.aside
            role="dialog"
            aria-label="Account, Wishlist and Orders"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E8E7E5] px-6 py-5">
              <div>
                <h2 className="font-serif text-[26px] leading-none text-[#111111]">
                  My Gleamine
                </h2>
                <p className="mt-1 text-[11px] text-[#111111]/50">
                  Saved locally in your browser prototype
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAccountOpen(false)}
                aria-label="Close account panel"
                className="flex h-9 w-9 items-center justify-center text-[#111111]/70 hover:text-[#111111]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex border-b border-[#E8E7E5]">
              <button
                type="button"
                onClick={() => setTab('wishlist')}
                className={`flex flex-1 items-center justify-center gap-2 border-b-2 py-3.5 text-[12px] font-medium tracking-[0.1em] uppercase transition-colors ${
                  tab === 'wishlist'
                    ? 'border-[#8064F5] text-[#111111]'
                    : 'border-transparent text-[#111111]/50 hover:text-[#111111]'
                }`}
              >
                <Heart className="h-3.5 w-3.5" strokeWidth={1.5} />
                Wishlist ({wishedProducts.length})
              </button>
              <button
                type="button"
                onClick={() => setTab('orders')}
                className={`flex flex-1 items-center justify-center gap-2 border-b-2 py-3.5 text-[12px] font-medium tracking-[0.1em] uppercase transition-colors ${
                  tab === 'orders'
                    ? 'border-[#8064F5] text-[#111111]'
                    : 'border-transparent text-[#111111]/50 hover:text-[#111111]'
                }`}
              >
                <Package className="h-3.5 w-3.5" strokeWidth={1.5} />
                Orders ({orders.length})
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {tab === 'wishlist' ? (
                wishedProducts.length === 0 ? (
                  <div className="py-16 text-center">
                    <p className="font-serif text-[22px] text-[#111111]">No saved items yet</p>
                    <p className="mt-2 text-[13px] text-[#111111]/60">
                      Tap the heart on any formula to keep it close.
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#E8E7E5]">
                    {wishedProducts.map((p) => (
                      <li key={p.id} className="flex gap-4 py-4 first:pt-0">
                        <Link
                          to={`/product/${p.slug}`}
                          onClick={() => setIsAccountOpen(false)}
                          className="h-24 w-20 shrink-0 bg-[#F8F7F5]"
                        >
                          <ProductArtwork
                            variant={p.artworkVariant}
                            name={p.name}
                            image={p.image}
                            accentHex={p.accentHex}
                            sizeLabel={p.size}
                          />
                        </Link>
                        <div className="flex flex-1 flex-col">
                          <Link
                            to={`/product/${p.slug}`}
                            onClick={() => setIsAccountOpen(false)}
                            className="font-serif text-[18px] text-[#111111] hover:text-[#8064F5]"
                          >
                            {p.name}
                          </Link>
                          <p className="text-[12px] tabular-nums text-[#111111]/60">
                            {formatBDT(p.price)} · {p.size}
                          </p>
                          <div className="mt-auto flex items-center gap-4 pt-3">
                            <button
                              type="button"
                              onClick={() => {
                                addToBag(p, 1, undefined, true);
                                setIsAccountOpen(false);
                              }}
                              className="text-[11px] font-medium tracking-[0.1em] text-[#8064F5] uppercase hover:underline"
                            >
                              Move to Bag
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(p.id)}
                              className="text-[11px] text-[#111111]/45 hover:text-[#111111]"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="border-b border-[#E8E7E5] pb-4 last:border-b-0"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-[13px] font-semibold tabular-nums text-[#111111]">
                          {order.reference}
                        </p>
                        <span className="text-[11px] font-medium text-[#8064F5]">
                          {order.status}
                        </span>
                      </div>
                      <p className="mt-1 text-[12px] text-[#111111]/60">
                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}{' '}
                        · {order.items.reduce((s, i) => s + i.quantity, 0)} item(s) ·{' '}
                        <span className="tabular-nums font-medium text-[#111111]">
                          {formatBDT(order.total)}
                        </span>
                      </p>
                      <Link
                        to={`/order-confirmation/${order.reference}`}
                        onClick={() => setIsAccountOpen(false)}
                        className="mt-2 inline-block text-[11px] font-medium tracking-[0.1em] text-[#111111]/70 uppercase underline-offset-4 hover:text-[#8064F5] hover:underline"
                      >
                        View Receipt →
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-[#E8E7E5] bg-[#F8F7F5] px-6 py-4">
              <Link
                to="/admin"
                onClick={() => setIsAccountOpen(false)}
                className="block text-center text-[11px] font-medium tracking-[0.14em] text-[#111111]/75 uppercase hover:text-[#8064F5]"
              >
                Open Admin Dashboard Prototype →
              </Link>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
