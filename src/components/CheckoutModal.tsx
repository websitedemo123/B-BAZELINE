import { CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { DELIVERY_FEES, FREE_SHIPPING_THRESHOLD } from '../data/catalog';
import { CartItem, DeliveryZone, OrderRecord, PaymentMethod } from '../types';
import { calculateComboDiscount, formatBDT } from '../utils/storage';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onPlaceOrder: (order: OrderRecord) => void;
  onTrackCreatedOrder: (orderId: string) => void;
}

export function CheckoutModal({
  open,
  items,
  onClose,
  onPlaceOrder,
  onTrackCreatedOrder,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZone>('inside-dhaka');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash on Delivery');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((s, item) => s + item.price * item.quantity, 0);
  const combo = calculateComboDiscount(items);
  const promoDiscount =
    appliedCoupon === 'BAZE10'
      ? Math.round(Math.max(0, subtotal - combo.amount) * 0.1)
      : 0;
  const discountAmount = combo.amount + promoDiscount;
  const qualifiesFreeDelivery = subtotal >= FREE_SHIPPING_THRESHOLD;
  const deliveryFee = qualifiesFreeDelivery ? 0 : DELIVERY_FEES[deliveryZone];
  const total = Math.max(0, subtotal - discountAmount + deliveryFee);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'BAZE10') {
      setAppliedCoupon('BAZE10');
      setCouponError('');
    } else {
      setAppliedCoupon(null);
      setCouponError('Invalid code. Try BAZE10 for 10% off.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s-]/g, '');
    if (customerName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^01[3-9]\d{8}$/.test(cleanedPhone)) {
      setFormError('Enter a valid 11-digit Bangladesh mobile number (e.g. 017XXXXXXXX).');
      return;
    }
    if (!area.trim() || !address.trim()) {
      setFormError('Please complete your delivery area and street address.');
      return;
    }

    setFormError('');
    const orderId = `BL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: OrderRecord = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      phone: cleanedPhone,
      address: address.trim(),
      area: area.trim(),
      deliveryZone,
      paymentMethod,
      couponCode: appliedCoupon || undefined,
      comboDiscount: combo.amount,
      discountAmount,
      subtotal,
      deliveryFee,
      total,
      status: 'Confirmed',
      items: [...items],
      note: note.trim() || undefined,
    };

    onPlaceOrder(newOrder);
    setConfirmedOrder(newOrder);
  };

  const handleResetAndClose = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <div className="relative w-full max-w-4xl bg-white sm:rounded-2xl shadow-2xl border border-zinc-200 overflow-hidden my-auto max-h-[100dvh] sm:max-h-[92vh] flex flex-col">
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-zinc-500">BAZELINE Checkout</p>
            <h2 className="font-display text-lg font-semibold text-[#111111]">
              {confirmedOrder ? 'Order Confirmation Receipt' : 'Shipping & Payment'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close checkout"
            className="w-9 h-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-[#111111] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-6 sm:p-10 overflow-y-auto">
            <div className="max-w-xl mx-auto text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <p className="mt-3 text-xs font-medium uppercase tracking-wider text-emerald-700">
                Order #{confirmedOrder.id} Confirmed — Preparing Shipment
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#111111] mt-1">
                Thank you, {confirmedOrder.customerName}
              </h3>
              <p className="text-sm text-zinc-600 mt-2">
                We&apos;ve registered your {confirmedOrder.paymentMethod} order for{' '}
                <span className="font-medium text-[#111111]">{confirmedOrder.area}</span>. Our
                team will confirm dispatch on{' '}
                <span className="font-medium text-[#111111] tabular-nums">
                  {confirmedOrder.phone}
                </span>
                .
              </p>
            </div>

            <div className="mt-8 max-w-xl mx-auto rounded-xl border border-zinc-200 bg-zinc-50 p-5 space-y-4">
              <div className="flex justify-between text-xs text-zinc-500 border-b border-zinc-200 pb-3">
                <span>Order Reference</span>
                <span className="font-semibold text-[#111111] tabular-nums">
                  {confirmedOrder.id}
                </span>
              </div>

              <ul className="divide-y divide-zinc-200 text-sm">
                {confirmedOrder.items.map((item) => (
                  <li key={item.key} className="py-2.5 flex justify-between gap-4">
                    <div>
                      <p className="font-medium text-[#111111]">
                        {item.name} × {item.quantity}
                      </p>
                      <p className="text-xs text-zinc-500">
                        {item.colorName} · Size {item.size}
                      </p>
                    </div>
                    <span className="font-semibold text-[#111111] tabular-nums">
                      {formatBDT(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-zinc-200 space-y-1.5 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatBDT(confirmedOrder.subtotal)}</span>
                </div>
                {confirmedOrder.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Promo ({confirmedOrder.couponCode})</span>
                    <span className="tabular-nums">
                      -{formatBDT(confirmedOrder.discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-600">
                  <span>Delivery</span>
                  <span className="tabular-nums">
                    {confirmedOrder.deliveryFee === 0
                      ? 'Free'
                      : formatBDT(confirmedOrder.deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-semibold text-[#111111] pt-2 border-t border-zinc-200">
                  <span>Total Payable ({confirmedOrder.paymentMethod})</span>
                  <span className="tabular-nums">{formatBDT(confirmedOrder.total)}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 max-w-xl mx-auto flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  const id = confirmedOrder.id;
                  handleResetAndClose();
                  onTrackCreatedOrder(id);
                }}
                className="flex-1 h-11 rounded-lg bg-[#111111] text-white text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Track Order Status
              </button>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="flex-1 h-11 rounded-lg border border-zinc-300 text-sm font-medium text-[#111111] hover:bg-zinc-50 transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
            {/* Customer & Delivery Details */}
            <div className="lg:col-span-7 p-6 space-y-5 border-b lg:border-b-0 lg:border-r border-zinc-200">
              {formError && (
                <div className="p-3 rounded-lg border border-red-200 bg-red-50 text-xs font-medium text-red-700">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Farhan Sadik"
                    className="w-full h-11 px-3.5 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full h-11 px-3.5 rounded-lg border border-zinc-300 text-sm tabular-nums focus:outline-none focus:border-[#111111]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Delivery Zone *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryZone('inside-dhaka')}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      deliveryZone === 'inside-dhaka'
                        ? 'border-[#111111] bg-zinc-50'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <p className="text-xs font-semibold text-[#111111]">Inside Dhaka</p>
                    <p className="text-xs text-zinc-500 mt-0.5 tabular-nums">
                      {qualifiesFreeDelivery ? 'Free (24 hrs)' : 'Tk 70 · Same/Next Day'}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryZone('outside-dhaka')}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      deliveryZone === 'outside-dhaka'
                        ? 'border-[#111111] bg-zinc-50'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <p className="text-xs font-semibold text-[#111111]">Outside Dhaka</p>
                    <p className="text-xs text-zinc-500 mt-0.5 tabular-nums">
                      {qualifiesFreeDelivery ? 'Free (2–3 days)' : 'Tk 130 · 48–72 hrs'}
                    </p>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    City / Thana *
                  </label>
                  <input
                    type="text"
                    required
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. Dhanmondi, Dhaka"
                    className="w-full h-11 px-3.5 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Delivery Note (Optional)
                  </label>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Call before arrival"
                    className="w-full h-11 px-3.5 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#111111]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Full Street Address *
                </label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, Road, Block, Apartment"
                  className="w-full p-3.5 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    ['Cash on Delivery', 'bKash', 'Nagad', 'Card'] as PaymentMethod[]
                  ).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2.5 px-3 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        paymentMethod === method
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-500'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-5 p-6 bg-zinc-50 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-base font-semibold text-[#111111] mb-4">
                  Order Summary
                </h3>

                <ul className="divide-y divide-zinc-200 max-h-52 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <li key={item.key} className="py-2.5 flex justify-between gap-3 text-sm">
                      <div className="min-w-0">
                        <p className="font-medium text-[#111111] truncate">{item.name}</p>
                        <p className="text-xs text-zinc-500">
                          {item.colorName} · {item.size} × {item.quantity}
                        </p>
                      </div>
                      <span className="font-semibold text-[#111111] tabular-nums shrink-0">
                        {formatBDT(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Promo code */}
                <div className="mt-5 pt-4 border-t border-zinc-200">
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Try BAZE10"
                      className="flex-1 h-10 px-3 rounded-lg border border-zinc-300 bg-white text-xs uppercase focus:outline-none focus:border-[#111111]"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="px-4 h-10 rounded-lg border border-zinc-300 bg-white text-xs font-semibold text-[#111111] hover:bg-zinc-100 cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && (
                    <p className="text-xs text-[#8B2635] mt-1.5">{couponError}</p>
                  )}
                  {appliedCoupon && (
                    <p className="text-xs text-emerald-700 mt-1.5">
                      Code {appliedCoupon} applied — 10% savings!
                    </p>
                  )}
                </div>

                {/* Totals */}
                <div className="mt-5 pt-4 border-t border-zinc-200 space-y-2 text-sm">
                  <div className="flex justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatBDT(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Discount</span>
                      <span className="tabular-nums">-{formatBDT(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-600">
                    <span>Delivery Fee</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Free' : formatBDT(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#111111] pt-2 border-t border-zinc-200">
                    <span>Total Payable</span>
                    <span className="tabular-nums">{formatBDT(total)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  className="w-full h-12 rounded-lg bg-[#111111] text-white text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  Confirm Order · {formatBDT(total)}
                </button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-zinc-500">
                  <ShieldCheck className="w-4 h-4 text-zinc-400" />
                  <span>7-day size exchange · Pay cash at doorstep</span>
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
