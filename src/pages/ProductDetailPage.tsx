import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronDown, Heart, Minus, Plus, ZoomIn } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../data/seed';
import { ProductArtwork } from '../components/ProductArtwork';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { products, addToBag, toggleWishlist, isWishlisted } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug) || products[0],
    [products, slug]
  );

  const [selectedShadeId, setSelectedShadeId] = useState<string | undefined>(
    product?.shades?.find((s) => s.inStock)?.id
  );
  const [quantity, setQuantity] = useState(1);
  const [activeSlide, setActiveSlide] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>('benefits');

  useEffect(() => {
    setSelectedShadeId(product?.shades?.find((s) => s.inStock)?.id);
    setQuantity(1);
    setActiveSlide(0);
    setZoomed(false);
  }, [product?.id]);

  if (!product) return null;

  const selectedShade = product.shades?.find((s) => s.id === selectedShadeId);
  const wished = isWishlisted(product.id);
  const outOfStock = product.stock <= 0;

  const related = products
    .filter((p) => p.id !== product.id && p.department === product.department)
    .slice(0, 4);

  const routinePair = products
    .filter((p) => p.id !== product.id && p.category !== product.category)
    .slice(0, 2);

  const gallery = [
    { label: 'Studio View', type: 'artwork' as const },
    { label: 'Texture Study', type: 'secondary' as const, src: product.secondaryImage },
    { label: 'Editorial Detail', type: 'image' as const, src: product.image },
  ];

  const accordions = [
    {
      id: 'benefits',
      title: 'Product Benefits',
      content: (
        <ul className="space-y-2 text-[14px] leading-relaxed text-[#111111]/75">
          {product.benefits.map((b) => (
            <li key={b}>— {b}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'ingredients',
      title: 'Key Ingredients',
      content: (
        <dl className="space-y-3 text-[14px]">
          {product.keyIngredients.map((ing) => (
            <div key={ing.name}>
              <dt className="font-medium text-[#111111]">{ing.name}</dt>
              <dd className="text-[#111111]/65">{ing.role}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: 'how-to-use',
      title: 'How to Use',
      content: <p className="text-[14px] leading-relaxed text-[#111111]/75">{product.howToUse}</p>,
    },
    {
      id: 'skin-types',
      title: 'Suitable Skin Types',
      content: (
        <p className="text-[14px] leading-relaxed text-[#111111]/75">
          Thoughtfully formulated for {product.skinTypes.join(', ')} skin types. Cosmetic guidance
          only; always patch test new skincare additions.
        </p>
      ),
    },
    {
      id: 'delivery',
      title: 'Delivery Information',
      content: (
        <p className="text-[14px] leading-relaxed text-[#111111]/75">
          Complimentary delivery on orders over ৳2,500 across Bangladesh (standard fee ৳120).
          Cash on Delivery available nationwide.
        </p>
      ),
    },
    {
      id: 'faqs',
      title: 'Frequently Asked Questions',
      content: (
        <div className="space-y-4 text-[14px]">
          {product.faqs.map((faq) => (
            <div key={faq.q}>
              <p className="font-medium text-[#111111]">{faq.q}</p>
              <p className="mt-1 text-[#111111]/68">{faq.a}</p>
            </div>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="bg-white pb-24 pt-8 lg:pt-12">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-[12px] text-[#111111]/55">
          <Link to="/" className="hover:text-[#111111]">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#111111]">Shop</Link>
          <span>/</span>
          <Link to={`/${product.department.toLowerCase()}`} className="hover:text-[#111111]">
            {product.department}
          </Link>
          <span>/</span>
          <span className="truncate text-[#111111]">{product.name}</span>
        </nav>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Gallery with Thumbnails & Zoom */}
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-28">
              <div
                onClick={() => setZoomed((z) => !z)}
                className="group relative aspect-[4/5] w-full cursor-zoom-in overflow-hidden bg-[#F8F7F5]"
                title="Click to zoom"
              >
                <div
                  className={`h-full w-full transition-transform duration-500 ease-out ${
                    zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100'
                  }`}
                >
                  {activeSlide === 0 ? (
                    <ProductArtwork
                      variant={product.artworkVariant}
                      name={product.name}
                      image={product.image}
                      accentHex={selectedShade?.hex || product.accentHex}
                      sizeLabel={product.size}
                    />
                  ) : (
                    <MediaFrame
                      src={gallery[activeSlide].src || product.image}
                      alt={`${product.name} — ${gallery[activeSlide].label}`}
                      objectPosition={activeSlide === 1 ? '60% 62%' : '50% 50%'}
                      className="h-full w-full"
                    />
                  )}
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomed((z) => !z);
                  }}
                  aria-label="Toggle image zoom"
                  className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#111111]"
                >
                  <ZoomIn className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {gallery.map((g, idx) => (
                  <button
                    key={g.label}
                    type="button"
                    onClick={() => {
                      setActiveSlide(idx);
                      setZoomed(false);
                    }}
                    className={`relative aspect-[4/3] overflow-hidden border transition-colors ${
                      activeSlide === idx ? 'border-[#111111]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    {idx === 0 ? (
                      <ProductArtwork
                        variant={product.artworkVariant}
                        name={g.label}
                        image={product.image}
                        accentHex={selectedShade?.hex || product.accentHex}
                      />
                    ) : (
                      <MediaFrame
                        src={g.src || product.image}
                        alt={g.label}
                        objectPosition={idx === 1 ? '60% 62%' : '50% 50%'}
                        className="h-full w-full"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-[11px] font-medium tracking-[0.16em] text-[#8064F5] uppercase">
                {product.department} · {product.category}
                {product.badge ? ` · ${product.badge}` : ''}
              </p>

              <h1 className="mt-3 font-serif text-[42px] font-normal leading-[1.04] text-[#111111] sm:text-[50px]">
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-3 tabular-nums">
                <span className="text-[22px] font-medium text-[#111111]">
                  {formatBDT(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-[15px] text-[#111111]/40 line-through">
                    {formatBDT(product.originalPrice)}
                  </span>
                )}
                <span className="ml-auto text-[12px] text-[#111111]/55">{product.size}</span>
              </div>

              <p className="mt-5 text-[15px] leading-relaxed text-[#111111]/75">
                {product.description}
              </p>

              {/* Shade Selector */}
              {product.shades && product.shades.length > 0 && (
                <div className="mt-8 border-t border-[#E8E7E5] pt-6">
                  <div className="mb-3 flex items-center justify-between text-[12px]">
                    <span className="font-medium tracking-[0.1em] text-[#111111]/60 uppercase">
                      Shade
                    </span>
                    <span className="font-medium text-[#111111]">
                      {selectedShade?.name}
                      {selectedShade && !selectedShade.inStock ? ' (Out of stock)' : ''}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {product.shades.map((shade) => {
                      const active = shade.id === selectedShadeId;
                      return (
                        <button
                          key={shade.id}
                          type="button"
                          onClick={() => shade.inStock && setSelectedShadeId(shade.id)}
                          disabled={!shade.inStock}
                          aria-label={`Select shade ${shade.name}`}
                          className={`flex h-9 w-9 items-center justify-center rounded-full transition-all ${
                            active
                              ? 'ring-2 ring-[#111111] ring-offset-2 scale-105'
                              : 'hover:scale-105'
                          } ${!shade.inStock ? 'cursor-not-allowed opacity-30' : ''}`}
                          style={{ backgroundColor: shade.hex }}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Stock Status */}
              <p className="mt-6 text-[12px] text-[#111111]/65">
                {outOfStock
                  ? 'Currently out of stock in demo inventory'
                  : `In stock — ${product.stock} available`}
              </p>

              {/* Quantity & Purchase CTAs */}
              <div className="mt-4 space-y-3">
                <div className="flex gap-3">
                  <div className="inline-flex h-12 items-center border border-[#E8E7E5]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="flex h-full w-11 items-center justify-center text-[#111111]"
                    >
                      <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                    <span className="w-9 text-center text-[13px] font-medium tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(product.stock || 1, q + 1))}
                      aria-label="Increase quantity"
                      className="flex h-full w-11 items-center justify-center text-[#111111]"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={outOfStock}
                    onClick={() => addToBag(product, quantity, selectedShade, true)}
                    className="h-12 flex-1 bg-[#111111] text-[12px] font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#8064F5] disabled:bg-[#B8B8B8]"
                  >
                    Add to Bag — {formatBDT(product.price * quantity)}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className="flex h-12 w-12 items-center justify-center border border-[#E8E7E5] transition-colors hover:border-[#8064F5]"
                  >
                    <Heart
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      fill={wished ? '#8064F5' : 'none'}
                      color={wished ? '#8064F5' : '#111111'}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={() => {
                    addToBag(product, quantity, selectedShade, false);
                    navigate('/checkout');
                  }}
                  className="h-12 w-full bg-[#8064F5] text-[12px] font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#684CE0] disabled:bg-[#B8B8B8]"
                >
                  Buy Now · Cash on Delivery
                </button>
              </div>

              {/* Accordions */}
              <div className="mt-10 divide-y divide-[#E8E7E5] border-y border-[#E8E7E5]">
                {accordions.map((acc) => {
                  const isOpen = openAccordion === acc.id;
                  return (
                    <div key={acc.id}>
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                        className="flex w-full items-center justify-between py-4 text-left"
                      >
                        <span className="text-[12px] font-medium tracking-[0.1em] text-[#111111] uppercase">
                          {acc.title}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#111111]/60 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.5}
                        />
                      </button>
                      {isOpen && <div className="pb-5">{acc.content}</div>}
                    </div>
                  );
                })}
              </div>

              {/* Complete Your Routine */}
              <div className="mt-10">
                <p className="mb-4 text-[11px] font-medium tracking-[0.14em] text-[#111111]/55 uppercase">
                  Complete Your Routine
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {routinePair.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 bg-[#F8F7F5] p-2.5">
                      <Link
                        to={`/product/${item.slug}`}
                        className="h-16 w-14 shrink-0 overflow-hidden bg-white"
                      >
                        <ProductArtwork
                          variant={item.artworkVariant}
                          name={item.name}
                          image={item.image}
                          accentHex={item.accentHex}
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/product/${item.slug}`}
                          className="block truncate font-serif text-[16px] text-[#111111] hover:text-[#8064F5]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-[11px] tabular-nums text-[#111111]/60">
                          {formatBDT(item.price)}
                        </p>
                        <button
                          type="button"
                          onClick={() => addToBag(item, 1, undefined, true)}
                          className="mt-0.5 text-[10px] font-medium tracking-[0.08em] text-[#8064F5] uppercase hover:underline"
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24 border-t border-[#E8E7E5] pt-16">
          <h2 className="font-serif text-[36px] text-[#111111] sm:text-[44px]">
            You May Also <span className="italic">Love</span>
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
