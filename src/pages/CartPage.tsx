import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../data/seed';
import { ProductArtwork } from '../components/ProductArtwork';

export const CartPage: React.FC = () => {
  const {
    cart,
    subtotal,
    discount,
    deliveryCharge,
    total,
    remainingForFreeDelivery,
    freeDeliveryProgress,
    updateCartQuantity,
    removeFromBag,
  } = useStore();

  return (
    <div className="bg-white pb-24 pt-12 lg:pt-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <h1 className="font-serif text-[46px] font-normal text-[#111111] sm:text-[56px]">
          Shopping <span className="italic">Bag</span>
        </h1>

        {cart.length === 0 ? (
          <div className="mt-12 border-t border-[#E8E7E5] py-20 text-center">
            <p className="font-serif text-[30px] text-[#111111]">Your shopping bag is empty</p>
            <p className="mt-2 text-[14px] text-[#111111]/60">
              Browse our curated skincare and cosmetics collection to begin your ritual.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex h-12 items-center bg-[#111111] px-8 text-[11px] font-medium tracking-[0.16em] text-white uppercase hover:bg-[#8064F5]"
            >
              Shop the Collection
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-6 bg-[#F8F7F5] p-4">
                <p className="text-[13px] text-[#111111]/80">
                  {remainingForFreeDelivery > 0
                    ? `Add ${formatBDT(remainingForFreeDelivery)} more to unlock complimentary delivery.`
                    : 'Your order qualifies for complimentary delivery across Bangladesh.'}
                </p>
                <div className="mt-2 h-1 w-full bg-[#E8E7E5]">
                  <div
                    className="h-full bg-[#8064F5] transition-all duration-300"
                    style={{ width: `${freeDeliveryProgress}%` }}
                  />
                </div>
              </div>

              <div className="divide-y divide-[#E8E7E5] border-y border-[#E8E7E5]">
                {cart.map((item) => (
                  <div key={item.key} className="flex gap-5 py-6">
                    <Link
                      to={`/product/${item.slug}`}
                      className="h-28 w-24 shrink-0 overflow-hidden bg-[#F8F7F5]"
                    >
                      <ProductArtwork
                        variant={item.artworkVariant}
                        name={item.name}
                        image={item.image}
                        accentHex={item.shadeHex || item.accentHex}
                      />
                    </Link>
                    <div className="flex flex-1 flex-col sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <Link
                          to={`/product/${item.slug}`}
                          className="font-serif text-[22px] text-[#111111] hover:text-[#8064F5]"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-[12px] text-[#111111]/55">
                          {item.size}
                          {item.shadeName ? ` · Shade: ${item.shadeName}` : ''}
                        </p>
                        <p className="mt-1 text-[13px] tabular-nums text-[#111111]/70">
                          {formatBDT(item.price)} each
                        </p>
                      </div>

                      <div className="mt-4 flex items-center gap-6 sm:mt-0">
                        <div className="inline-flex items-center border border-[#E8E7E5]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-9 w-9 items-center justify-center"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                          <span className="w-8 text-center text-[13px] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, 1)}
                            aria-label="Increase quantity"
                            className="flex h-9 w-9 items-center justify-center"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>

                        <span className="w-20 text-right text-[14px] font-medium tabular-nums text-[#111111]">
                          {formatBDT(item.price * item.quantity)}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromBag(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#111111]/40 hover:text-[#111111]"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="bg-[#F8F7F5] p-7">
                <h2 className="font-serif text-[26px] text-[#111111]">Order Summary</h2>
                <dl className="mt-6 space-y-3 text-[14px] tabular-nums">
                  <div className="flex justify-between text-[#111111]/70">
                    <dt>Subtotal</dt>
                    <dd>{formatBDT(subtotal)}</dd>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#8064F5]">
                      <dt>Discount</dt>
                      <dd>-{formatBDT(discount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-[#111111]/70">
                    <dt>Delivery</dt>
                    <dd>{deliveryCharge === 0 ? 'Complimentary' : formatBDT(deliveryCharge)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-[#DCDAD6] pt-4 text-[17px] font-semibold text-[#111111]">
                    <dt>Total</dt>
                    <dd>{formatBDT(total)}</dd>
                  </div>
                </dl>

                <Link
                  to="/checkout"
                  className="mt-7 flex h-12 w-full items-center justify-center bg-[#111111] text-[12px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8064F5]"
                >
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
