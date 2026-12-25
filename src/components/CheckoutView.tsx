import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, CreditCard, Banknote, ShieldCheck, Truck, Smartphone, Upload } from 'lucide-react';
import type { CartItem, CustomerInfo, OrderRecord, Product, StoreSettings } from '../types';
import { PAKISTAN_CITIES, PROMO_CODES, formatPKR } from '../data/catalog';
import { ProductMedia } from './EquipmentArtwork';

interface CheckoutViewProps {
  items: CartItem[];
  products: Product[];
  appliedPromo: string;
  storeSettings: StoreSettings;
  onBackToShop: () => void;
  onViewOrders: () => void;
  onPlaceOrder: (customer: CustomerInfo) => OrderRecord;
  latestOrders: OrderRecord[];
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  items,
  products,
  appliedPromo,
  storeSettings,
  onBackToShop,
  onViewOrders,
  onPlaceOrder,
  latestOrders,
}) => {
  const [customer, setCustomer] = useState<CustomerInfo>({
    fullName: '',
    phone: '',
    email: '',
    city: 'Lahore',
    address: '',
    postalCode: '',
    paymentMethod: 'cod',
    paymentReference: '',
    paymentProofDataUrl: '',
    paymentProofName: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerInfo, string>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [proofError, setProofError] = useState('');

  const handleProofUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProofError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_500_000) {
      setProofError('Please upload a screenshot smaller than 1.5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomer((prev) => ({
          ...prev,
          paymentProofDataUrl: reader.result as string,
          paymentProofName: file.name,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const enriched = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is CartItem & { product: Product } => entry !== null);

  const subtotal = enriched.reduce((sum, e) => sum + e.product.price * e.quantity, 0);
  const originalTotal = enriched.reduce((sum, e) => sum + e.product.originalPrice * e.quantity, 0);
  const savings = Math.max(0, originalTotal - subtotal);
  const promoSpec = appliedPromo ? PROMO_CODES[appliedPromo] : undefined;
  const promoDiscount = promoSpec
    ? promoSpec.type === 'percent'
      ? Math.round((subtotal * promoSpec.value) / 100)
      : Math.min(subtotal, promoSpec.value)
    : 0;
  const finalTotal = Math.max(0, subtotal - promoDiscount);

  const validate = () => {
    const next: Partial<Record<keyof CustomerInfo, string>> = {};
    if (!customer.fullName.trim()) next.fullName = 'Full name is required.';
    if (!customer.phone.trim() || customer.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Enter a valid Pakistani phone number.';
    }
    if (customer.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!customer.address.trim()) next.address = 'Delivery address is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (enriched.length === 0) return;
    if (!validate()) return;
    const order = onPlaceOrder(customer);
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col items-center text-center pb-6 border-b border-zinc-200">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <p className="text-xs font-bold tracking-[0.22em] text-[#C8102E] uppercase">
              Order Confirmed
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B0B0D] mt-1">
              Thank you, {confirmedOrder.customer.fullName}!
            </h1>
            <p className="text-sm text-zinc-600 mt-2">
              Order <span className="font-bold text-[#0B0B0D] tabular-nums">#{confirmedOrder.orderNumber}</span>{' '}
              has been placed and is being prepared for shipment to {confirmedOrder.customer.city}.
            </p>
          </div>

          <div className="py-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">Order Summary</h2>
            <ul className="divide-y divide-zinc-100">
              {confirmedOrder.items.map((item) => (
                <li
                  key={`${item.productId}-${item.variant}`}
                  className="py-2.5 flex items-center justify-between text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#0B0B0D]">{item.name}</p>
                    <p className="text-xs text-zinc-500">
                      {item.variant} · Qty {item.quantity}
                    </p>
                    {item.customPrint && (
                      <p className="text-xs font-semibold text-[#C8102E]">
                        Print: {item.customPrint}
                      </p>
                    )}
                  </div>
                  <span className="font-bold tabular-nums">
                    {formatPKR(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-zinc-200 space-y-1.5 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Delivery</span>
                <span className="font-bold text-[#0B0B0D]">FREE (All Pakistan)</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Payment Method</span>
                <span className="font-semibold text-[#0B0B0D]">
                  {confirmedOrder.customer.paymentMethod === 'cod'
                    ? 'Cash on Delivery'
                    : confirmedOrder.customer.paymentMethod === 'easypaisa'
                    ? 'Easypaisa'
                    : confirmedOrder.customer.paymentMethod === 'jazzcash'
                    ? 'JazzCash'
                    : 'Bank Transfer'}
                </span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-[#0B0B0D] pt-2">
                <span>Total Payable</span>
                <span className="text-[#C8102E] tabular-nums">{formatPKR(confirmedOrder.total)}</span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-[#F4F4F6] text-xs text-zinc-600 space-y-1">
              <p className="font-bold text-[#0B0B0D]">Shipping Address:</p>
              <p>
                {confirmedOrder.customer.address}, {confirmedOrder.customer.city}{' '}
                {confirmedOrder.customer.postalCode}
              </p>
              <p>Phone: {confirmedOrder.customer.phone}</p>
              <p className="pt-1 text-zinc-500">
                Demo checkout: No real payment was charged. Order is saved locally in your browser.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onViewOrders}
              className="h-11 px-7 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white text-xs font-bold tracking-wider transition-colors cursor-pointer"
            >
              TRACK MY ORDER
            </button>
            <button
              type="button"
              onClick={onBackToShop}
              className="h-11 px-7 rounded-md bg-[#0B0B0D] hover:bg-[#222228] text-white text-xs font-bold tracking-wider transition-colors cursor-pointer"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-[1380px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <button
        type="button"
        onClick={onBackToShop}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-600 hover:text-[#C8102E] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Shop
      </button>

      <div className="mb-8">
        <p className="text-xs font-bold tracking-[0.22em] text-[#C8102E] uppercase">
          Secure Checkout
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B0B0D] mt-1">
          Complete Your Order
        </h1>
      </div>

      {enriched.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-lg p-10 text-center">
          <h2 className="font-display text-2xl font-bold text-[#0B0B0D]">Your cart is empty</h2>
          <p className="text-sm text-zinc-500 mt-1">
            Add cricket gear to your cart before proceeding to checkout.
          </p>
          <button
            type="button"
            onClick={onBackToShop}
            className="mt-5 h-10 px-6 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white text-xs font-bold tracking-wider cursor-pointer"
          >
            BROWSE PRODUCTS
          </button>

          {latestOrders.length > 0 && (
            <div className="mt-10 pt-8 border-t border-zinc-200 text-left max-w-xl mx-auto">
              <h3 className="font-display text-xl font-bold text-[#0B0B0D] mb-3">Recent Orders</h3>
              <ul className="space-y-2 text-sm">
                {latestOrders.slice(0, 3).map((ord) => (
                  <li
                    key={ord.orderNumber}
                    className="p-3 rounded-md bg-[#F4F4F6] flex items-center justify-between"
                  >
                    <div>
                      <p className="font-bold text-[#0B0B0D] tabular-nums">#{ord.orderNumber}</p>
                      <p className="text-xs text-zinc-500">
                        {ord.customer.city} · {ord.items.length} item(s)
                      </p>
                    </div>
                    <span className="font-extrabold text-[#C8102E] tabular-nums">
                      {formatPKR(ord.total)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Customer Information Form */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#0B0B0D]">
              Customer Information
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0B0B0D] mb-1.5" htmlFor="fullName">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  placeholder="e.g., Ali Hassan"
                  className="w-full h-11 px-3.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E]"
                />
                {errors.fullName && <p className="text-xs text-[#C8102E] mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B0B0D] mb-1.5" htmlFor="phone">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  placeholder="0300-0000000"
                  className="w-full h-11 px-3.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E] tabular-nums"
                />
                {errors.phone && <p className="text-xs text-[#C8102E] mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0B0B0D] mb-1.5" htmlFor="email">
                  Email Address (Optional)
                </label>
                <input
                  id="email"
                  type="email"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full h-11 px-3.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E]"
                />
                {errors.email && <p className="text-xs text-[#C8102E] mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B0B0D] mb-1.5" htmlFor="city">
                  City *
                </label>
                <select
                  id="city"
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  className="w-full h-11 px-3.5 text-sm bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E]"
                >
                  {PAKISTAN_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B0B0D] mb-1.5" htmlFor="address">
                  Complete Street Address *
                </label>
                <input
                  id="address"
                  type="text"
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  placeholder="House #, Street, Area / Sector"
                  className="w-full h-11 px-3.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E]"
                />
                {errors.address && <p className="text-xs text-[#C8102E] mt-1">{errors.address}</p>}
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B0B0D] mb-1.5" htmlFor="postalCode">
                  Postal Code
                </label>
                <input
                  id="postalCode"
                  type="text"
                  value={customer.postalCode}
                  onChange={(e) => setCustomer({ ...customer, postalCode: e.target.value })}
                  placeholder="54000"
                  className="w-full h-11 px-3.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E] tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B0B0D] mb-1.5" htmlFor="notes">
                Order Notes (Optional)
              </label>
              <textarea
                id="notes"
                rows={2}
                value={customer.notes}
                onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                placeholder="Preferred delivery timing or bat weight preference..."
                className="w-full p-3.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E]"
              />
            </div>

            {/* Payment Method */}
            <div className="pt-2 space-y-3">
              <h3 className="font-display text-xl font-bold text-[#0B0B0D]">Payment Method</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'cod' })}
                  className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                    customer.paymentMethod === 'cod'
                      ? 'border-[#C8102E] bg-[#C8102E]/5'
                      : 'border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm text-[#0B0B0D]">
                    <Banknote className="w-4 h-4 text-[#C8102E]" />
                    Cash on Delivery (COD)
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">
                    Pay in PKR when your parcel arrives at your doorstep.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'easypaisa' })}
                  className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                    customer.paymentMethod === 'easypaisa'
                      ? 'border-emerald-600 bg-emerald-50/70'
                      : 'border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm text-emerald-800">
                    <Smartphone className="w-4 h-4 text-emerald-600" />
                    Easypaisa
                  </div>
                  <p className="text-xs text-zinc-600 mt-1 tabular-nums">
                    {storeSettings.easypaisaNumber}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'jazzcash' })}
                  className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                    customer.paymentMethod === 'jazzcash'
                      ? 'border-[#C8102E] bg-[#C8102E]/5'
                      : 'border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm text-[#C8102E]">
                    <Smartphone className="w-4 h-4 text-[#C8102E]" />
                    JazzCash
                  </div>
                  <p className="text-xs text-zinc-600 mt-1 tabular-nums">
                    {storeSettings.jazzcashNumber}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'bank-transfer' })}
                  className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                    customer.paymentMethod === 'bank-transfer'
                      ? 'border-[#D4A017] bg-amber-50/70'
                      : 'border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm text-[#0B0B0D]">
                    <CreditCard className="w-4 h-4 text-[#D4A017]" />
                    Bank Transfer
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">{storeSettings.bankTitle}</p>
                </button>
              </div>

              {customer.paymentMethod !== 'cod' && (
                <div className="p-4 rounded-lg bg-[#F4F4F6] border border-zinc-200 space-y-3 text-xs">
                  <div>
                    <p className="font-bold text-[#0B0B0D]">Send Payment To:</p>
                    {customer.paymentMethod === 'easypaisa' && (
                      <p className="text-zinc-700 mt-0.5 tabular-nums">
                        Easypaisa · <strong>{storeSettings.easypaisaTitle}</strong> ·{' '}
                        {storeSettings.easypaisaNumber}
                      </p>
                    )}
                    {customer.paymentMethod === 'jazzcash' && (
                      <p className="text-zinc-700 mt-0.5 tabular-nums">
                        JazzCash · <strong>{storeSettings.jazzcashTitle}</strong> ·{' '}
                        {storeSettings.jazzcashNumber}
                      </p>
                    )}
                    {customer.paymentMethod === 'bank-transfer' && (
                      <p className="text-zinc-700 mt-0.5">
                        <strong>{storeSettings.bankTitle}</strong> · {storeSettings.bankName}
                      </p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-[#0B0B0D] mb-1">
                        Transaction ID / Ref # (Optional)
                      </label>
                      <input
                        type="text"
                        value={customer.paymentReference ?? ''}
                        onChange={(e) =>
                          setCustomer({ ...customer, paymentReference: e.target.value })
                        }
                        placeholder="e.g. TXN-8849201"
                        className="w-full h-10 px-3 bg-white border border-zinc-300 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#0B0B0D] mb-1">
                        Upload Screenshot Proof (Optional)
                      </label>
                      <label className="h-10 px-3 bg-white border border-dashed border-zinc-400 rounded-md flex items-center gap-2 cursor-pointer hover:border-[#C8102E] truncate">
                        <Upload className="w-3.5 h-3.5 text-[#C8102E] shrink-0" />
                        <span className="truncate text-zinc-700">
                          {customer.paymentProofName || 'Choose screenshot image...'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleProofUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                  {proofError && <p className="text-[#C8102E] font-semibold">{proofError}</p>}
                  {customer.paymentProofDataUrl && (
                    <img
                      src={customer.paymentProofDataUrl}
                      alt="Uploaded payment proof preview"
                      className="w-28 h-20 object-cover rounded border border-zinc-300"
                    />
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 space-y-5 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl font-bold text-[#0B0B0D]">Order Summary</h2>

            <ul className="divide-y divide-zinc-100 max-h-72 overflow-y-auto pr-1">
              {enriched.map(({ product, variant, quantity, customPrint }) => (
                <li
                  key={`${product.id}-${variant}-${customPrint ?? ''}`}
                  className="py-3 flex gap-3 items-center"
                >
                  <div className="w-16 h-12 rounded bg-[#F4F4F6] overflow-hidden shrink-0 border border-zinc-200">
                    <ProductMedia
                      image={product.image}
                      artwork={product.artwork}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-[#0B0B0D] truncate">{product.name}</p>
                    <p className="text-xs text-zinc-500">
                      {variant} · Qty {quantity}
                    </p>
                    {customPrint && (
                      <p className="text-[11px] font-semibold text-[#C8102E] truncate">
                        Print: {customPrint}
                      </p>
                    )}
                  </div>
                  <span className="text-sm font-bold text-[#0B0B0D] tabular-nums shrink-0">
                    {formatPKR(product.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-zinc-200 space-y-2 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal</span>
                <span className="font-semibold tabular-nums">{formatPKR(subtotal)}</span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Product Savings</span>
                  <span className="font-semibold tabular-nums">- {formatPKR(savings)}</span>
                </div>
              )}
              {promoDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon ({appliedPromo})</span>
                  <span className="font-semibold tabular-nums">- {formatPKR(promoDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-600">
                <span>Delivery (All Pakistan)</span>
                <span className="font-bold text-[#0B0B0D]">FREE</span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-[#0B0B0D] pt-2 border-t border-zinc-200">
                <span>Total</span>
                <span className="text-[#C8102E] tabular-nums">{formatPKR(finalTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white font-bold text-sm tracking-wider transition-colors cursor-pointer"
            >
              PLACE ORDER ({formatPKR(finalTotal)})
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500 pt-1">
              <span className="inline-flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#C8102E]" />
                2–4 Days Nationwide
              </span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4A017]" />
                7-Day Easy Exchange
              </span>
            </div>
          </aside>
        </form>
      )}
    </section>
  );
};
