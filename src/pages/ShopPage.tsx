import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { SkinType } from '../types';

interface ShopPageProps {
  presetDepartment?: 'Skincare' | 'Cosmetics';
  presetBestsellers?: boolean;
  title?: string;
  subtitle?: string;
}

const SKIN_FILTER_OPTIONS: Array<'All' | SkinType> = [
  'All',
  'Normal',
  'Dry',
  'Oily',
  'Combination',
  'Sensitive',
];

export const ShopPage: React.FC<ShopPageProps> = ({
  presetDepartment,
  presetBestsellers = false,
  title,
  subtitle,
}) => {
  const { products, categories } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const query = (searchParams.get('q') || '').trim();
  const initialSort = searchParams.get('sort') || 'featured';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [skinFilter, setSkinFilter] = useState<'All' | SkinType>('All');
  const [sortBy, setSortBy] = useState(initialSort);

  // Sync local state when URL category query changes
  React.useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  const categoryOptions = useMemo(() => {
    const names = Array.from(new Set(products.map((p) => p.category)));
    return ['All', ...names];
  }, [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (presetDepartment) {
      list = list.filter((p) => p.department === presetDepartment);
    }
    if (presetBestsellers) {
      list = list.filter((p) => p.badge === 'Bestseller');
    }
    if (selectedCategory !== 'All' && selectedCategory !== 'Skincare' && selectedCategory !== 'Cosmetics') {
      list = list.filter((p) => p.category === selectedCategory);
    } else if (selectedCategory === 'Skincare') {
      list = list.filter((p) => p.department === 'Skincare');
    } else if (selectedCategory === 'Cosmetics') {
      list = list.filter((p) => p.department === 'Cosmetics');
    }
    if (skinFilter !== 'All') {
      list = list.filter((p) => p.skinTypes.includes(skinFilter));
    }
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'newest')
      list.sort((a, b) => (b.badge === 'New' ? 1 : 0) - (a.badge === 'New' ? 1 : 0));

    return list;
  }, [products, presetDepartment, presetBestsellers, selectedCategory, skinFilter, query, sortBy]);

  const pageHeading =
    title ||
    (presetBestsellers
      ? 'Bestsellers'
      : presetDepartment || (query ? `Results for “${query}”` : 'The Complete Collection'));

  const pageSubtitle =
    subtitle ||
    (presetBestsellers
      ? 'Our most loved essentials for calm, luminous skin and effortless color.'
      : presetDepartment === 'Cosmetics'
        ? 'Skin-first shades, soft-focus velvet tints, and sheer botanical glosses.'
        : presetDepartment === 'Skincare'
          ? 'Minimalist formulations thoughtfully created to layer across every season.'
          : 'Explore every Gleamine serum, moisturizer, sunscreen, and soft-focus makeup formula.');

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="bg-white pb-24 pt-12 lg:pt-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        {/* Header */}
        <header className="border-b border-[#E8E7E5] pb-10">
          <p className="text-[11px] font-medium tracking-[0.18em] text-[#8064F5] uppercase">
            Gleamine Catalog · {categories.length} Curated Categories
          </p>
          <h1 className="mt-3 font-serif text-[44px] font-normal leading-tight text-[#111111] sm:text-[58px]">
            {pageHeading}
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#111111]/65">
            {pageSubtitle}
          </p>
        </header>

        {/* Filter Bar */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#E8E7E5] py-5 lg:flex-row lg:items-center">
          <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
            {categoryOptions.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={`whitespace-nowrap px-3.5 py-2 text-[12px] font-medium transition-colors ${
                    active
                      ? 'bg-[#111111] text-white'
                      : 'text-[#111111]/65 hover:bg-[#F8F7F5] hover:text-[#111111]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-[12px] text-[#111111]/60">
              <span>Skin Type</span>
              <select
                value={skinFilter}
                onChange={(e) => setSkinFilter(e.target.value as 'All' | SkinType)}
                className="border border-[#E8E7E5] bg-white px-3 py-1.5 text-[12px] text-[#111111]"
              >
                {SKIN_FILTER_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 text-[12px] text-[#111111]/60">
              <span>Sort</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-[#E8E7E5] bg-white px-3 py-1.5 text-[12px] text-[#111111]"
              >
                <option value="featured">Featured</option>
                <option value="newest">New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>

            <span className="text-[12px] tabular-nums text-[#111111]/50">
              {filtered.length} product{filtered.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-[30px] text-[#111111]">No matching products found</p>
            <p className="mt-2 text-[14px] text-[#111111]/60">
              Reset your filters to view the full Gleamine collection.
            </p>
            <button
              type="button"
              onClick={() => {
                setSkinFilter('All');
                handleSelectCategory('All');
              }}
              className="mt-6 border border-[#111111] px-7 py-3 text-[11px] font-medium tracking-[0.14em] uppercase hover:bg-[#111111] hover:text-white"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
