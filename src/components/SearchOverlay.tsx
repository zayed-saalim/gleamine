import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../data/seed';
import { ProductArtwork } from './ProductArtwork';

const TRENDING = ['Radiance Serum', 'Velvet Lip Tint', 'Sunscreen', 'Barrier Cream', 'Lip Oil'];

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, products } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    if (isSearchOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }, [products, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#111111]/45 backdrop-blur-[2px]"
          onClick={() => setIsSearchOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-label="Search Gleamine"
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full border-b border-[#E8E7E5] bg-white px-6 py-8 sm:px-10"
          >
            <div className="mx-auto max-w-5xl">
              <form onSubmit={handleSubmit} className="flex items-center gap-4 border-b border-[#111111] pb-3.5">
                <Search className="h-5 w-5 text-[#111111]/55" strokeWidth={1.5} />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search serums, lip tints, moisturizers..."
                  className="flex-1 bg-transparent font-serif text-[26px] text-[#111111] placeholder:text-[#111111]/30 focus:outline-none sm:text-[32px]"
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className="flex h-10 w-10 items-center justify-center text-[#111111]/70 hover:text-[#111111]"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </form>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px]">
                <span className="text-[#111111]/45">Popular searches:</span>
                {TRENDING.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="text-[#111111]/75 underline-offset-4 transition-colors hover:text-[#8064F5] hover:underline"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <p className="mb-4 text-[11px] font-medium tracking-[0.14em] text-[#111111]/45 uppercase">
                  {query.trim() ? `Matches (${results.length})` : 'Curated Highlights'}
                </p>
                {results.length === 0 ? (
                  <p className="py-6 text-[14px] text-[#111111]/60">
                    No formulas matched “{query}”. Try searching for serum, cream, blush, or lip oil.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
                    {results.slice(0, 4).map((p) => (
                      <Link
                        key={p.id}
                        to={`/product/${p.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="group block"
                      >
                        <div className="aspect-[3/4] overflow-hidden bg-[#F8F7F5]">
                          <ProductArtwork
                            variant={p.artworkVariant}
                            name={p.name}
                            image={p.image}
                            accentHex={p.accentHex}
                            sizeLabel={p.size}
                          />
                        </div>
                        <p className="mt-2.5 font-serif text-[18px] text-[#111111] group-hover:text-[#8064F5]">
                          {p.name}
                        </p>
                        <p className="text-[12px] tabular-nums text-[#111111]/60">
                          {formatBDT(p.price)}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
