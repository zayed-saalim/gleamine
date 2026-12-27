import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ASSETS } from '../data/assets';
import { MediaFrame } from './MediaFrame';
import { AnnouncementBar } from './AnnouncementBar';

const NAV_LINKS = [
  { label: 'Shop', to: '/shop', megaKey: 'shop' },
  { label: 'Bestsellers', to: '/bestsellers', megaKey: null },
  { label: 'Skincare', to: '/skincare', megaKey: 'skincare' },
  { label: 'Cosmetics', to: '/cosmetics', megaKey: 'cosmetics' },
  { label: 'Our Science', to: '/our-science', megaKey: null },
  { label: 'About Us', to: '/about', megaKey: null },
] as const;

export const Header: React.FC = () => {
  const { bagCount, wishlist, setIsBagOpen, setIsSearchOpen, setIsAccountOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setActiveMega(null);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const megaContent = {
    shop: {
      title: 'The Full Collection',
      links: [
        { label: 'All Products', to: '/shop' },
        { label: 'Bestsellers', to: '/bestsellers' },
        { label: 'Skincare Rituals', to: '/skincare' },
        { label: 'Modern Cosmetics', to: '/cosmetics' },
        { label: 'Beauty Ritual Finder', to: '/routine-finder' },
      ],
      image: ASSETS.serumProduct,
      caption: 'Radiance Serum — Signature Edit',
      ctaTo: '/product/gleamine-radiance-serum',
    },
    skincare: {
      title: 'Skincare by Step',
      links: [
        { label: 'Serums & Essences', to: '/shop?category=Serums' },
        { label: 'Moisturizers & Masks', to: '/shop?category=Moisturizers' },
        { label: 'Daily Sunscreen', to: '/shop?category=Sunscreen' },
        { label: 'Cleansers & Toners', to: '/shop?category=Face%20Cleansers' },
        { label: 'Find Your Routine', to: '/routine-finder' },
      ],
      image: ASSETS.creamProduct,
      caption: 'Barrier Cream — Everyday Calm',
      ctaTo: '/product/gleamine-barrier-cream',
    },
    cosmetics: {
      title: 'Editorial Color',
      links: [
        { label: 'Velvet Lip Tint', to: '/product/gleamine-velvet-lip-tint' },
        { label: 'Radiance Blush', to: '/product/gleamine-radiance-blush' },
        { label: 'Glow Foundation', to: '/product/gleamine-glow-foundation' },
        { label: 'Botanical Lip Oil', to: '/product/gleamine-lip-oil' },
        { label: 'Shop All Cosmetics', to: '/cosmetics' },
      ],
      image: ASSETS.cosmeticsProduct,
      caption: 'Soft-Focus Shades & Sheer Oils',
      ctaTo: '/cosmetics',
    },
  } as const;

  const currentMega = activeMega ? megaContent[activeMega as keyof typeof megaContent] : null;

  return (
    <div
      className="sticky top-0 z-40 w-full"
      onMouseLeave={() => setActiveMega(null)}
    >
      <AnnouncementBar />
      <header
        className={`relative border-b transition-colors duration-300 ${
          scrolled
            ? 'border-[#E8E7E5] bg-white/95 backdrop-blur-md'
            : 'border-[#E8E7E5] bg-white'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:h-[68px] lg:px-10">
          {/* Left: Desktop Navigation / Mobile Menu Trigger */}
          <div className="flex flex-1 items-center gap-5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-start text-[#111111] lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-5 lg:flex xl:gap-7"
            >
              {NAV_LINKS.map((item) => {
                const isActive =
                  location.pathname === item.to ||
                  (item.to === '/shop' && location.pathname === '/shop');
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onMouseEnter={() => setActiveMega(item.megaKey)}
                    className={`group relative whitespace-nowrap shrink-0 py-1 text-[12px] font-medium tracking-[0.06em] transition-colors ${
                      isActive ? 'text-[#111111]' : 'text-[#111111]/70 hover:text-[#111111]'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-0 h-[1px] bg-[#8064F5] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center: Minimalist Luxury Wordmark */}
          <Link
            to="/"
            className="shrink-0 whitespace-nowrap font-serif text-[28px] font-normal leading-none tracking-[-0.02em] text-[#111111] sm:text-[32px]"
            aria-label="Gleamine home"
          >
            gleam<span className="italic text-[#8064F5]">i</span>ne
          </Link>

          {/* Right: Functional Utility Actions */}
          <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2 lg:gap-4">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center text-[#111111]/80 transition-colors hover:text-[#8064F5]"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setIsAccountOpen(true)}
              aria-label="Open wishlist"
              className="relative hidden h-10 w-10 items-center justify-center text-[#111111]/80 transition-colors hover:text-[#8064F5] sm:flex"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="ml-0.5 text-[10px] font-medium tabular-nums text-[#8064F5]">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsAccountOpen(true)}
              aria-label="Account and orders"
              className="hidden h-10 w-10 items-center justify-center text-[#111111]/80 transition-colors hover:text-[#8064F5] sm:flex"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label={`Shopping bag with ${bagCount} items`}
              className="flex h-10 items-center gap-1.5 whitespace-nowrap px-2 text-[#111111] transition-colors hover:text-[#8064F5]"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              <span className="text-[12px] font-medium tabular-nums">({bagCount})</span>
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        <AnimatePresence>
          {currentMega && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 right-0 top-full hidden border-b border-[#E8E7E5] bg-white lg:block"
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-10 px-10 py-10">
                <div className="col-span-4">
                  <p className="mb-5 text-[11px] font-medium tracking-[0.14em] text-[#111111]/50 uppercase">
                    {currentMega.title}
                  </p>
                  <ul className="space-y-3">
                    {currentMega.links.map((l) => (
                      <li key={l.label}>
                        <Link
                          to={l.to}
                          onClick={() => setActiveMega(null)}
                          className="font-serif text-[22px] text-[#111111] transition-colors hover:text-[#8064F5]"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-span-4 flex flex-col justify-between border-l border-[#E8E7E5] pl-10">
                  <div>
                    <p className="mb-3 text-[11px] font-medium tracking-[0.14em] text-[#111111]/50 uppercase">
                      Editorial Spotlight
                    </p>
                    <p className="max-w-xs text-[14px] leading-relaxed text-[#111111]/70">
                      Minimalist textures designed to layer gracefully from morning cleanse to
                      soft-focus velvet color.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Link
                      to="/founder"
                      onClick={() => setActiveMega(null)}
                      className="text-[12px] font-medium tracking-[0.06em] text-[#111111]/75 underline-offset-4 hover:text-[#8064F5] hover:underline"
                    >
                      Meet Founder Saalim Zayed
                    </Link>
                    <Link
                      to="/routine-finder"
                      onClick={() => setActiveMega(null)}
                      className="text-[12px] font-medium tracking-[0.06em] text-[#111111]/75 underline-offset-4 hover:text-[#8064F5] hover:underline"
                    >
                      Take the Ritual Finder
                    </Link>
                  </div>
                </div>

                <div className="col-span-4">
                  <Link
                    to={currentMega.ctaTo}
                    onClick={() => setActiveMega(null)}
                    className="group block"
                  >
                    <MediaFrame
                      src={currentMega.image}
                      alt={currentMega.caption}
                      className="aspect-[16/10] w-full"
                      imgClassName="transition-transform duration-700 group-hover:scale-105"
                    />
                    <p className="mt-3 text-[12px] font-medium tracking-[0.04em] text-[#111111]/75 group-hover:text-[#8064F5]">
                      {currentMega.caption} →
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#111111]/40 backdrop-blur-[2px] lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-[84%] max-w-sm flex-col bg-white p-6"
            >
              <div className="flex items-center justify-between border-b border-[#E8E7E5] pb-5">
                <span className="font-serif text-[28px] leading-none text-[#111111]">
                  gleam<span className="italic text-[#8064F5]">i</span>ne
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center text-[#111111]"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="border-b border-[#F2F1EF] py-3.5 font-serif text-[26px] text-[#111111] transition-colors hover:text-[#8064F5]"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/routine-finder"
                  className="border-b border-[#F2F1EF] py-3.5 font-serif text-[26px] text-[#111111] transition-colors hover:text-[#8064F5]"
                >
                  Ritual Finder
                </Link>
                <Link
                  to="/founder"
                  className="border-b border-[#F2F1EF] py-3.5 font-serif text-[26px] text-[#111111] transition-colors hover:text-[#8064F5]"
                >
                  Founder
                </Link>
              </nav>

              <div className="mt-auto space-y-3 border-t border-[#E8E7E5] pt-5 text-[13px]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setIsAccountOpen(true);
                  }}
                  className="flex w-full items-center gap-2 py-2 text-left text-[#111111]/80"
                >
                  <Heart className="h-4 w-4" strokeWidth={1.5} />
                  Wishlist ({wishlist.length}) & Orders
                </button>
                <Link
                  to="/admin"
                  className="block py-1 text-[12px] tracking-[0.06em] text-[#111111]/50 hover:text-[#8064F5]"
                >
                  Admin Prototype →
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
