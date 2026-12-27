import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="overflow-hidden bg-[#111111] text-white">
      <div className="mx-auto max-w-[1440px] px-6 pt-20 pb-12 sm:px-10 lg:pt-24">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12 lg:gap-8">
          <div className="col-span-2 md:col-span-4 lg:pr-12">
            <p className="font-serif text-[26px] leading-snug text-white">
              Beauty, Backed by <span className="italic text-[#B4A3FF]">Science.</span>
            </p>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/60">
              Thoughtfully formulated skincare and modern cosmetics crafted for radiant,
              healthy-looking skin.
            </p>
            <Link
              to="/admin"
              className="mt-6 inline-block text-[11px] font-medium tracking-[0.14em] text-white/45 uppercase underline-offset-4 transition-colors hover:text-[#B4A3FF] hover:underline"
            >
              Admin Prototype
            </Link>
          </div>

          <div className="md:col-span-2">
            <h3 className="mb-5 font-sans text-[11px] font-medium tracking-[0.14em] text-white/45 uppercase">
              Shop
            </h3>
            <ul className="space-y-3 text-[13px] text-white/80">
              <li>
                <Link to="/shop" className="transition-colors hover:text-[#B4A3FF]">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/skincare" className="transition-colors hover:text-[#B4A3FF]">
                  Skincare
                </Link>
              </li>
              <li>
                <Link to="/cosmetics" className="transition-colors hover:text-[#B4A3FF]">
                  Cosmetics
                </Link>
              </li>
              <li>
                <Link to="/bestsellers" className="transition-colors hover:text-[#B4A3FF]">
                  Bestsellers
                </Link>
              </li>
              <li>
                <Link to="/shop?sort=newest" className="transition-colors hover:text-[#B4A3FF]">
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="mb-5 font-sans text-[11px] font-medium tracking-[0.14em] text-white/45 uppercase">
              Gleamine
            </h3>
            <ul className="space-y-3 text-[13px] text-white/80">
              <li>
                <Link to="/about" className="transition-colors hover:text-[#B4A3FF]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/founder" className="transition-colors hover:text-[#B4A3FF]">
                  Founder
                </Link>
              </li>
              <li>
                <Link to="/our-science" className="transition-colors hover:text-[#B4A3FF]">
                  Our Science
                </Link>
              </li>
              <li>
                <Link to="/policy/journal" className="transition-colors hover:text-[#B4A3FF]">
                  Brand Journal
                </Link>
              </li>
              <li>
                <Link to="/routine-finder" className="transition-colors hover:text-[#B4A3FF]">
                  Ritual Finder
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="mb-5 font-sans text-[11px] font-medium tracking-[0.14em] text-white/45 uppercase">
              Customer Care
            </h3>
            <ul className="space-y-3 text-[13px] text-white/80">
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#B4A3FF]">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/policy/delivery" className="transition-colors hover:text-[#B4A3FF]">
                  Delivery Policy
                </Link>
              </li>
              <li>
                <Link to="/policy/returns" className="transition-colors hover:text-[#B4A3FF]">
                  Return & Refund
                </Link>
              </li>
              <li>
                <Link to="/policy/privacy" className="transition-colors hover:text-[#B4A3FF]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/policy/terms" className="transition-colors hover:text-[#B4A3FF]">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="mb-5 font-sans text-[11px] font-medium tracking-[0.14em] text-white/45 uppercase">
              Social Media
            </h3>
            <ul className="space-y-3 text-[13px] text-white/80">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="transition-colors hover:text-[#B4A3FF]">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="transition-colors hover:text-[#B4A3FF]">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="transition-colors hover:text-[#B4A3FF]">
                  TikTok
                </a>
              </li>
              <li>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="transition-colors hover:text-[#B4A3FF]">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[12px] text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Gleamine.com. All rights reserved.</p>
          <p>Interactive prototype using browser local storage · Prices in BDT (৳)</p>
        </div>
      </div>

      {/* Full-width oversized footer wordmark */}
      <div className="px-2 pb-4 sm:px-4">
        <p
          aria-hidden="true"
          className="select-none text-center font-serif text-[19.5vw] font-normal leading-[0.8] tracking-[-0.04em] text-white"
        >
          gleam<span className="italic text-[#8064F5]">i</span>ne
        </p>
      </div>
    </footer>
  );
};
