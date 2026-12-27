import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export const FounderPage: React.FC = () => {
  const { siteContent } = useStore();

  return (
    <div className="bg-white pb-24 pt-14 lg:pt-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden bg-[#111111] p-10 text-white lg:sticky lg:top-28">
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#8064F5]/22 blur-3xl" />
              <p className="relative z-10 text-[11px] tracking-[0.2em] text-white/55 uppercase">
                Founder Portrait
              </p>
              <div className="relative z-10 my-auto">
                <p className="font-serif text-[96px] italic leading-none text-[#EAE5FF]/90">
                  SZ
                </p>
                <p className="mt-4 text-[12px] tracking-[0.14em] text-white/55 uppercase">
                  Editorial Portrait Placeholder
                </p>
                <p className="mt-2 max-w-xs text-[12px] leading-relaxed text-white/45">
                  Replace this portrait frame with an official studio photograph of{' '}
                  {siteContent.founderName} prior to launch.
                </p>
              </div>
              <div className="relative z-10 border-t border-white/15 pt-5">
                <p className="font-serif text-[30px] text-white">{siteContent.founderName}</p>
                <p className="text-[12px] tracking-[0.12em] text-[#B4A3FF] uppercase">
                  {siteContent.founderRole}
                </p>
              </div>
            </div>
          </div>

          {/* Story Column */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#8064F5] uppercase">
              {siteContent.founderName} · {siteContent.founderRole}
            </p>
            <h1 className="mt-4 font-serif text-[48px] font-normal leading-[1.02] tracking-[-0.02em] text-[#111111] sm:text-[64px]">
              {siteContent.founderHeadline}
            </h1>

            <div className="mt-8 border-y border-[#E8E7E5] py-7">
              <p className="text-[11px] font-medium tracking-[0.14em] text-[#111111]/45 uppercase">
                Brand Vision
              </p>
              <p className="mt-3 font-serif text-[26px] leading-snug text-[#111111] sm:text-[30px]">
                {siteContent.founderVision}
              </p>
            </div>

            <div className="mt-10 space-y-6 text-[16px] leading-[1.75] text-[#111111]/78">
              {siteContent.founderBio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-12 bg-[#EAE5FF] p-8 sm:p-10">
              <p className="font-serif text-[28px] italic leading-snug text-[#111111]">
                “{siteContent.founderQuote}”
              </p>
              <footer className="mt-4 text-[12px] font-medium tracking-[0.12em] text-[#684CE0] uppercase">
                — {siteContent.founderName}, {siteContent.founderRole}
              </footer>
            </blockquote>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex h-12 items-center bg-[#111111] px-8 text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8064F5]"
              >
                Explore the Collection
              </Link>
              <Link
                to="/admin"
                className="text-[12px] font-medium text-[#111111]/60 underline underline-offset-4 hover:text-[#8064F5]"
              >
                Edit this content in Admin Prototype
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
