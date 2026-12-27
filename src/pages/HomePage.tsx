import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Star,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ASSETS } from '../data/assets';
import { INITIAL_REVIEWS } from '../data/seed';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';
import { RoutineFinderSection } from '../components/RoutineFinderSection';

const EASE = [0.16, 1, 0.3, 1] as const;

export const HomePage: React.FC = () => {
  const { products, categories, siteContent, showToast } = useStore();
  const [productFilter, setProductFilter] = useState<
    'All' | 'Skincare' | 'Cosmetics' | 'Bestsellers'
  >('All');
  const [reviewIndex, setReviewIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const catScrollRef = useRef<HTMLDivElement>(null);

  const displayedProducts = useMemo(() => {
    let list = products;
    if (productFilter === 'Skincare') list = products.filter((p) => p.department === 'Skincare');
    else if (productFilter === 'Cosmetics')
      list = products.filter((p) => p.department === 'Cosmetics');
    else if (productFilter === 'Bestsellers')
      list = products.filter((p) => p.badge === 'Bestseller');
    return list.slice(0, 8);
  }, [products, productFilter]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address.');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Welcome to the Gleamine Circle (demo subscription).');
  };

  const scrollCategories = (dir: 'prev' | 'next') => {
    const el = catScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'next' ? 420 : -420, behavior: 'smooth' });
  };

  const visibleReviews = [
    INITIAL_REVIEWS[reviewIndex % INITIAL_REVIEWS.length],
    INITIAL_REVIEWS[(reviewIndex + 1) % INITIAL_REVIEWS.length],
    INITIAL_REVIEWS[(reviewIndex + 2) % INITIAL_REVIEWS.length],
  ];

  return (
    <div className="bg-white text-[#111111]">
      {/* 1. CINEMATIC FULL-WIDTH HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[78vh] w-full overflow-hidden bg-[#ECEFF3] lg:min-h-[86vh]"
      >
        <motion.div
          style={{ y: heroImageY }}
          className="absolute inset-0 h-[112%] w-full"
        >
          <img
            src={ASSETS.heroCampaign}
            alt="Gleamine beauty campaign portrait bathed in morning sunlight with white jasmine and iris blossoms"
            referrerPolicy="no-referrer"
            className="h-full w-full scale-[1.12] object-cover object-[64%_14%]"
          />
          {/* Subtle directional scrim for crisp left-column typography */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F6F9]/88 via-[#F4F6F9]/48 to-transparent lg:from-[#F4F6F9]/82 lg:via-[#F4F6F9]/34" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white/50 to-transparent" />
        </motion.div>

        <motion.div
          style={{ opacity: heroTextOpacity }}
          className="relative z-10 mx-auto flex min-h-[78vh] max-w-[1440px] flex-col justify-end px-6 pb-16 pt-28 sm:px-10 md:justify-center md:pb-20 lg:min-h-[86vh]"
        >
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="text-[11px] font-medium tracking-[0.22em] text-[#111111]/75 uppercase"
            >
              {siteContent.heroEyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
              className="mt-4 font-serif text-[52px] font-normal leading-[0.98] tracking-[-0.025em] text-[#111111] sm:text-[68px] lg:text-[82px]"
            >
              {siteContent.heroHeadlineLine1}
              <br />
              <span className="italic text-[#111111]">{siteContent.heroHeadlineItalic}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: EASE }}
              className="mt-6 max-w-md text-[15px] leading-relaxed text-[#111111]/80"
            >
              {siteContent.heroSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.34, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/shop"
                className="inline-flex h-12 items-center justify-center bg-[#111111] px-8 text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8064F5]"
              >
                Shop the Collection
              </Link>
              <Link
                to="/our-science"
                className="inline-flex h-12 items-center justify-center border border-[#111111]/35 bg-white/75 px-8 text-[11px] font-medium tracking-[0.16em] text-[#111111] uppercase backdrop-blur-sm transition-colors hover:border-[#8064F5] hover:text-[#8064F5]"
              >
                Explore Our Science
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Quiet Floating Editorial Product Callout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
          className="absolute bottom-8 right-10 z-10 hidden w-64 bg-white/90 p-3 backdrop-blur-md lg:block"
        >
          <Link to="/product/gleamine-radiance-serum" className="group flex items-center gap-3.5">
            <MediaFrame
              src={ASSETS.serumProduct}
              alt="Gleamine Radiance Serum"
              className="h-20 w-16 shrink-0"
              imgClassName="transition-transform duration-500 group-hover:scale-105"
            />
            <div>
              <p className="text-[10px] font-medium tracking-[0.14em] text-[#8064F5] uppercase">
                Signature Edit
              </p>
              <p className="mt-0.5 font-serif text-[18px] leading-tight text-[#111111] group-hover:text-[#8064F5]">
                Radiance Serum
              </p>
              <p className="mt-1 text-[11px] text-[#111111]/60">Shop Now →</p>
            </div>
          </Link>
        </motion.div>
      </section>

      {/* 2. BEAUTY INTELLIGENCE SPLIT-SCREEN */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:py-32">
        <div className="grid grid-cols-1 items-stretch gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <p className="text-[11px] font-medium tracking-[0.18em] text-[#8064F5] uppercase">
                Editorial Philosophy
              </p>
              <h2 className="mt-5 font-serif text-[48px] font-normal leading-[0.96] tracking-[-0.02em] text-[#111111] sm:text-[64px] lg:text-[72px]">
                BEAUTY.
                <br />
                BACKED BY
                <br />
                <span className="italic">INTELLIGENCE.</span>
              </h2>
              <p className="mt-7 max-w-sm text-[15px] leading-relaxed text-[#111111]/70">
                Where advanced skincare meets the artistry of beauty.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/skincare"
                  className="inline-flex h-11 items-center bg-[#8064F5] px-7 text-[11px] font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#684CE0]"
                >
                  Explore Skincare
                </Link>
                <Link
                  to="/shop"
                  className="inline-flex h-11 items-center border border-[#111111]/25 px-7 text-[11px] font-medium tracking-[0.14em] text-[#111111] uppercase transition-colors hover:border-[#111111]"
                >
                  Browse Products
                </Link>
              </div>
            </motion.div>

            {/* Refined Brand Statement Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
              className="mt-14 border-t border-[#E8E7E5] pt-7"
            >
              <p className="text-[14px] leading-relaxed text-[#111111]/72">
                {siteContent.brandStatement}
              </p>
            </motion.div>
          </div>

          {/* Right Overlapping Portrait & Texture Composition */}
          <div className="relative lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: EASE }}
              className="grid grid-cols-12 gap-5"
            >
              <div className="col-span-12 sm:col-span-9 sm:col-start-4">
                <MediaFrame
                  src={ASSETS.editorialPortrait}
                  alt="Adult woman with luminous bare-faced skin in calm directional studio light"
                  objectPosition="50% 18%"
                  className="aspect-[3/4] w-full"
                />
              </div>

              {/* Smaller Overlapping Editorial Detail */}
              <div className="col-span-10 -mt-16 sm:col-span-5 sm:col-start-1 sm:-mt-44">
                <div className="bg-white p-2.5 shadow-[0_24px_60px_-24px_rgba(17,17,17,0.18)]">
                  <MediaFrame
                    src={ASSETS.scienceTextures}
                    alt="Macro skincare serum droplet and silky cream texture beside lavender quartz"
                    objectPosition="62% 62%"
                    className="aspect-[4/3] w-full"
                    imgClassName="scale-115"
                  />
                  <div className="bg-[#F8F7F5] px-4 py-3.5">
                    <p className="font-serif text-[17px] italic text-[#111111]">
                      The Art of Radiant Skin
                    </p>
                    <p className="mt-1 text-[11px] tracking-[0.06em] text-[#111111]/55">
                      Thoughtful textures · Calm daily rituals
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="mx-auto max-w-[1440px] border-t border-[#E8E7E5] px-6 py-20 sm:px-10 lg:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#8064F5] uppercase">
              Featured Collection
            </p>
            <h2 className="mt-2.5 font-serif text-[38px] font-normal leading-[1.06] tracking-[-0.02em] text-[#111111] sm:text-[50px]">
              Chosen for Beauty. <span className="italic">Crafted for Results.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 border-b border-[#E8E7E5]">
            {(['All', 'Skincare', 'Cosmetics', 'Bestsellers'] as const).map((tab) => {
              const active = productFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setProductFilter(tab)}
                  className={`relative whitespace-nowrap px-3.5 py-2.5 text-[12px] font-medium tracking-[0.06em] transition-colors ${
                    active ? 'text-[#111111]' : 'text-[#111111]/50 hover:text-[#111111]'
                  }`}
                >
                  {tab}
                  {active && (
                    <motion.span
                      layoutId="home-product-tab"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#8064F5]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/shop"
            className="inline-flex h-12 items-center gap-2 border border-[#111111] px-9 text-[11px] font-medium tracking-[0.16em] text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-white"
          >
            View All {products.length} Products
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      {/* 4. SHOP BY CATEGORY (Editorial Horizontal Gallery) */}
      <section className="overflow-hidden border-t border-[#E8E7E5] bg-white py-20 lg:py-28">
        <div className="mx-auto flex max-w-[1440px] items-end justify-between px-6 sm:px-10">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#111111]/50 uppercase">
              Curated Departments
            </p>
            <h2 className="mt-2 font-serif text-[38px] font-normal leading-tight text-[#111111] sm:text-[48px]">
              Shop by <span className="italic">Category</span>
            </h2>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollCategories('prev')}
              aria-label="Scroll categories left"
              className="flex h-10 w-10 items-center justify-center border border-[#E8E7E5] text-[#111111] transition-colors hover:border-[#8064F5] hover:text-[#8064F5]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollCategories('next')}
              aria-label="Scroll categories right"
              className="flex h-10 w-10 items-center justify-center border border-[#E8E7E5] text-[#111111] transition-colors hover:border-[#8064F5] hover:text-[#8064F5]"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div
          ref={catScrollRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 sm:px-10 lg:gap-6"
        >
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={
                cat.filterKey === 'All'
                  ? '/shop'
                  : `/shop?category=${encodeURIComponent(cat.filterKey)}`
              }
              className="group relative w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[27vw]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F8F7F5]">
                <MediaFrame
                  src={cat.image}
                  alt={cat.name}
                  objectPosition={cat.imagePosition || '50% 50%'}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/68 via-[#111111]/12 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-serif text-[30px] leading-none text-white">{cat.name}</h3>
                  <p className="mt-2 line-clamp-1 text-[12px] text-white/80">{cat.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-white uppercase underline-offset-4 group-hover:underline">
                    Shop Collection
                    <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. OVERSIZED BRAND WORDMARK */}
      <section className="overflow-hidden bg-[#F8F7F5] py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="px-3 text-center"
        >
          <p className="select-none font-serif text-[20vw] font-normal leading-[0.82] tracking-[-0.045em] text-[#111111]">
            gleam<span className="italic text-[#8064F5]">i</span>ne
          </p>
          <p className="mt-6 text-[11px] font-medium tracking-[0.26em] text-[#111111]/55 uppercase">
            Beauty, Backed by Science · Gleamine.com
          </p>
        </motion.div>
      </section>

      {/* 6. THE SCIENCE BEHIND GLEAMINE */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:py-32">
        <div className="grid grid-cols-1 items-stretch gap-0 lg:grid-cols-12">
          {/* Overlapping Photography Canvas */}
          <div className="relative min-h-[420px] lg:col-span-7">
            <MediaFrame
              src={ASSETS.scienceTextures}
              alt="Crystal-clear hyaluronic serum droplets, cream swirl, and translucent lavender glass prism"
              objectPosition="60% 62%"
              className="h-full w-full"
              imgClassName="scale-110"
            />
            <div className="absolute -bottom-8 right-6 hidden w-48 bg-white p-2 shadow-xl lg:block">
              <MediaFrame
                src={ASSETS.serumProduct}
                alt="Frosted lavender serum glass bottle"
                className="aspect-[3/4] w-full"
              />
            </div>
          </div>

          {/* Signature Lavender Editorial Panel */}
          <div className="flex flex-col justify-center bg-[#EAE5FF] p-8 sm:p-12 lg:col-span-5 lg:p-16">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#684CE0] uppercase">
              The Science Behind Gleamine
            </p>
            <h2 className="mt-4 font-serif text-[42px] font-normal leading-[1.02] text-[#111111] sm:text-[52px]">
              {siteContent.scienceHeadline}
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#111111]/75">
              {siteContent.scienceSubtitle}
            </p>
            <ul className="mt-8 space-y-3 border-t border-[#111111]/12 pt-6 text-[13px] text-[#111111]/80">
              <li>01. Minimalist, purposeful ingredient selections</li>
              <li>02. Weightless textures balanced for warm climates</li>
              <li>03. Designed to layer harmoniously across skincare and makeup</li>
            </ul>
            <div className="mt-9">
              <Link
                to="/our-science"
                className="inline-flex h-12 items-center bg-[#111111] px-8 text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8064F5]"
              >
                Explore Our Formulations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SKINCARE ROUTINE FINDER */}
      <RoutineFinderSection />

      {/* 8. EDITORIAL BEAUTY GALLERY — The Gleamine Edit */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:py-32">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#111111]/50 uppercase">
              Visual Anthology
            </p>
            <h2 className="mt-2 font-serif text-[40px] font-normal leading-tight text-[#111111] sm:text-[52px]">
              The <span className="italic">Gleamine</span> Edit.
            </h2>
          </div>
          <Link
            to="/policy/journal"
            className="text-[12px] font-medium tracking-[0.1em] text-[#111111] uppercase underline underline-offset-4 hover:text-[#8064F5]"
          >
            Read the Brand Journal
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <Link
            to="/product/gleamine-radiance-serum"
            className="group relative overflow-hidden md:col-span-5"
          >
            <MediaFrame
              src={ASSETS.editorialPortrait}
              alt="Morning light beauty ritual"
              objectPosition="50% 18%"
              className="aspect-[3/4] w-full"
              imgClassName="transition-transform duration-700 group-hover:scale-105"
            />
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-serif text-[22px] text-[#111111] group-hover:text-[#8064F5]">
                Morning Skin Study
              </span>
              <span className="text-[11px] text-[#111111]/50">Rituals</span>
            </div>
          </Link>

          <div className="grid grid-cols-1 gap-5 md:col-span-7">
            <Link to="/our-science" className="group block">
              <MediaFrame
                src={ASSETS.scienceTextures}
                alt="Serum droplet and lavender quartz textures"
                objectPosition="64% 60%"
                className="aspect-[16/9] w-full"
                imgClassName="scale-110 transition-transform duration-700 group-hover:scale-115"
              />
              <div className="mt-3 flex items-baseline justify-between">
                <span className="font-serif text-[22px] text-[#111111] group-hover:text-[#8064F5]">
                  Fluid Clarity & Botanical Formulations
                </span>
                <span className="text-[11px] text-[#111111]/50">Textures</span>
              </div>
            </Link>

            <div className="grid grid-cols-2 gap-5">
              <Link to="/cosmetics" className="group block">
                <MediaFrame
                  src={ASSETS.cosmeticsProduct}
                  alt="Gleamine velvet lip tint, lip oil, and blush compact"
                  className="aspect-[4/4] w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <p className="mt-3 font-serif text-[20px] text-[#111111] group-hover:text-[#8064F5]">
                  Soft-Focus Color
                </p>
              </Link>
              <Link to="/product/gleamine-barrier-cream" className="group block">
                <MediaFrame
                  src={ASSETS.creamProduct}
                  alt="Gleamine barrier cream and hydrating tube"
                  className="aspect-[4/4] w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <p className="mt-3 font-serif text-[20px] text-[#111111] group-hover:text-[#8064F5]">
                  The Barrier Edit
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOUNDER SECTION PREVIEW */}
      <section className="border-t border-[#E8E7E5] bg-[#F8F7F5] py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden bg-[#111111] p-8 text-white sm:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#8064F5]/20 blur-3xl" />
              <p className="relative z-10 text-[11px] tracking-[0.2em] text-white/55 uppercase">
                Founder Portrait Frame
              </p>
              <div className="relative z-10 my-auto py-8">
                <p className="font-serif text-[72px] italic leading-none text-[#EAE5FF]/85 sm:text-[90px]">
                  SZ
                </p>
                <p className="mt-4 text-[12px] tracking-[0.14em] text-white/55 uppercase">
                  Editorial Portrait Placeholder
                </p>
              </div>
              <div className="relative z-10 border-t border-white/15 pt-5">
                <p className="font-serif text-[26px] text-white">{siteContent.founderName}</p>
                <p className="text-[12px] tracking-[0.1em] text-[#B4A3FF] uppercase">
                  {siteContent.founderRole}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#8064F5] uppercase">
              {siteContent.founderName} · {siteContent.founderRole}
            </p>
            <h2 className="mt-4 font-serif text-[44px] font-normal leading-[1.03] text-[#111111] sm:text-[56px]">
              {siteContent.founderHeadline}
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#111111]/75">
              {siteContent.founderVision}
            </p>
            <blockquote className="mt-8 border-t border-[#DCDAD6] pt-6 font-serif text-[24px] italic leading-snug text-[#111111]">
              “{siteContent.founderQuote}”
            </blockquote>
            <div className="mt-9">
              <Link
                to="/founder"
                className="inline-flex h-12 items-center border border-[#111111] px-8 text-[11px] font-medium tracking-[0.16em] text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-white"
              >
                Discover the Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. CUSTOMER REVIEWS CAROUSEL (Prototype Sample Reviews) */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:py-28">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#111111]/50 uppercase">
              Prototype Sample Voices
            </p>
            <h2 className="mt-2 font-serif text-[40px] font-normal text-[#111111] sm:text-[50px]">
              The <span className="italic">Beauty</span> Community.
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setReviewIndex((prev) => (prev - 1 + INITIAL_REVIEWS.length) % INITIAL_REVIEWS.length)
              }
              aria-label="Previous reviews"
              className="flex h-10 w-10 items-center justify-center border border-[#E8E7E5] transition-colors hover:border-[#8064F5] hover:text-[#8064F5]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => setReviewIndex((prev) => (prev + 1) % INITIAL_REVIEWS.length)}
              aria-label="Next reviews"
              className="flex h-10 w-10 items-center justify-center border border-[#E8E7E5] transition-colors hover:border-[#8064F5] hover:text-[#8064F5]"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={`${review.id}-${reviewIndex}`}
              className="flex flex-col justify-between border border-[#E8E7E5] bg-white p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[#8064F5] text-[#8064F5]"
                        strokeWidth={1}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] tracking-[0.08em] text-[#111111]/40 uppercase">
                    {review.sampleLabel}
                  </span>
                </div>
                <p className="mt-6 font-serif text-[21px] leading-relaxed text-[#111111]">
                  “{review.text}”
                </p>
              </div>
              <div className="mt-8 border-t border-[#F0EFEC] pt-4 text-[12px]">
                <p className="font-medium text-[#111111]">
                  {review.customerName} · {review.location}
                </p>
                <p className="mt-0.5 text-[#111111]/55">{review.productName}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 11. NEWSLETTER BANNER */}
      <section className="bg-[#8064F5] text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center lg:grid-cols-12">
          <div className="px-6 py-16 sm:px-10 lg:col-span-7 lg:py-24 lg:pr-16">
            <p className="text-[11px] font-medium tracking-[0.18em] text-white/75 uppercase">
              Private Invitations
            </p>
            <h2 className="mt-3 font-serif text-[44px] font-normal leading-[1.02] text-white sm:text-[56px]">
              Join the <span className="italic">Gleamine</span> Circle.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/85">
              Get beauty inspiration, product launches and exclusive offers.
            </p>

            {subscribed ? (
              <div className="mt-8 inline-flex items-center gap-2.5 bg-white/15 px-5 py-3.5 text-[13px] text-white">
                <Check className="h-4 w-4" strokeWidth={1.75} />
                Thank you for joining the Gleamine Circle (demo confirmation).
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="h-12 flex-1 bg-white px-4 text-[13px] text-[#111111] placeholder:text-[#111111]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-12 shrink-0 bg-[#111111] px-7 text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#2A2A2A]"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

          <div className="h-72 w-full lg:col-span-5 lg:h-full lg:min-h-[380px]">
            <MediaFrame
              src={ASSETS.serumProduct}
              alt="Gleamine frosted glass serum bottle"
              objectPosition="50% 45%"
              className="h-full w-full"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
