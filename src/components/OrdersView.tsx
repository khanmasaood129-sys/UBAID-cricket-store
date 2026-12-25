import React, { useState } from 'react';
import { Package, CheckCircle2, Truck, Box, Search, ShoppingBag } from 'lucide-react';
import type { OrderRecord } from '../types';
import { formatPKR } from '../data/catalog';

interface OrdersViewProps {
  orders: OrderRecord[];
  onStartShopping: () => void;
}

const STEPS = ['Processing', 'Packed', 'Shipped', 'Delivered'] as const;

export const OrdersView: React.FC<OrdersViewProps> = ({ orders, onStartShopping }) => {
  const [query, setQuery] = useState('');

  const filtered = orders.filter((o) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      o.orderNumber.toLowerCase().includes(q) ||
      o.customer.fullName.toLowerCase().includes(q) ||
      o.customer.city.toLowerCase().includes(q)
    );
  });

  return (
    <section className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-zinc-200 mb-8">
        <div>
          <p className="text-xs font-bold tracking-[0.22em] text-[#C8102E] uppercase">
            Order Tracking
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B0B0D] mt-1">
            My Orders ({orders.length})
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Track your placed orders and view full PKR receipts anytime.
          </p>
        </div>

        {orders.length > 0 && (
          <div className="relative">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search order # or city..."
              className="h-10 w-full sm:w-64 pl-9 pr-3 text-sm bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E]"
            />
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
          </div>
        )}
      </div>

      {orders.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-xl py-16 px-6 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#F4F4F6] flex items-center justify-center text-zinc-400 mb-4">
            <Package className="w-8 h-8" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#0B0B0D]">No orders placed yet</h2>
          <p className="text-sm text-zinc-500 mt-1 max-w-md mx-auto">
            Browse our full collection of cricket bats, balls, gloves, helmets, shoes, and kits —
            your orders will appear right here with live status tracking.
          </p>
          <button
            type="button"
            onClick={onStartShopping}
            className="mt-6 h-11 px-7 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white text-xs font-bold tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            START SHOPPING
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-center text-sm text-zinc-500 py-12">
          No orders matched &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="space-y-6">
          {filtered.map((order) => {
            const activeIndex = Math.max(0, STEPS.indexOf(order.status ?? 'Processing'));
            const dateLabel = new Date(order.createdAt).toLocaleDateString('en-PK', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            });

            return (
              <article
                key={order.orderNumber}
                className="bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-xs"
              >
                <div className="px-5 py-4 bg-[#0B0B0D] text-white flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs">
                    <span>
                      Order{' '}
                      <strong className="text-[#EAB308] tabular-nums">#{order.orderNumber}</strong>
                    </span>
                    <span className="text-zinc-400">{dateLabel}</span>
                    <span className="text-zinc-300">
                      {order.customer.paymentMethod === 'cod'
                        ? 'Cash on Delivery'
                        : order.customer.paymentMethod === 'easypaisa'
                        ? 'Easypaisa'
                        : order.customer.paymentMethod === 'jazzcash'
                        ? 'JazzCash'
                        : 'Bank Transfer'}
                    </span>
                    {order.customer.paymentReference && (
                      <span className="text-emerald-400 font-semibold tabular-nums">
                        TID: {order.customer.paymentReference}
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-extrabold text-white tabular-nums">
                    Total: {formatPKR(order.total)}
                  </span>
                </div>

                {/* Progress Timeline */}
                <div className="px-5 py-5 bg-[#FAFAFA] border-b border-zinc-200">
                  <div className="grid grid-cols-4 gap-2">
                    {STEPS.map((step, idx) => {
                      const done = idx <= activeIndex;
                      const Icon =
                        idx === 0
                          ? CheckCircle2
                          : idx === 1
                          ? Box
                          : idx === 2
                          ? Truck
                          : Package;
                      return (
                        <div key={step} className="flex flex-col items-center text-center gap-1.5">
                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                              done
                                ? 'bg-[#C8102E] border-[#C8102E] text-white'
                                : 'bg-white border-zinc-300 text-zinc-400'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span
                            className={`text-[11px] font-bold ${
                              done ? 'text-[#0B0B0D]' : 'text-zinc-400'
                            }`}
                          >
                            {step}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Itemized Summary */}
                <div className="p-5 grid md:grid-cols-12 gap-5">
                  <ul className="md:col-span-8 divide-y divide-zinc-100">
                    {order.items.map((item) => (
                      <li
                        key={`${item.productId}-${item.variant}-${item.customPrint ?? ''}`}
                        className="py-2.5 flex items-center justify-between gap-3 text-sm"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-[#0B0B0D] truncate">{item.name}</p>
                          <p className="text-xs text-zinc-500">
                            {item.variant} · Qty {item.quantity}
                          </p>
                          {item.customPrint && (
                            <p className="text-[11px] font-semibold text-[#C8102E] mt-0.5">
                              Back Print: {item.customPrint}
                            </p>
                          )}
                        </div>
                        <span className="font-bold tabular-nums shrink-0">
                          {formatPKR(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="md:col-span-4 bg-[#F4F4F6] rounded-lg p-4 text-xs space-y-1.5 text-zinc-700 h-fit">
                    <p className="font-bold text-[#0B0B0D]">Delivery Details</p>
                    <p className="font-semibold">{order.customer.fullName}</p>
                    <p>{order.customer.address}</p>
                    <p>
                      {order.customer.city} {order.customer.postalCode}
                    </p>
                    <p className="tabular-nums">{order.customer.phone}</p>
                    {order.promoCode && order.promoDiscount > 0 && (
                      <p className="pt-1 text-emerald-700 font-semibold tabular-nums">
                        Coupon {order.promoCode}: - {formatPKR(order.promoDiscount)}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
