import { Package, Search, Truck, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { OrderRecord, OrderStatus } from '../types';
import { formatBDT } from '../utils/storage';

interface OrderTrackerModalProps {
  open: boolean;
  initialTab: 'track' | 'manage';
  initialOrderId?: string;
  orders: OrderRecord[];
  onClose: () => void;
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
}

const TIMELINE_STEPS: OrderStatus[] = [
  'Confirmed',
  'Packed',
  'Out for Delivery',
  'Delivered',
];

export function OrderTrackerModal({
  open,
  initialTab,
  initialOrderId,
  orders,
  onClose,
  onUpdateStatus,
}: OrderTrackerModalProps) {
  const [tab, setTab] = useState<'track' | 'manage'>(initialTab);
  const [query, setQuery] = useState(initialOrderId || orders[0]?.id || 'BL-2026-1001');
  const [searchedId, setSearchedId] = useState(
    initialOrderId || orders[0]?.id || 'BL-2026-1001'
  );

  if (!open) return null;

  const matchedOrder = orders.find(
    (o) =>
      o.id.toLowerCase() === searchedId.trim().toLowerCase() ||
      o.phone === searchedId.trim()
  );

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setSearchedId(query);
  };

  const activeStepIdx = matchedOrder
    ? TIMELINE_STEPS.indexOf(matchedOrder.status)
    : -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Order Tracking and Management"
    >
      <div className="relative w-full max-w-3xl bg-white sm:rounded-2xl shadow-2xl border border-zinc-200 overflow-hidden my-auto max-h-[100dvh] sm:max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 p-1 bg-zinc-100 rounded-lg">
            <button
              type="button"
              onClick={() => setTab('track')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                tab === 'track'
                  ? 'bg-white text-[#111111] shadow-xs'
                  : 'text-zinc-600 hover:text-[#111111]'
              }`}
            >
              Track Order
            </button>
            <button
              type="button"
              onClick={() => setTab('manage')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                tab === 'manage'
                  ? 'bg-white text-[#111111] shadow-xs'
                  : 'text-zinc-600 hover:text-[#111111]'
              }`}
            >
              Store Orders ({orders.length})
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close order tracker"
            className="w-9 h-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-[#111111] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {tab === 'track' ? (
            <div>
              <h2 className="font-display text-xl font-semibold text-[#111111]">
                Track Your Shipment
              </h2>
              <p className="text-sm text-zinc-500 mt-1">
                Enter your Order ID (e.g. <span className="font-mono">BL-2026-1001</span>) or
                registered phone number.
              </p>

              <form onSubmit={handleSearch} className="mt-4 flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Order ID or Phone Number"
                    className="w-full h-11 pl-10 pr-4 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 h-11 rounded-lg bg-[#111111] text-white text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Check Status
                </button>
              </form>

              {orders.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                  <span>Recent:</span>
                  {orders.slice(0, 4).map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => {
                        setQuery(o.id);
                        setSearchedId(o.id);
                      }}
                      className="underline underline-offset-4 hover:text-[#111111] tabular-nums cursor-pointer"
                    >
                      {o.id}
                    </button>
                  ))}
                </div>
              )}

              {matchedOrder ? (
                <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-5 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
                    <div>
                      <p className="text-xs text-zinc-500">
                        Order <span className="font-semibold text-[#111111] tabular-nums">{matchedOrder.id}</span> ·{' '}
                        {new Date(matchedOrder.createdAt).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </p>
                      <p className="font-display text-lg font-semibold text-[#111111] mt-0.5">
                        {matchedOrder.customerName} — {matchedOrder.area}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-zinc-500">{matchedOrder.paymentMethod}</p>
                      <p className="text-base font-semibold text-[#111111] tabular-nums">
                        {formatBDT(matchedOrder.total)}
                      </p>
                    </div>
                  </div>

                  {matchedOrder.status === 'Cancelled' ? (
                    <div className="p-4 rounded-lg border border-red-200 bg-red-50 text-sm text-red-700 font-medium">
                      This order has been cancelled. Contact support if you need assistance.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {TIMELINE_STEPS.map((step, idx) => {
                        const completed = idx <= activeStepIdx;
                        return (
                          <div
                            key={step}
                            className={`p-3 rounded-lg border ${
                              completed
                                ? 'border-[#111111] bg-white'
                                : 'border-zinc-200 bg-zinc-100/60 opacity-65'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111111]">
                              {idx === 2 ? (
                                <Truck className="w-3.5 h-3.5" />
                              ) : (
                                <Package className="w-3.5 h-3.5" />
                              )}
                              <span>{step}</span>
                            </div>
                            <p className="text-[11px] text-zinc-500 mt-1">
                              {completed ? 'Completed' : 'Pending'}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Items in Package
                    </p>
                    <ul className="divide-y divide-zinc-200 text-sm">
                      {matchedOrder.items.map((item) => (
                        <li key={item.key} className="py-2 flex justify-between">
                          <span>
                            {item.name} ({item.colorName}, {item.size}) × {item.quantity}
                          </span>
                          <span className="font-semibold tabular-nums">
                            {formatBDT(item.price * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="mt-6 p-6 rounded-xl border border-zinc-200 text-center text-sm text-zinc-500">
                  No order found matching &ldquo;{searchedId}&rdquo;. Check your Order ID or phone
                  number and try again.
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#111111]">
                    Store Orders Console
                  </h2>
                  <p className="text-sm text-zinc-500">
                    Update fulfillment status for customer orders.
                  </p>
                </div>
              </div>

              {orders.length === 0 ? (
                <p className="text-sm text-zinc-500 py-8 text-center">
                  No orders recorded yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-4 rounded-xl border border-zinc-200 bg-zinc-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span className="font-semibold text-[#111111] tabular-nums">
                            {order.id}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{order.phone}</span>
                          <span aria-hidden="true">·</span>
                          <span>{order.paymentMethod}</span>
                        </div>
                        <p className="text-sm font-semibold text-[#111111] mt-1">
                          {order.customerName} — {order.area}
                        </p>
                        <p className="text-xs text-zinc-500 mt-0.5 tabular-nums">
                          {order.items.reduce((s, i) => s + i.quantity, 0)} item(s) · Total{' '}
                          {formatBDT(order.total)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <label className="sr-only" htmlFor={`status-${order.id}`}>
                          Order status for {order.id}
                        </label>
                        <select
                          id={`status-${order.id}`}
                          value={order.status}
                          onChange={(e) =>
                            onUpdateStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="h-9 px-3 rounded-lg border border-zinc-300 bg-white text-xs font-medium text-[#111111] focus:outline-none focus:border-[#111111]"
                        >
                          <option value="Confirmed">Confirmed</option>
                          <option value="Packed">Packed</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
