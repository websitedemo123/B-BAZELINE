import { Headphones, X } from 'lucide-react';
import { useState } from 'react';
import { buildWhatsAppOrderUrl } from '../utils/storage';

export function SupportWidget() {
  const [open, setOpen] = useState(false);

  const channels = [
    {
      name: 'Facebook',
      subtitle: 'Visit BAZELINE Page',
      href: 'https://www.facebook.com/',
      bg: '#1877F2',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      ),
    },
    {
      name: 'Messenger',
      subtitle: 'Chat with Support',
      href: 'https://www.messenger.com/',
      bg: '#0084FF',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.145 2 11.259c0 2.913 1.454 5.512 3.726 7.21V22l3.405-1.869c.909.252 1.872.388 2.869.388 5.523 0 10-4.145 10-9.259C22 6.145 17.523 2 12 2zm1.064 12.463-2.548-2.716-4.97 2.716 5.467-5.803 2.61 2.716 4.908-2.716-5.467 5.803z" />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      subtitle: 'Direct Order & Help',
      href: buildWhatsAppOrderUrl(
        'Assalamu Alaikum BAZELINE Support! I need help with an order.'
      ),
      bg: '#25D366',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 2a10 10 0 0 0-8.604 15.106L2 22l5.025-1.318A10 10 0 1 0 12 2z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div
          className="w-60 rounded-2xl bg-white border border-zinc-200 shadow-xl p-2 space-y-1"
          role="menu"
          aria-label="Customer support channels"
        >
          <div className="px-3 py-2 border-b border-zinc-100">
            <p className="text-xs font-semibold text-[#111111]">BAZELINE Support</p>
            <p className="text-[11px] text-zinc-500">Connect with us directly</p>
          </div>

          {channels.map((ch) => (
            <a
              key={ch.name}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-2.5 py-2 rounded-xl hover:bg-zinc-50 transition-colors"
              role="menuitem"
            >
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: ch.bg }}
              >
                {ch.icon}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#111111]">{ch.name}</p>
                <p className="text-[11px] text-zinc-500 truncate">{ch.subtitle}</p>
              </div>
            </a>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close support menu' : 'Open customer support'}
        aria-expanded={open}
        className="h-12 px-4 rounded-full bg-[#111111] text-white shadow-lg hover:bg-zinc-800 transition-all flex items-center gap-2 cursor-pointer"
      >
        {open ? (
          <X className="w-5 h-5" />
        ) : (
          <>
            <Headphones className="w-4 h-4" />
            <span className="text-xs font-medium whitespace-nowrap">Support</span>
          </>
        )}
      </button>
    </div>
  );
}
