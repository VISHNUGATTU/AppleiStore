import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  CreditCard,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { callStoreOwner, sendOwnerEmail, whatsappStoreOwner } from '../utils/contactActions';

const MARQUEE_ITEMS = [
  'iPhone 18 Pro Max · Burgundy',
  'iPhone Duo Foldable',
  'iPhone Air',
  'MacBook Pro M6 / M5 Pro',
  'MacBook Air M5',
  'MacBook Neo',
  'iMac 24" 7 Colors',
  'iPad Pro M5 OLED',
  'Apple Watch Ultra 4 & Series 12',
  'AirPods Pro 3 & Max 2',
  'AirPods Silicone Protective Casing',
  'Logic Board Micro-Soldering',
  'Liquid Damage Rescue',
  '0% No-Cost EMI (INR)',
  'Instant Trade-In Up to ₹92,000',
  '4 Hyderabad Branches',
];

const HERO_PILLARS = [
  {
    icon: CreditCard,
    label: '0% No-Cost EMI',
    sub: 'Up to 24 months + bank cashback',
    color: 'text-[#5EB0FF]',
  },
  {
    icon: Clock,
    label: 'Express Repair Lab',
    sub: '62+ genuine Apple services',
    color: 'text-[#30D158]',
  },
  {
    icon: RefreshCw,
    label: 'Instant Trade-In',
    sub: 'Up to ₹92,000 exchange credit',
    color: 'text-[#D4B996]',
  },
  {
    icon: ShieldCheck,
    label: '100% Genuine Care',
    sub: 'Direct owner warranty support',
    color: 'text-[#BF5AF2]',
  },
];

export function HeroSection() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.03, 0.99]);
  const imageY = useTransform(scrollYProgress, [0, 1], [14, -22]);

  const handleInstantMail = () => {
    sendOwnerEmail(
      `Direct Inquiry — ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix}`,
      `Hello ${STORE_CONFIG.ownerName},\n\nI'm reaching out directly from your website. I'm interested in:\n[ ] Buying a new Apple device (India MRP / Best Store Offer)\n[ ] Booking an Apple repair / diagnostic service\n[ ] Checking Trade-In / 0% EMI offers\n\nDevice / Details:\n\nPlease contact me back!`
    );
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#050507] pt-24 pb-10 sm:pt-28 sm:pb-16 lg:pt-32"
    >
      {/* Ambient Cupertino Studio Lighting Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[min(780px,100vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,113,227,0.22)_0%,rgba(212,185,150,0.09)_45%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[40%] -left-24 h-[340px] w-[340px] rounded-full bg-[#2997FF]/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[35%] -right-24 h-[340px] w-[340px] rounded-full bg-[#D4B996]/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow Live Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-xl">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Flagship Apple Sales & Precision Service · {STORE_CONFIG.ownerName}</span>
          </div>
        </motion.div>

        {/* Fluid Display Headline */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-5xl text-center"
        >
          <h1 className="font-display text-[clamp(2.1rem,5.7vw,4.55rem)] font-bold leading-[1.04] tracking-[-0.04em] text-white">
            The Apple Ecosystem.
            <span className="mt-1 block bg-gradient-to-r from-[#F5F5F7] via-[#D4B996] to-[#64B5FF] bg-clip-text text-transparent">
              Perfected. Repaired. Yours.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base lg:text-lg">
            Official India INR pricing on iPhone, MacBook, iPad, Watch, and AirPods alongside
            complete chip-level & hardware repair services — with{' '}
            <span className="font-medium text-zinc-100">
              one-click direct access to {STORE_CONFIG.ownerName}
            </span>
            .
          </p>
        </motion.div>

        {/* Primary Exploration CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#sales"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_36px_rgba(0,113,227,0.5)] transition hover:bg-[#147CE5] sm:w-auto"
          >
            <span>Explore Apple Sales (₹)</span>
            <ArrowRight className="h-4 w-4" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#services"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white/[0.12] sm:w-auto"
          >
            <Wrench className="h-4 w-4 text-[#5EB0FF]" />
            <span>View All 62+ Services</span>
          </motion.a>
        </motion.div>

        {/* One-Click Direct Owner Contact Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 flex max-w-2xl flex-wrap items-center justify-center gap-2.5"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => callStoreOwner('Hero Quick Call')}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20 cursor-pointer"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call {STORE_CONFIG.ownerName}: {STORE_CONFIG.ownerPhoneDisplay}</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleInstantMail}
            className="inline-flex items-center gap-2 rounded-full border border-[#2997FF]/30 bg-[#2997FF]/10 px-4 py-2 text-xs font-semibold text-[#75BDFF] transition hover:bg-[#2997FF]/20 cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>1-Click Mail Owner</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              whatsappStoreOwner(
                `Hi ${STORE_CONFIG.ownerName}! I visited ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix} and would like instant help with an Apple product or service.`
              )
            }
            className="inline-flex items-center gap-2 rounded-full border border-green-400/25 bg-green-500/10 px-4 py-2 text-xs font-semibold text-green-300 transition hover:bg-green-500/20 cursor-pointer"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </motion.button>
        </motion.div>

        {/* Cinematic Parallax Hardware Showcase */}
        <div ref={showcaseRef} className="relative mx-auto mt-10 max-w-5xl sm:mt-12">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="sheen-overlay sheen-loop relative overflow-hidden rounded-[28px] border border-white/[0.11] bg-[#08080B] shadow-[0_30px_110px_rgba(0,0,0,0.85)] sm:rounded-[36px]"
          >
            <motion.div style={{ scale: imageScale, y: imageY }} className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
              <img
                src="/images/hero-ecosystem.jpg"
                alt="Official Apple Ecosystem — Titanium iPhone Pro with Apple logo, Space Black MacBook Pro, and AirPods Pro"
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-[#050507]/25" />
            </motion.div>

            <div className="absolute left-4 top-4 hidden items-center gap-2 rounded-full border border-white/12 bg-black/55 px-3.5 py-1.5 text-[11px] font-medium text-zinc-200 backdrop-blur-xl sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2997FF]" />
              <span>Titanium · M5 Silicon · Spatial Audio</span>
            </div>
            <div className="absolute right-4 top-4 hidden items-center gap-1.5 rounded-full border border-white/12 bg-black/55 px-3.5 py-1.5 text-[11px] font-medium text-zinc-300 backdrop-blur-xl sm:flex">
              <span>{STORE_CONFIG.storeHours}</span>
            </div>
          </motion.div>

          {/* 4 Key Value Pillar Cards */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 lg:grid-cols-4 lg:gap-4">
            {HERO_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.42 + idx * 0.07 }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-white/[0.08] bg-[#0D0E12]/90 p-3.5 backdrop-blur-xl sm:p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] border border-white/[0.08]">
                      <Icon className={`h-4 w-4 ${item.color}`} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white sm:text-sm">
                        {item.label}
                      </p>
                      <p className="truncate text-[11px] text-zinc-400">{item.sub}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Infinite Smooth GPU Capabilities Marquee */}
      <div className="relative mt-12 border-y border-white/[0.07] bg-white/[0.02] py-3.5 sm:mt-16">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#050507] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#050507] to-transparent sm:w-28" />
        <div className="overflow-hidden">
          <div className="animate-marquee flex items-center gap-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="flex items-center gap-8 whitespace-nowrap text-xs font-medium tracking-wide text-zinc-400 sm:text-sm"
              >
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-[#2997FF]/70" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
