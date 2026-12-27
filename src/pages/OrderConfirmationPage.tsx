import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../data/seed';

export const OrderConfirmationPage: React.FC = () => {
  const { orderRef } = useParams<{ orderRef: string }>();
  const { orders } = useStore();
  const order = orders.find((o) => o.reference === orderRef) || orders[0];

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-28 text-center">
        <h1 className="font-serif text-[40px] text-[#111111]">Order not found</h1>
        <Link to="/shop" className="mt-6 inline-block text-[#8064F5] underline">
          Return to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-2xl px-6">
        <div className="border border-[#E8E7E5] bg-[#F8F7F5] p-8 sm:p-12">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#8064F5] text-white">
            <Check className="h-5 w-5" strokeWidth={2} />
          </div>
          <p className="text-[11px] font-medium tracking-[0.18em] text-[#8064F5] uppercase">
            Demo Order Confirmed
          </p>
          <h1 className="mt-2 font-serif text-[40px] leading-tight text-[#111111] sm:text-[48px]">
            Thank You, {order.customer.fullName.split(' ')[0]}.
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-[#111111]/70">
            Your prototype order <strong className="tabular-nums text-[#111111]">{order.reference}</strong>{' '}
            has been saved locally. You can inspect or update its status inside the Admin
            Dashboard prototype.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-[#E2E0DC] py-5 text-[13px]">
            <div>
              <dt className="text-[11px] tracking-[0.1em] text-[#111111]/45 uppercase">Status</dt>
              <dd className="mt-1 font-medium text-[#8064F5]">{order.status}</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.1em] text-[#111111]/45 uppercase">Payment</dt>
              <dd className="mt-1 font-medium text-[#111111]">{order.paymentMethod}</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.1em] text-[#111111]/45 uppercase">
                Delivery Address
              </dt>
              <dd className="mt-1 text-[#111111]">
                {order.customer.address}, {order.customer.district}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.1em] text-[#111111]/45 uppercase">Phone</dt>
              <dd className="mt-1 tabular-nums text-[#111111]">{order.customer.phone}</dd>
            </div>
          </dl>

          <ul className="mt-6 space-y-2.5 text-[13px]">
            {order.items.map((item) => (
              <li key={item.key} className="flex justify-between gap-4">
                <span className="text-[#111111]/80">
                  {item.quantity} × {item.name}
                  {item.shadeName ? ` (${item.shadeName})` : ''}
                </span>
                <span className="tabular-nums font-medium text-[#111111]">
                  {formatBDT(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex justify-between border-t border-[#E2E0DC] pt-4 text-[16px] font-semibold tabular-nums text-[#111111]">
            <span>Total Payable (COD)</span>
            <span>{formatBDT(order.total)}</span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex h-12 items-center bg-[#111111] px-7 text-[11px] font-medium tracking-[0.14em] text-white uppercase hover:bg-[#8064F5]"
            >
              Continue Shopping
            </Link>
            <Link
              to="/admin"
              className="inline-flex h-12 items-center border border-[#111111]/30 px-7 text-[11px] font-medium tracking-[0.14em] text-[#111111] uppercase hover:border-[#111111]"
            >
              View in Admin
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
