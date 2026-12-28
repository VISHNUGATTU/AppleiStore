import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import {
  TRADE_IN_CONDITIONS,
  TRADE_IN_DEVICES,
  type TradeInCondition,
} from '../data/catalogData';
import { STORE_CONFIG } from '../config/storeConfig';
import type { QuoteItem } from '../types/quote';
import {
  callStoreOwner,
  formatCurrency,
  sendOwnerEmail,
  whatsappStoreOwner,
} from '../utils/contactActions';

interface TradeInCalculatorProps {
  bagIds: Set<string>;
  onToggleBagItem: (item: QuoteItem) => void;
}

export function TradeInCalculator({ bagIds, onToggleBagItem }: TradeInCalculatorProps) {
  const [selectedDeviceId, setSelectedDeviceId] = useState(TRADE_IN_DEVICES[0].id);
  const [conditionId, setConditionId] = useState<TradeInCondition['id']>('flawless');

  const selectedDevice =
    TRADE_IN_DEVICES.find((d) => d.id === selectedDeviceId) ?? TRADE_IN_DEVICES[0];
  const selectedCondition =
    TRADE_IN_CONDITIONS.find((c) => c.id === conditionId) ?? TRADE_IN_CONDITIONS[0];

  const estimatedCredit = Math.round((selectedDevice.maxCredit * selectedCondition.multiplier) / 100) * 100;
  const bagKey = `tradein-${selectedDevice.id}-${selectedCondition.id}`;
  const isInBag = bagIds.has(bagKey);

  const handleEmailTradeIn = () => {
    sendOwnerEmail(
      `Trade-In Valuation: ${selectedDevice.name} (${selectedCondition.label})`,
      `Hello ${STORE_CONFIG.ownerName},\n\nI'd like to trade in my existing device at ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix} for instant exchange credit:\n\n• Current Device: ${selectedDevice.name} (${selectedDevice.category})\n• Condition: ${selectedCondition.label} — ${selectedCondition.description}\n• Estimated Website Credit: ${formatCurrency(estimatedCredit)}\n• Device I want to upgrade to: (please specify or let's discuss)\n\nPlease confirm my exact exchange value!\n\nThank you!`
    );
  };

  const handleWhatsAppTradeIn = () => {
    whatsappStoreOwner(
      `Hi ${STORE_CONFIG.ownerName}! I'd like to trade in my *${selectedDevice.name}* (${selectedCondition.label} condition). The estimator showed *${formatCurrency(estimatedCredit)}* exchange credit — can we lock in an exact offer?`
    );
  };

  const handleAddTradeInToBag = () => {
    onToggleBagItem({
      id: bagKey,
      kind: 'trade-in',
      title: `Trade-In: ${selectedDevice.name}`,
      subtitle: `${selectedCondition.label} condition · Estimated Credit`,
      estimatedPrice: -estimatedCredit,
      priceLabel: `-${formatCurrency(estimatedCredit)} credit`,
    });
  };

  return (
    <section
      id="trade-in"
      className="scroll-mt-16 relative bg-[#F5F5F7] py-20 text-[#1D1D1F] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative & Configurator */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#0071E3]">
              <RefreshCw className="h-3.5 w-3.5" />
              Instant Apple Trade-In (INR)
            </span>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl lg:text-5xl">
              Turn the device you have
              <span className="text-zinc-500"> into the one you want.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              Exchange your old iPhone, MacBook, iPad, Apple Watch, or flagship Android phone for
              instant rupee credit toward your new Apple purchase — or recycle any old device for
              free.
            </p>

            {/* Step 1: Select Device */}
            <div className="mt-8 rounded-3xl border border-black/[0.06] bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.04)] sm:p-6">
              <label
                htmlFor="tradein-device-select"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500"
              >
                1. Choose Your Current Device
              </label>
              <select
                id="tradein-device-select"
                value={selectedDeviceId}
                onChange={(e) => setSelectedDeviceId(e.target.value)}
                className="mt-2.5 w-full rounded-2xl border border-zinc-200 bg-[#F5F5F7] px-4 py-3.5 text-sm font-semibold text-[#1D1D1F] outline-none transition focus:border-[#0071E3] focus:bg-white focus:ring-4 focus:ring-[#0071E3]/15"
              >
                {TRADE_IN_DEVICES.map((device) => (
                  <option key={device.id} value={device.id}>
                    {device.category} — {device.name} (Up to {formatCurrency(device.maxCredit)})
                  </option>
                ))}
              </select>

              {/* Step 2: Select Condition */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                  2. Select Device Condition
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {TRADE_IN_CONDITIONS.map((cond) => {
                    const active = cond.id === conditionId;
                    return (
                      <motion.button
                        key={cond.id}
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setConditionId(cond.id)}
                        className={`rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                          active
                            ? 'border-[#0071E3] bg-[#0071E3]/[0.06] shadow-[0_0_0_1px_#0071E3]'
                            : 'border-zinc-200 bg-[#FAFAFC] hover:border-zinc-300 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-[#1D1D1F]">{cond.label}</span>
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              active
                                ? 'border-[#0071E3] bg-[#0071E3] text-white'
                                : 'border-zinc-300 bg-white'
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-snug text-zinc-500">
                          {cond.description}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Live Valuation Card */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[32px] bg-[#0A0B0F] p-6 text-white shadow-[0_28px_80px_rgba(0,0,0,0.18)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#0071E3]/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#D4B996]/18 blur-3xl"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-[11px] font-semibold text-[#75BDFF]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live INR Estimate
                  </span>
                  <span className="text-xs text-zinc-400">{selectedDevice.category}</span>
                </div>

                <p className="mt-5 text-sm font-medium text-zinc-400">
                  Estimated Instant Exchange Credit
                </p>
                <motion.div
                  key={estimatedCredit}
                  initial={{ opacity: 0, scale: 0.92, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  className="font-display mt-1 text-5xl font-extrabold tracking-tight text-white sm:text-6xl tabular-nums"
                >
                  {formatCurrency(estimatedCredit)}
                </motion.div>

                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-xs text-zinc-300">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Device</span>
                    <span className="font-semibold text-white">{selectedDevice.name}</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="text-zinc-400">Condition</span>
                    <span className="font-semibold text-emerald-300">{selectedCondition.label}</span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2 text-xs text-zinc-300">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>Instant deduction off your new Apple device in-store</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#5EB0FF]" />
                    <span>Secure data wipe & complimentary transfer to your new device</span>
                  </li>
                </ul>

                {/* Direct 1-Click Owner Actions */}
                <div className="mt-6 flex flex-col gap-2.5">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleEmailTradeIn}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0071E3] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(0,113,227,0.45)] transition hover:bg-[#147CE5] cursor-pointer"
                  >
                    <Mail className="h-4 w-4" />
                    <span>1-Click Mail Trade-In to {STORE_CONFIG.ownerName}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.button>

                  <div className="grid grid-cols-3 gap-2">
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      onClick={handleWhatsAppTradeIn}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-green-400/30 bg-green-500/12 py-2.5 text-xs font-semibold text-green-300 transition hover:bg-green-500/20 cursor-pointer"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      onClick={() => callStoreOwner(`Trade-In ${selectedDevice.name}`)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/12 py-2.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20 cursor-pointer"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call</span>
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      onClick={handleAddTradeInToBag}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-semibold transition cursor-pointer ${
                        isInBag
                          ? 'border-[#2997FF] bg-[#2997FF]/20 text-[#75BDFF]'
                          : 'border-white/15 bg-white/[0.06] text-zinc-200 hover:bg-white/[0.12]'
                      }`}
                    >
                      {isInBag ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <ShoppingBag className="h-3.5 w-3.5" />
                      )}
                      <span>{isInBag ? 'Added' : 'Bag'}</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
