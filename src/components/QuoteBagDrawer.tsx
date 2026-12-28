import { AnimatePresence, motion } from 'framer-motion';
import {
  Mail,
  MessageCircle,
  Phone,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import type { QuoteItem } from '../types/quote';
import {
  callStoreOwner,
  formatCurrency,
  sendOwnerEmail,
  whatsappStoreOwner,
} from '../utils/contactActions';

interface QuoteBagDrawerProps {
  open: boolean;
  items: QuoteItem[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export function QuoteBagDrawer({
  open,
  items,
  onClose,
  onRemoveItem,
  onClearAll,
}: QuoteBagDrawerProps) {
  const pricedItems = items.filter((item) => typeof item.estimatedPrice === 'number');
  const serviceCount = items.filter((item) => item.kind === 'service').length;
  const salesNetTotal = pricedItems.reduce((acc, item) => acc + (item.estimatedPrice ?? 0), 0);

  const buildCombinedSummary = () => {
    const itemLines = items.map((item, idx) => {
      const tag =
        item.kind === 'service'
          ? 'Quote on Inspection'
          : (item.priceLabel ?? formatCurrency(item.estimatedPrice ?? 0));
      return `${idx + 1}. [${item.kind.toUpperCase()}] ${item.title} — ${item.subtitle} (${tag})`;
    });

    const summaryFooter = [
      pricedItems.length > 0
        ? `Estimated Sales / Exchange Net Total: ${formatCurrency(Math.max(0, salesNetTotal))}`
        : null,
      serviceCount > 0
        ? `Service Inquiries Included: ${serviceCount} (Quote upon inspection)`
        : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `Hello ${STORE_CONFIG.ownerName},\n\nI assembled the following inquiry on the ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix} website:\n\n${itemLines.join(
      '\n'
    )}\n\n${summaryFooter}\n\nPlease confirm availability, best store offer, and appointment details.\n\nThank you!`;
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-white/10 bg-[#0A0B0F] text-white shadow-2xl"
            aria-label="Quick quote bag"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0071E3]/20 text-[#64B5FF]">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    Your Instant Inquiry Bag
                  </h3>
                  <p className="text-[11px] text-zinc-400">
                    Send everything to {STORE_CONFIG.ownerName} in 1 click
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inquiry bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-300 hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-zinc-400">
                    <ShoppingBag className="h-6 w-6" />
                  </span>
                  <p className="font-display mt-4 text-base font-semibold text-white">
                    Your inquiry bag is empty
                  </p>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-zinc-400">
                    Tap the bag icon on any Apple product, trade-in estimate, or repair service to
                    bundle them and send directly to {STORE_CONFIG.ownerName} in one click.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-white/[0.09] bg-white/[0.03] p-4"
                    >
                      <div className="min-w-0">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                            item.kind === 'sales'
                              ? 'bg-[#0071E3]/20 text-[#75BDFF]'
                              : item.kind === 'service'
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {item.kind}
                        </span>
                        <p className="mt-1.5 text-sm font-bold text-white">{item.title}</p>
                        <p className="text-xs text-zinc-400">{item.subtitle}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        {item.kind === 'service' ? (
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                            On Inspection
                          </span>
                        ) : (
                          <span
                            className={`text-sm font-bold tabular-nums ${
                              (item.estimatedPrice ?? 0) < 0 ? 'text-emerald-400' : 'text-white'
                            }`}
                          >
                            {item.priceLabel ?? formatCurrency(item.estimatedPrice ?? 0)}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="text-zinc-500 transition hover:text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}

                  <button
                    type="button"
                    onClick={onClearAll}
                    className="text-xs font-medium text-zinc-400 underline-offset-4 hover:text-white hover:underline cursor-pointer"
                  >
                    Clear all items
                  </button>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="pb-safe border-t border-white/10 bg-[#08090D] px-5 pt-4">
                {pricedItems.length > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-zinc-400">
                      Sales / Exchange Estimate (INR)
                    </span>
                    <span className="font-display text-2xl font-bold text-white tabular-nums">
                      {formatCurrency(Math.max(0, salesNetTotal))}
                    </span>
                  </div>
                )}
                {serviceCount > 0 && (
                  <p className="mt-1 text-xs text-emerald-300">
                    {serviceCount} service {serviceCount === 1 ? 'request' : 'requests'} included
                    (exact guidance on inspection)
                  </p>
                )}

                <div className="mt-4 flex flex-col gap-2">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() =>
                      sendOwnerEmail(
                        `Combined Inquiry (${items.length} items) — ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix}`,
                        buildCombinedSummary()
                      )
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0071E3] py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,113,227,0.45)] transition hover:bg-[#147CE5] cursor-pointer"
                  >
                    <Mail className="h-4 w-4" />
                    <span>1-Click Mail to {STORE_CONFIG.ownerName}</span>
                  </motion.button>

                  <div className="grid grid-cols-2 gap-2">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => whatsappStoreOwner(buildCombinedSummary())}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-green-400/30 bg-green-500/15 py-2.5 text-xs font-semibold text-green-300 cursor-pointer"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Send via WhatsApp</span>
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => callStoreOwner('Inquiry Bag')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/15 py-2.5 text-xs font-semibold text-emerald-300 cursor-pointer"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call Owner</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
