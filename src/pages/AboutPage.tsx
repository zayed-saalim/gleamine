import React from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/assets';
import { MediaFrame } from '../components/MediaFrame';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-[1440px] px-6 pb-20 pt-14 sm:px-10 lg:pt-20">
        <p className="text-[11px] font-medium tracking-[0.2em] text-[#8064F5] uppercase">
          About Gleamine
        </p>
        <h1 className="mt-4 max-w-4xl font-serif text-[48px] font-normal leading-[1.02] tracking-[-0.02em] text-[#111111] sm:text-[68px]">
          The Art of <span className="italic">Radiant</span> Skin.
        </h1>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <MediaFrame
              src={ASSETS.editorialPortrait}
              alt="Gleamine beauty portrait"
              objectPosition="50% 18%"
              className="aspect-[3/4] w-full"
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-6 lg:pl-8">
            <p className="font-serif text-[28px] leading-snug text-[#111111] sm:text-[34px]">
              Modern cosmetics and skincare crafted with restraint, intention, and quiet luxury.
            </p>
            <p className="mt-6 text-[15px] leading-relaxed text-[#111111]/72">
              Gleamine.com brings together science-inspired daily skincare and soft-focus editorial
              color in one cohesive world. Every silhouette—from frosted lavender-tinted serum glass
              to mirror compacts in warm ivory—is conceived to feel timeless on your vanity and
              weightless on your skin.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#111111]/72">
              Our values center on clarity: honest product descriptions, considered textures tailored
              for comfortable daily layering, and a refined shopping experience free of visual noise.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/founder"
                className="inline-flex h-12 items-center bg-[#111111] px-8 text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8064F5]"
              >
                Meet the Founder
              </Link>
              <Link
                to="/shop"
                className="inline-flex h-12 items-center border border-[#111111]/30 px-8 text-[11px] font-medium tracking-[0.16em] text-[#111111] uppercase transition-colors hover:border-[#111111]"
              >
                Explore Collection
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
