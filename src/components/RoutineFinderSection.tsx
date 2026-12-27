import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SkinGoal, SkinType } from '../types';
import { useStore } from '../context/StoreContext';
import { ASSETS } from '../data/assets';
import { formatBDT } from '../data/seed';
import { MediaFrame } from './MediaFrame';
import { ProductArtwork } from './ProductArtwork';

const SKIN_TYPES: SkinType[] = ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'];

const SKIN_GOALS: SkinGoal[] = [
  'Hydration',
  'Radiance',
  'Uneven Skin Tone',
  'Oil Control',
  'Skin Barrier Support',
];

interface RoutineFinderSectionProps {
  standalone?: boolean;
}

export const RoutineFinderSection: React.FC<RoutineFinderSectionProps> = ({
  standalone = false,
}) => {
  const { products, addToBag } = useStore();
  const [skinType, setSkinType] = useState<SkinType>('Combination');
  const [selectedGoals, setSelectedGoals] = useState<SkinGoal[]>(['Hydration', 'Radiance']);

  const toggleGoal = (goal: SkinGoal) => {
    setSelectedGoals((prev) =>
      prev.includes(goal)
        ? prev.length > 1
          ? prev.filter((g) => g !== goal)
          : prev
        : [...prev, goal]
    );
  };

  const recommendations = useMemo(() => {
    const scored = products
      .filter((p) => p.department === 'Skincare')
      .map((p) => {
        const typeMatch = p.skinTypes.includes(skinType) ? 3 : 0;
        const goalMatches = p.goals.filter((g) => selectedGoals.includes(g)).length * 2;
        return { product: p, score: typeMatch + goalMatches };
      })
      .sort((a, b) => b.score - a.score);
    return scored.slice(0, 3).map((item) => item.product);
  }, [products, skinType, selectedGoals]);

  return (
    <section
      className={`bg-[#F8F7F5] ${standalone ? 'py-16 lg:py-24' : 'py-24 lg:py-32'}`}
      aria-labelledby="routine-finder-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Interactive Controls */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-[11px] font-medium tracking-[0.16em] text-[#8064F5] uppercase">
                Guided Ritual Selector
              </p>
              <h2
                id="routine-finder-heading"
                className="mt-3 font-serif text-[42px] font-normal leading-[1.04] tracking-[-0.02em] text-[#111111] sm:text-[54px]"
              >
                Find Your <span className="italic">Beauty Ritual.</span>
              </h2>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-[#111111]/65">
                Choose your skin profile and preferred focus to preview a curated cosmetic pairing
                from the Gleamine collection.
              </p>

              {/* Step 1: Skin Type */}
              <div className="mt-10">
                <p className="mb-3 text-[11px] font-medium tracking-[0.14em] text-[#111111]/55 uppercase">
                  01. Skin Type
                </p>
                <div className="flex flex-wrap gap-2">
                  {SKIN_TYPES.map((type) => {
                    const active = skinType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSkinType(type)}
                        className={`whitespace-nowrap px-4 py-2.5 text-[12px] font-medium transition-colors ${
                          active
                            ? 'bg-[#111111] text-white'
                            : 'border border-[#DCDAD6] bg-white text-[#111111]/80 hover:border-[#8064F5] hover:text-[#111111]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Skincare Goals */}
              <div className="mt-8">
                <p className="mb-3 text-[11px] font-medium tracking-[0.14em] text-[#111111]/55 uppercase">
                  02. Skincare Goals (select one or more)
                </p>
                <div className="flex flex-wrap gap-2">
                  {SKIN_GOALS.map((goal) => {
                    const active = selectedGoals.includes(goal);
                    return (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => toggleGoal(goal)}
                        className={`whitespace-nowrap px-4 py-2.5 text-[12px] font-medium transition-colors ${
                          active
                            ? 'bg-[#8064F5] text-white'
                            : 'border border-[#DCDAD6] bg-white text-[#111111]/80 hover:border-[#8064F5] hover:text-[#111111]'
                        }`}
                      >
                        {goal}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Recommended 3-Step Edit */}
            <div className="mt-12 border-t border-[#E0DDD8] pt-8">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[12px] font-medium text-[#111111]">
                  Suggested Cosmetic Edit for{' '}
                  <span className="text-[#8064F5]">{skinType}</span> Skin
                </p>
                <p className="text-[11px] text-[#111111]/50">
                  Cosmetic recommendation tool — not a medical diagnosis
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {recommendations.map((product, i) => (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="group flex flex-col bg-white p-3"
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      className="aspect-[4/5] w-full overflow-hidden bg-[#F8F7F5]"
                    >
                      <ProductArtwork
                        variant={product.artworkVariant}
                        name={product.name}
                        image={product.image}
                        accentHex={product.accentHex}
                        sizeLabel={product.size}
                      />
                    </Link>
                    <p className="mt-3 text-[10px] font-medium tracking-[0.12em] text-[#8064F5] uppercase">
                      Step 0{i + 1} · {product.category}
                    </p>
                    <Link
                      to={`/product/${product.slug}`}
                      className="mt-0.5 font-serif text-[18px] leading-snug text-[#111111] hover:text-[#8064F5]"
                    >
                      {product.name}
                    </Link>
                    <div className="mt-auto flex items-center justify-between pt-2.5">
                      <span className="text-[12px] font-medium tabular-nums text-[#111111]">
                        {formatBDT(product.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => addToBag(product, 1, undefined, true)}
                        className="text-[11px] font-medium tracking-[0.08em] text-[#111111] underline underline-offset-4 hover:text-[#8064F5]"
                      >
                        Add
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Editorial Model Portrait */}
          <div className="relative min-h-[420px] lg:col-span-5">
            <MediaFrame
              src={ASSETS.editorialPortrait}
              alt="Gleamine skincare ritual portrait"
              objectPosition="50% 20%"
              className="h-full w-full"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white/92 p-5 backdrop-blur-sm">
              <p className="font-serif text-[20px] italic leading-snug text-[#111111]">
                “Consistency feels effortless when every texture belongs together.”
              </p>
              <p className="mt-2 text-[11px] tracking-[0.1em] text-[#111111]/55 uppercase">
                Curated for {selectedGoals.slice(0, 2).join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
