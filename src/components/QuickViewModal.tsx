import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Minus, Plus, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../data/seed';
import { ProductArtwork } from './ProductArtwork';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToBag,
    toggleWishlist,
    isWishlisted,
  } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedShadeId, setSelectedShadeId] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (quickViewProduct) {
      setQuantity(1);
      setSelectedShadeId(quickViewProduct.shades?.find((s) => s.inStock)?.id);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    if (quickViewProduct) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewProduct, setQuickViewProduct]);

  const selectedShade = quickViewProduct?.shades?.find((s) => s.id === selectedShadeId);

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/45 p-4 backdrop-blur-[2px]"
          onClick={() => setQuickViewProduct(null)}
        >
          <motion.div
            role="dialog"
            aria-label={quickViewProduct.name}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden bg-white md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#111111] hover:text-[#8064F5]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <div className="aspect-[4/5] w-full bg-[#F8F7F5] md:aspect-auto md:min-h-[460px]">
              <ProductArtwork
                variant={quickViewProduct.artworkVariant}
                name={quickViewProduct.name}
                image={quickViewProduct.image}
                accentHex={selectedShade?.hex || quickViewProduct.accentHex}
                sizeLabel={quickViewProduct.size}
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-9">
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] text-[#111111]/50 uppercase">
                  {quickViewProduct.category} · {quickViewProduct.size}
                </p>
                <h2 className="mt-2 font-serif text-[32px] leading-tight text-[#111111]">
                  {quickViewProduct.name}
                </h2>
                <div className="mt-3 flex items-baseline gap-2.5 tabular-nums">
                  <span className="text-[17px] font-medium text-[#111111]">
                    {formatBDT(quickViewProduct.price)}
                  </span>
                  {quickViewProduct.originalPrice && (
                    <span className="text-[14px] text-[#111111]/40 line-through">
                      {formatBDT(quickViewProduct.originalPrice)}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-[13px] leading-relaxed text-[#111111]/70">
                  {quickViewProduct.shortDescription}
                </p>

                {quickViewProduct.shades && quickViewProduct.shades.length > 0 && (
                  <div className="mt-6">
                    <p className="mb-2.5 text-[11px] font-medium tracking-[0.1em] text-[#111111]/60 uppercase">
                      Shade:{' '}
                      <span className="normal-case tracking-normal text-[#111111]">
                        {selectedShade?.name}
                      </span>
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {quickViewProduct.shades.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          disabled={!s.inStock}
                          onClick={() => setSelectedShadeId(s.id)}
                          aria-label={`Select shade ${s.name}`}
                          className={`h-7 w-7 rounded-full transition-transform ${
                            s.id === selectedShadeId
                              ? 'ring-1 ring-[#111111] ring-offset-2 scale-105'
                              : 'hover:scale-105'
                          } ${!s.inStock ? 'opacity-30' : ''}`}
                          style={{ backgroundColor: s.hex }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                <p className="mt-5 text-[12px] text-[#111111]/55">
                  {quickViewProduct.stock > 0
                    ? `In stock (${quickViewProduct.stock} available in demo inventory)`
                    : 'Currently out of stock'}
                </p>
              </div>

              <div className="mt-7 space-y-3">
                <div className="flex gap-2.5">
                  <div className="inline-flex h-12 items-center border border-[#E8E7E5]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="flex h-full w-10 items-center justify-center text-[#111111]"
                    >
                      <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                    <span className="w-8 text-center text-[13px] tabular-nums">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(quickViewProduct.stock || 1, q + 1))}
                      aria-label="Increase quantity"
                      className="flex h-full w-10 items-center justify-center text-[#111111]"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={quickViewProduct.stock <= 0}
                    onClick={() => {
                      addToBag(quickViewProduct, quantity, selectedShade, true);
                      setQuickViewProduct(null);
                    }}
                    className="h-12 flex-1 bg-[#111111] text-[11px] font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#8064F5] disabled:bg-[#B8B8B8]"
                  >
                    Add to Bag
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(quickViewProduct.id)}
                    aria-label="Toggle wishlist"
                    className="flex h-12 w-12 items-center justify-center border border-[#E8E7E5] text-[#111111] transition-colors hover:border-[#8064F5] hover:text-[#8064F5]"
                  >
                    <Heart
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      fill={isWishlisted(quickViewProduct.id) ? '#8064F5' : 'none'}
                      color={isWishlisted(quickViewProduct.id) ? '#8064F5' : 'currentColor'}
                    />
                  </button>
                </div>

                <Link
                  to={`/product/${quickViewProduct.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="block pt-1 text-center text-[11px] font-medium tracking-[0.12em] text-[#111111]/70 uppercase underline-offset-4 hover:text-[#8064F5] hover:underline"
                >
                  View Full Product Details →
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
