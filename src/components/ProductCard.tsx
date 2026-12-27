import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart } from 'lucide-react';
import { Product } from '../types';
import { formatBDT } from '../data/seed';
import { useStore } from '../context/StoreContext';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToBag, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const [selectedShadeId, setSelectedShadeId] = useState<string | undefined>(
    product.shades?.find((s) => s.inStock)?.id
  );

  const selectedShade = product.shades?.find((s) => s.id === selectedShadeId);
  const wished = isWishlisted(product.id);
  const outOfStock = product.stock <= 0;

  return (
    <article className="group flex h-full flex-col">
      {/* Studio Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F8F7F5]">
        <Link
          to={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <ProductArtwork
            variant={product.artworkVariant}
            name={product.name}
            image={product.image}
            accentHex={selectedShade?.hex || product.accentHex}
            sizeLabel={product.size}
          />
        </Link>

        {/* Quiet Single-Tag Kicker (zero pill clutter) */}
        {product.badge && (
          <span className="pointer-events-none absolute left-3 top-3 bg-white/90 px-2 py-0.5 text-[10px] font-medium tracking-[0.12em] text-[#111111] uppercase backdrop-blur-sm">
            {product.badge}
          </span>
        )}

        {/* Top-right Functional Actions */}
        <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111111] backdrop-blur-sm transition-colors hover:text-[#8064F5]"
          >
            <Heart
              className="h-3.5 w-3.5"
              strokeWidth={1.5}
              fill={wished ? '#8064F5' : 'none'}
              color={wished ? '#8064F5' : 'currentColor'}
            />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111111] opacity-0 backdrop-blur-sm transition-all duration-200 hover:text-[#8064F5] group-hover:opacity-100 focus-visible:opacity-100"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Bottom Hover Add-to-Bag Bar */}
        <button
          type="button"
          disabled={outOfStock}
          onClick={() => addToBag(product, 1, selectedShade, true)}
          className="absolute inset-x-0 bottom-0 flex h-11 translate-y-full items-center justify-center bg-[#111111]/92 text-[11px] font-medium tracking-[0.14em] text-white uppercase transition-transform duration-300 ease-out hover:bg-[#8064F5] disabled:bg-[#888888] group-hover:translate-y-0 focus-visible:translate-y-0"
        >
          {outOfStock ? 'Out of Stock' : 'Add to Bag'}
        </button>
      </div>

      {/* Product Info (aligned baseline) */}
      <div className="mt-3.5 flex flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate text-[11px] font-medium tracking-[0.1em] text-[#111111]/50 uppercase">
            {product.category}
          </p>
          <span className="shrink-0 text-[11px] text-[#111111]/45">{product.size}</span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="mt-1 font-serif text-[20px] leading-snug text-[#111111] transition-colors hover:text-[#8064F5] sm:text-[21px]"
        >
          {product.name}
        </Link>

        {/* Shade Swatches for Cosmetics */}
        {product.shades && product.shades.length > 0 && (
          <div className="mt-2.5 flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              {product.shades.slice(0, 5).map((shade) => {
                const active = shade.id === selectedShadeId;
                return (
                  <button
                    key={shade.id}
                    type="button"
                    disabled={!shade.inStock}
                    onClick={() => setSelectedShadeId(shade.id)}
                    title={`${shade.name}${!shade.inStock ? ' (Out of stock)' : ''}`}
                    aria-label={`Select shade ${shade.name}`}
                    className={`relative h-4 w-4 rounded-full transition-transform ${
                      active ? 'ring-1 ring-[#111111] ring-offset-2 scale-105' : 'hover:scale-110'
                    } ${!shade.inStock ? 'opacity-35' : ''}`}
                    style={{ backgroundColor: shade.hex }}
                  />
                );
              })}
            </div>
            {selectedShade && (
              <span className="truncate text-[11px] text-[#111111]/55">
                {selectedShade.name}
              </span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-baseline justify-between gap-2 pt-3">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[14px] font-medium text-[#111111]">
              {formatBDT(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[12px] text-[#111111]/40 line-through">
                {formatBDT(product.originalPrice)}
              </span>
            )}
          </div>
          <button
            type="button"
            disabled={outOfStock}
            onClick={() => addToBag(product, 1, selectedShade, true)}
            className="text-[11px] font-medium tracking-[0.08em] text-[#8064F5] underline-offset-4 hover:underline disabled:text-[#B8B8B8] lg:hidden"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
};
