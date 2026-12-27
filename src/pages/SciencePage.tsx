import React from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/assets';
import { useStore } from '../context/StoreContext';
import { MediaFrame } from '../components/MediaFrame';

const PILLARS = [
  {
    number: '01',
    title: 'Thoughtful Formulation',
    body: 'Every formula begins with purposeful cosmetic ingredients selected for comfort, stability, and a refined skin-first feel rather than overcrowded ingredient lists.',
  },
  {
    number: '02',
    title: 'Texture Engineering',
    body: 'Designed for warm and humid climates, our serums, gels, and emulsions absorb cleanly—leaving soft luminosity without heaviness or stickiness.',
  },
  {
    number: '03',
    title: 'Daily Ritual Harmony',
    body: 'Skincare and cosmetics are developed alongside one another so serums sit smoothly beneath sunscreen, and complexion color melts gracefully into bare skin.',
  },
];

export const SciencePage: React.FC = () => {
  const { siteContent } = useStore();

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-6 pb-20 pt-14 sm:px-10 lg:pt-20">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#8064F5] uppercase">
              Our Science & Formulations
            </p>
            <h1 className="mt-4 font-serif text-[48px] font-normal leading-[1.0] tracking-[-0.025em] text-[#111111] sm:text-[66px]">
              {siteContent.scienceHeadline}
            </h1>
          </div>
          <p className="text-[15px] leading-relaxed text-[#111111]/70 lg:col-span-5">
            {siteContent.scienceSubtitle} We pair modern cosmetic science with understated editorial
            craftsmanship—without exaggerated claims or unnecessary complexity.
          </p>
        </div>

        <div className="mt-12">
          <MediaFrame
            src={ASSETS.scienceTextures}
            alt="Macro droplets of Gleamine hydrating serum beside lavender quartz prism"
            objectPosition="62% 62%"
            className="aspect-[16/8] w-full"
            imgClassName="scale-110"
          />
        </div>
      </section>

      {/* Pillars */}
      <section className="border-t border-[#E8E7E5] bg-[#F8F7F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {PILLARS.map((p) => (
              <div key={p.number} className="border-t border-[#111111]/20 pt-6">
                <span className="font-serif text-[28px] italic text-[#8064F5]">{p.number}</span>
                <h2 className="mt-3 font-serif text-[30px] leading-tight text-[#111111]">
                  {p.title}
                </h2>
                <p className="mt-4 text-[14px] leading-relaxed text-[#111111]/72">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredient Lexicon */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-[40px] leading-tight text-[#111111] sm:text-[50px]">
              Signature <span className="italic">Ingredients</span>
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-[#111111]/68">
              An overview of key cosmetic ingredients featured across the Gleamine debut collection.
              Provided for general transparency rather than medical guidance.
            </p>
            <div className="mt-8">
              <Link
                to="/routine-finder"
                className="inline-flex h-12 items-center bg-[#111111] px-8 text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8064F5]"
              >
                Find Your Ritual
              </Link>
            </div>
          </div>

          <div className="divide-y divide-[#E8E7E5] border-y border-[#E8E7E5] lg:col-span-7">
            {[
              { name: 'Niacinamide', note: 'Supports balanced tone, smoothness, and luminous clarity.' },
              { name: 'Hyaluronic Acid', note: 'Helps draw lightweight moisture for supple-feeling skin.' },
              { name: 'Ceramide Complex', note: 'Conditions and cushions the feel of the daily skin barrier.' },
              { name: 'Squalane', note: 'Provides a soft, silky veil without heaviness.' },
              { name: 'Panthenol (Vitamin B5)', note: 'Known for comforting and softening dry-feeling skin.' },
              { name: 'Jojoba Esters', note: 'Adds cushiony flexibility to soft-focus lip tints.' },
            ].map((ing) => (
              <div key={ing.name} className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-baseline">
                <h3 className="font-serif text-[26px] text-[#111111]">{ing.name}</h3>
                <p className="max-w-sm text-[13px] text-[#111111]/68">{ing.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
