import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { BANGLADESH_DISTRICTS, formatBDT } from '../data/seed';
import { ProductArtwork } from '../components/ProductArtwork';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    subtotal,
    discount,
    deliveryCharge,
    total,
    appliedCouponCode,
    applyCoupon,
    removeCoupon,
    placeOrder,
    showToast,
  } = useStore();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState('Dhaka');
  const [notes, setNotes] = useState('');
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState('');

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-28 text-center">
        <h1 className="font-serif text-[42px] text-[#111111]">Your bag is empty</h1>
        <p className="mt-3 text-[14px] text-[#111111]/65">
          Add products to your shopping bag before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex h-12 items-center bg-[#111111] px-8 text-[11px] font-medium tracking-[0.16em] text-white uppercase hover:bg-[#8064F5]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      showToast('Please complete your name, phone number, and full address.');
      return;
    }

    const order = placeOrder({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      address: address.trim(),
      district,
      notes: notes.trim() || undefined,
    });

    navigate(`/order-confirmation/${order.reference}`);
  };

  return (
    <div className="bg-white pb-24 pt-12 lg:pt-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <header className="border-b border-[#E8E7E5] pb-8">
          <p className="text-[11px] font-medium tracking-[0.18em] text-[#8064F5] uppercase">
            Demo Checkout · Cash on Delivery
          </p>
          <h1 className="mt-2 font-serif text-[44px] font-normal text-[#111111] sm:text-[54px]">
            Complete Your <span className="italic">Order</span>
          </h1>
        </header>

        <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Customer Details */}
          <div className="space-y-8 lg:col-span-7">
            <section>
              <h2 className="mb-5 font-serif text-[26px] text-[#111111]">Delivery Information</h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Nadia Rahman"
                    className="h-12 w-full border border-[#DCDAD6] px-4 text-[14px] focus:border-[#8064F5]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01XXX-XXXXXX"
                    className="h-12 w-full border border-[#DCDAD6] px-4 text-[14px] focus:border-[#8064F5]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-12 w-full border border-[#DCDAD6] px-4 text-[14px] focus:border-[#8064F5]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Full Address *
                  </label>
                  <input
                    required
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House, road, area, flat number"
                    className="h-12 w-full border border-[#DCDAD6] px-4 text-[14px] focus:border-[#8064F5]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    District *
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="h-12 w-full border border-[#DCDAD6] bg-white px-4 text-[14px] focus:border-[#8064F5]"
                  >
                    {BANGLADESH_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Order Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Delivery timing or gift note"
                    className="h-12 w-full border border-[#DCDAD6] px-4 text-[14px] focus:border-[#8064F5]"
                  />
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section className="border-t border-[#E8E7E5] pt-8">
              <h2 className="mb-4 font-serif text-[26px] text-[#111111]">Payment Method</h2>
              <div className="flex items-start justify-between border border-[#111111] bg-[#F8F7F5] p-5">
                <div>
                  <p className="text-[14px] font-medium text-[#111111]">Cash on Delivery (COD)</p>
                  <p className="mt-1 text-[12px] text-[#111111]/65">
                    Pay in Bangladeshi Taka upon receiving your Gleamine parcel. Demo prototype only
                    — no real payment is processed.
                  </p>
                </div>
                <span className="mt-1 h-4 w-4 rounded-full border-4 border-[#8064F5] bg-white" />
              </div>
            </section>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-[#F8F7F5] p-7 sm:p-8 lg:sticky lg:top-28">
              <h2 className="font-serif text-[26px] text-[#111111]">Order Summary</h2>
              <ul className="mt-5 divide-y divide-[#E2E0DC]">
                {cart.map((item) => (
                  <li key={item.key} className="flex items-center gap-3.5 py-3.5">
                    <div className="h-16 w-14 shrink-0 overflow-hidden bg-white">
                      <ProductArtwork
                        variant={item.artworkVariant}
                        name={item.name}
                        image={item.image}
                        accentHex={item.shadeHex || item.accentHex}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-[17px] text-[#111111]">{item.name}</p>
                      <p className="text-[11px] text-[#111111]/55">
                        Qty {item.quantity}
                        {item.shadeName ? ` · ${item.shadeName}` : ''}
                      </p>
                    </div>
                    <span className="text-[13px] font-medium tabular-nums text-[#111111]">
                      {formatBDT(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Promo Code */}
              <div className="mt-5 border-t border-[#E2E0DC] pt-5">
                {appliedCouponCode ? (
                  <div className="flex items-center justify-between text-[12px]">
                    <span>
                      Promo <strong>{appliedCouponCode}</strong> applied
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-[#8064F5] hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon code"
                      className="flex-1 border border-[#DCDAD6] bg-white px-3 py-2 text-[12px]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const res = applyCoupon(couponInput);
                        setCouponFeedback(res.message);
                        if (res.ok) setCouponInput('');
                      }}
                      className="border border-[#111111] bg-white px-4 py-2 text-[11px] font-medium tracking-[0.12em] uppercase hover:bg-[#111111] hover:text-white"
                    >
                      Apply
                    </button>
                  </div>
                )}
                {couponFeedback && (
                  <p className="mt-1.5 text-[11px] text-[#111111]/65">{couponFeedback}</p>
                )}
              </div>

              <dl className="mt-5 space-y-2.5 border-t border-[#E2E0DC] pt-5 text-[14px] tabular-nums">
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
                  <dt>Delivery ({district})</dt>
                  <dd>{deliveryCharge === 0 ? 'Complimentary' : formatBDT(deliveryCharge)}</dd>
                </div>
                <div className="flex justify-between border-t border-[#DCDAD6] pt-3.5 text-[18px] font-semibold text-[#111111]">
                  <dt>Total Payable</dt>
                  <dd>{formatBDT(total)}</dd>
                </div>
              </dl>

              <button
                type="submit"
                className="mt-7 h-12 w-full bg-[#111111] text-[12px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8064F5]"
              >
                Place Demo Order
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
