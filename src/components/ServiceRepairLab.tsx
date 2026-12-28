import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Check,
  Clock,
  Cpu,
  Mail,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Wrench,
  X,
} from 'lucide-react';
import {
  PRE_SERVICE_CHECKLIST,
  REPAIR_SERVICES,
  SERVICE_DEVICES,
  type RepairServiceItem,
  type ServiceDeviceId,
} from '../data/catalogData';
import { STORE_CONFIG } from '../config/storeConfig';
import type { QuoteItem } from '../types/quote';
import {
  callStoreOwner,
  sendOwnerEmail,
  whatsappStoreOwner,
} from '../utils/contactActions';
import { InteractiveTiltCard } from './InteractiveTiltCard';

interface ServiceRepairLabProps {
  bagIds: Set<string>;
  onToggleBagItem: (item: QuoteItem) => void;
}

export function ServiceRepairLab({ bagIds, onToggleBagItem }: ServiceRepairLabProps) {
  const [activeDevice, setActiveDevice] = useState<ServiceDeviceId>('iphone');
  const [searchQuery, setSearchQuery] = useState('');
  const [pickupRequested, setPickupRequested] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredServices = useMemo(() => {
    if (normalizedQuery) {
      return REPAIR_SERVICES.filter(
        (s) =>
          s.title.toLowerCase().includes(normalizedQuery) ||
          s.description.toLowerCase().includes(normalizedQuery) ||
          s.group.toLowerCase().includes(normalizedQuery) ||
          s.includes.some((inc) => inc.toLowerCase().includes(normalizedQuery))
      );
    }
    return REPAIR_SERVICES.filter((s) => s.device === activeDevice);
  }, [activeDevice, normalizedQuery]);

  const completedCount = PRE_SERVICE_CHECKLIST.filter((c) => checkedSteps[c.id]).length;
  const checklistPct = Math.round((completedCount / PRE_SERVICE_CHECKLIST.length) * 100);

  const toggleStep = (id: string) => {
    setCheckedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="services"
      className="scroll-mt-16 relative overflow-hidden bg-[#050507] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Cleanroom Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[min(720px,100vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,113,227,0.18)_0%,rgba(48,209,88,0.06)_50%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Lab Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#30D158]">
            <Wrench className="h-3.5 w-3.5" />
            Complete Apple Service & Repair Directory
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Every possible Apple repair.
            <span className="text-zinc-400"> Built to factory spec.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Explore all{' '}
            <span className="font-semibold text-white">{REPAIR_SERVICES.length} specialized services</span>{' '}
            we perform across iPhone, MacBook, iPad, Apple Watch, AirPods, and our chip-level Lab.
            Every repair starts with a transparent inspection — contact{' '}
            <span className="font-medium text-zinc-200">{STORE_CONFIG.ownerName}</span> directly in
            1 click for exact guidance.
          </p>
        </motion.div>

        {/* Cinematic Repair Lab Banner with Live Diagnostic Laser Scanner */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65 }}
          className="relative mt-10 overflow-hidden rounded-[28px] border border-white/[0.11] bg-[#0A0B0F] shadow-[0_30px_100px_rgba(0,0,0,0.75)] sm:rounded-[34px]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[340px]">
              <img
                src="/images/service-repair-lab.jpg"
                alt="Precision Apple hardware service and diagnostics laboratory with microscope and ESD workbench"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0F] via-[#0A0B0F]/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0A0B0F]" />

              {/* Animated Diagnostic Scan Beam */}
              <div
                aria-hidden="true"
                className="animate-scan-line pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-[#2997FF]/35 to-transparent"
              >
                <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#64B5FF] to-transparent shadow-[0_0_16px_#2997FF]" />
              </div>

              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-[#2997FF]/35 bg-black/65 px-3.5 py-1.5 text-[11px] font-semibold text-[#75BDFF] backdrop-blur-xl">
                <Activity className="h-3.5 w-3.5 animate-pulse text-[#30D158]" />
                <span>ESD Cleanroom · 40-Point Live Diagnostics</span>
              </div>
            </div>

            {/* Lab Key Telemetry & Doorstep Pickup Control */}
            <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5">
              <div>
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  Why Apple owners trust our Lab
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                    <Clock className="h-4 w-4 text-[#5EB0FF]" />
                    <p className="mt-2 text-sm font-bold text-white">Same-Day</p>
                    <p className="text-[11px] text-zinc-400">Express screen & battery</p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                    <ShieldCheck className="h-4 w-4 text-[#30D158]" />
                    <p className="mt-2 text-sm font-bold text-white">Genuine-Grade</p>
                    <p className="text-[11px] text-zinc-400">Tested parts & warranty</p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                    <Cpu className="h-4 w-4 text-[#D4B996]" />
                    <p className="mt-2 text-sm font-bold text-white">Chip-Level</p>
                    <p className="text-[11px] text-zinc-400">Micro-soldering lab</p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                    <Activity className="h-4 w-4 text-[#BF5AF2]" />
                    <p className="mt-2 text-sm font-bold text-white">40-Point Check</p>
                    <p className="text-[11px] text-zinc-400">Honest upfront diagnosis</p>
                  </div>
                </div>
              </div>

              {/* Interactive Doorstep Pickup & Drop Switch */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0071E3]/20 text-[#64B5FF]">
                      <Truck className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-white sm:text-sm">
                        Add Doorstep Pickup & Drop
                      </p>
                      <p className="text-[11px] text-zinc-400">
                        Auto-included in your 1-click Mail or WhatsApp booking
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={pickupRequested}
                    onClick={() => setPickupRequested((v) => !v)}
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors cursor-pointer ${
                      pickupRequested ? 'bg-[#30D158]' : 'bg-zinc-700'
                    }`}
                  >
                    <motion.span
                      layout
                      transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                      className={`h-5 w-5 rounded-full bg-white shadow-md ${
                        pickupRequested ? 'ml-auto' : 'mr-auto'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Device Tabs + Quick Service Search Bar */}
        <div className="mt-10 flex flex-col gap-4">
          <div className="no-scrollbar flex items-stretch gap-2 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0">
            {SERVICE_DEVICES.map((device) => {
              const isActive = !normalizedQuery && activeDevice === device.id;
              return (
                <button
                  key={device.id}
                  onClick={() => {
                    setSearchQuery('');
                    setActiveDevice(device.id);
                  }}
                  className={`relative shrink-0 rounded-2xl px-4 py-3 text-left transition cursor-pointer lg:px-3.5 ${
                    isActive
                      ? 'text-white'
                      : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="serviceDeviceTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#0071E3] to-[#2997FF] shadow-[0_0_28px_rgba(0,113,227,0.42)]"
                    />
                  )}
                  <div className="relative z-10">
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-bold sm:text-sm">{device.label}</p>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          isActive ? 'bg-white/20 text-white' : 'bg-white/[0.08] text-zinc-300'
                        }`}
                      >
                        {device.count}
                      </span>
                    </div>
                    <p
                      className={`mt-0.5 text-[10px] sm:text-[11px] ${
                        isActive ? 'text-blue-100' : 'text-zinc-500'
                      }`}
                    >
                      {device.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Search Any Service Across All Apple Devices */}
          <div className="relative max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any repair across all devices (e.g., Screen, Battery, Face ID, Water, Logic Board)..."
              className="w-full rounded-2xl border border-white/12 bg-white/[0.04] py-3 pl-11 pr-10 text-xs text-white placeholder-zinc-500 outline-none transition focus:border-[#2997FF] focus:bg-white/[0.07] sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Service Cards Grid — Strictly ZERO Prices */}
        {filteredServices.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-white/10 bg-[#0B0C11] p-10 text-center">
            <p className="font-display text-lg font-bold text-white">
              Looking for a custom repair not listed?
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              Our lab handles almost every Apple hardware and software fault. Message{' '}
              {STORE_CONFIG.ownerName} directly and we will help immediately.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  sendOwnerEmail(
                    `Custom Repair Inquiry: ${searchQuery}`,
                    `Hello ${STORE_CONFIG.ownerName},\n\nI need help with the following Apple repair issue: ${searchQuery}\n\nDevice Model:\nDetails:\n\nPlease let me know how soon you can inspect it!`
                  )
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Mail {STORE_CONFIG.ownerName}</span>
              </button>
              <button
                type="button"
                onClick={() => callStoreOwner('Custom Repair')}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-5 py-2.5 text-xs font-semibold text-emerald-300 cursor-pointer"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call {STORE_CONFIG.ownerPhoneDisplay}</span>
              </button>
            </div>
          </div>
        ) : (
          <motion.div layout className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service, index) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={index}
                  pickupRequested={pickupRequested}
                  bagIds={bagIds}
                  onToggleBagItem={onToggleBagItem}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Interactive Pre-Service Preparation Checklist */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
          className="mt-12 rounded-[28px] border border-white/[0.09] bg-[#0B0C10] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5EB0FF]">
                Before You Drop Off Your Device
              </span>
              <h3 className="font-display mt-1.5 text-xl font-bold text-white sm:text-2xl">
                Interactive Pre-Service Checklist
              </h3>
              <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
                Tap each official Apple preparation step to speed up your express check-in.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 sm:self-auto">
              <div className="text-right">
                <p className="text-xs font-bold text-white">
                  {completedCount}/{PRE_SERVICE_CHECKLIST.length} Ready
                </p>
                <p className="text-[10px] text-zinc-400">
                  {checklistPct === 100 ? 'Ready for express drop-off!' : 'Tap items to check off'}
                </p>
              </div>
              <div className="relative h-10 w-10">
                <svg className="h-10 w-10 -rotate-90" viewBox="0 0 36 36">
                  <circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="3"
                  />
                  <motion.circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke={checklistPct === 100 ? '#30D158' : '#2997FF'}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="94.2"
                    animate={{ strokeDashoffset: 94.2 - (94.2 * checklistPct) / 100 }}
                    transition={{ duration: 0.4 }}
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white">
                  {checklistPct}%
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PRE_SERVICE_CHECKLIST.map((step) => {
              const checked = !!checkedSteps[step.id];
              return (
                <motion.button
                  key={step.id}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleStep(step.id)}
                  className={`flex flex-col rounded-2xl border p-4 text-left transition cursor-pointer ${
                    checked
                      ? 'border-emerald-500/45 bg-emerald-500/[0.09]'
                      : 'border-white/[0.08] bg-white/[0.03] hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border transition ${
                        checked
                          ? 'border-emerald-400 bg-emerald-400 text-black'
                          : 'border-white/25 bg-transparent text-transparent'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      {checked ? 'Done' : 'Step'}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-white">{step.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{step.detail}</p>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  service: RepairServiceItem;
  index: number;
  pickupRequested: boolean;
  bagIds: Set<string>;
  onToggleBagItem: (item: QuoteItem) => void;
}

function ServiceCard({
  service,
  index,
  pickupRequested,
  bagIds,
  onToggleBagItem,
}: ServiceCardProps) {
  const isInBag = bagIds.has(service.id);

  const handleBookMail = () => {
    sendOwnerEmail(
      `Service Booking: ${service.title}${pickupRequested ? ' (Doorstep Pickup)' : ''}`,
      `Hello ${STORE_CONFIG.ownerName},\n\nI would like to book the following Apple service at ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix}:\n\n• Service: ${service.title}\n• Category: ${service.group}\n• Typical Turnaround: ${service.turnaround}\n• Doorstep Pickup & Drop Requested: ${pickupRequested ? 'YES' : 'No (Walk-In)'}\n• Exact Device Model & Issue Notes: \n\nPlease inspect and confirm the earliest slot.\n\nThank you!`
    );
  };

  const handleBookWhatsApp = () => {
    whatsappStoreOwner(
      `Hi ${STORE_CONFIG.ownerName}! I'd like to book an Apple service:\n*${service.title}* (${service.turnaround})\nDoorstep Pickup & Drop: ${pickupRequested ? 'Yes' : 'Walk-in'}.\nWhen can I bring/send my device?`
    );
  };

  const handleToggleBag = () => {
    onToggleBagItem({
      id: service.id,
      kind: 'service',
      title: service.title,
      subtitle: `${service.group} · ${service.turnaround}${pickupRequested ? ' · Pickup & Drop' : ''}`,
      priceLabel: 'Quote on Inspection',
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="flex"
    >
      <InteractiveTiltCard
        delay={Math.min(index * 0.03, 0.18)}
        glowColor="rgba(48, 209, 88, 0.14)"
        className="flex w-full flex-col rounded-[24px] border border-white/[0.09] bg-[#0D0E13] p-5 transition-colors hover:border-white/[0.18]"
      >
        {/* Top Metadata Row — Strictly NO Prices */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-300">
            {service.group}
          </span>
          <div className="flex items-center gap-1.5">
            {service.popular && (
              <span className="rounded-full border border-[#30D158]/35 bg-[#30D158]/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                Popular
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full border border-[#2997FF]/25 bg-[#0071E3]/12 px-2 py-0.5 text-[10px] font-medium text-[#75BDFF]">
              <Clock className="h-2.5 w-2.5" />
              {service.turnaround}
            </span>
          </div>
        </div>

        <h3 className="font-display relative z-10 mt-3 text-base font-bold leading-snug text-white sm:text-lg">
          {service.title}
        </h3>

        <p className="relative z-10 mt-2 text-xs leading-relaxed text-zinc-400">
          {service.description}
        </p>

        <ul className="relative z-10 mt-4 flex-1 space-y-1.5 border-t border-white/[0.07] pt-3.5">
          {service.includes.map((inc) => (
            <li key={inc} className="flex items-center gap-2 text-[11px] text-zinc-300">
              <Check className="h-3.5 w-3.5 shrink-0 text-[#30D158]" />
              <span>{inc}</span>
            </li>
          ))}
        </ul>

        {/* 1-Click Direct Owner Booking Row (No + icon, No prices) */}
        <div className="relative z-10 mt-5 grid grid-cols-[1fr_auto_auto_auto] items-center gap-1.5">
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleBookMail}
            className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-3 text-[11px] font-bold text-black transition hover:bg-[#2997FF] hover:text-white cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" />
            <span>Book via Mail</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={() => callStoreOwner(service.title)}
            aria-label={`Call ${STORE_CONFIG.ownerName} to book ${service.title}`}
            title={`1-Click Call ${STORE_CONFIG.ownerName}`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/12 text-emerald-300 transition hover:bg-emerald-500/22 cursor-pointer"
          >
            <Phone className="h-3.5 w-3.5" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={handleBookWhatsApp}
            aria-label={`WhatsApp ${STORE_CONFIG.ownerName} to book ${service.title}`}
            title={`1-Click WhatsApp ${STORE_CONFIG.ownerName}`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-green-400/30 bg-green-500/12 text-green-300 transition hover:bg-green-500/22 cursor-pointer"
          >
            <MessageCircle className="h-3.5 w-3.5" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={handleToggleBag}
            aria-label={isInBag ? 'Remove service from inquiry bag' : 'Add service to inquiry bag'}
            title={isInBag ? 'Added to Inquiry Bag' : 'Add to Inquiry Bag'}
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition cursor-pointer ${
              isInBag
                ? 'border-[#2997FF] bg-[#2997FF]/20 text-[#75BDFF]'
                : 'border-white/12 bg-white/[0.05] text-zinc-300 hover:bg-white/[0.12]'
            }`}
          >
            {isInBag ? <Check className="h-3.5 w-3.5" /> : <ShoppingBag className="h-3.5 w-3.5" />}
          </motion.button>
        </div>
      </InteractiveTiltCard>
    </motion.div>
  );
}
