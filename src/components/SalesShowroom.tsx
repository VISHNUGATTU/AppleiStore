import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  PRODUCTS,
  SALES_CATEGORIES,
  type ProductItem,
  type SalesCategoryId,
} from '../data/catalogData';
import { STORE_CONFIG } from '../config/storeConfig';
import type { QuoteItem } from '../types/quote';
import {
  callStoreOwner,
  formatCurrency,
  sendOwnerEmail,
  whatsappStoreOwner,
} from '../utils/contactActions';
import { InteractiveTiltCard } from './InteractiveTiltCard';

interface SalesShowroomProps {
  bagIds: Set<string>;
  onToggleBagItem: (item: QuoteItem) => void;
}

export function SalesShowroom({ bagIds, onToggleBagItem }: SalesShowroomProps) {
  const [activeCategory, setActiveCategory] = useState<SalesCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showEmiMode, setShowEmiMode] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((product) => product.category === activeCategory);

    if (!normalizedQuery) return base;
    return base.filter(
      (p) =>
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.tagline.toLowerCase().includes(normalizedQuery) ||
        p.finishes.some((f) => f.name.toLowerCase().includes(normalizedQuery)) ||
        p.specs.some((s) => s.toLowerCase().includes(normalizedQuery))
    );
  }, [activeCategory, normalizedQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<SalesCategoryId, number> = {
      all: PRODUCTS.length,
      iphone: 0,
      mac: 0,
      ipad: 0,
      watch: 0,
      audio: 0,
      accessories: 0,
    };
    for (const p of PRODUCTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  return (
    <section
      id="sales"
      className="scroll-mt-16 relative bg-[#07070A] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5EB0FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5EB0FF]" />
              Complete Apple India Lineup · Real Per-Color Photos
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Every Apple device.
              <span className="text-zinc-400"> Every official color.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Tap any color dot to switch the real device photo and live India INR pricing
              instantly — from iPhone 18 Pro Max Burgundy & iPhone Duo to MacBook Pro, iMac 7-color
              series, Watch Ultra 4, and AirPods Protective Silicone Casings.
            </p>
          </motion.div>

          {/* Full MRP vs 0% EMI Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="inline-flex self-start rounded-full border border-white/12 bg-white/[0.04] p-1 backdrop-blur-xl lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setShowEmiMode(false)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                !showEmiMode
                  ? 'bg-white text-black shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              India MRP (₹)
            </button>
            <button
              type="button"
              onClick={() => setShowEmiMode(true)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                showEmiMode
                  ? 'bg-[#0071E3] text-white shadow-[0_0_20px_rgba(0,113,227,0.45)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              0% Monthly EMI
            </button>
          </motion.div>
        </div>

        {/* Category Filter Tabs + Device Search */}
        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
            {SALES_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition sm:px-4 sm:text-sm cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="salesActiveTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0071E3] shadow-[0_0_26px_rgba(0,113,227,0.45)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{category.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        isActive ? 'bg-white/20 text-white' : 'bg-white/[0.08] text-zinc-400'
                      }`}
                    >
                      {categoryCounts[category.id]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Burgundy, Mac, AirPods case..."
              className="w-full rounded-full border border-white/12 bg-white/[0.04] py-2.5 pl-10 pr-9 text-xs text-white placeholder-zinc-500 outline-none transition focus:border-[#2997FF] focus:bg-white/[0.07]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Animated Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-white/10 bg-[#0C0D11] p-10 text-center">
            <p className="font-display text-lg font-bold text-white">No matching devices found</p>
            <p className="mt-1 text-sm text-zinc-400">
              Try clearing your filter or message {STORE_CONFIG.ownerName} directly for any custom
              Apple build-to-order model.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 rounded-full bg-[#0071E3] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Show All {PRODUCTS.length} Devices
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  showEmiMode={showEmiMode}
                  bagIds={bagIds}
                  onToggleBagItem={onToggleBagItem}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}

interface ProductCardProps {
  product: ProductItem;
  index: number;
  showEmiMode: boolean;
  bagIds: Set<string>;
  onToggleBagItem: (item: QuoteItem) => void;
}

function ProductCard({
  product,
  index,
  showEmiMode,
  bagIds,
  onToggleBagItem,
}: ProductCardProps) {
  const [finishIdx, setFinishIdx] = useState(0);
  const [optionIdx, setOptionIdx] = useState(0);

  const selectedFinish = product.finishes[finishIdx] ?? product.finishes[0];
  const selectedOption = product.options[optionIdx] ?? product.options[0];
  const finishDelta = selectedFinish.priceDelta ?? 0;
  const totalPrice = Math.max(0, product.basePrice + finishDelta + selectedOption.priceDelta);
  const monthlyPrice = Math.max(125, Math.round(totalPrice / 24));
  const bagKey = `${product.id}-${selectedFinish.name}-${selectedOption.label}`;
  const isInBag = bagIds.has(bagKey);

  const buildOrderBody = () =>
    `Hello ${STORE_CONFIG.ownerName},\n\nI would like to buy / reserve the following Apple item from ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix}:\n\n• Product: ${product.name}\n• Selected Color / Finish: ${selectedFinish.name}\n• Configuration: ${selectedOption.label}\n• Listed Price (INR): ${formatCurrency(totalPrice)} (or ${formatCurrency(monthlyPrice)}/mo at 0% EMI)\n${
      product.tradeInUpTo > 0
        ? `• Interested in Trade-In: Up to ${formatCurrency(product.tradeInUpTo)} exchange credit\n`
        : ''
    }\nPlease confirm stock availability at my nearest Hyderabad branch and today's best store offer.\n\nThank you!`;

  const handleInstantMail = () => {
    sendOwnerEmail(
      `Order Inquiry: ${product.name} (${selectedFinish.name}, ${selectedOption.label})`,
      buildOrderBody()
    );
  };

  const handleInstantWhatsApp = () => {
    whatsappStoreOwner(
      `Hi ${STORE_CONFIG.ownerName}! I'd like to enquire about:\n*${product.name}*\nColor / Finish: ${selectedFinish.name}\nConfig: ${selectedOption.label}\nPrice: ${formatCurrency(totalPrice)} (${formatCurrency(monthlyPrice)}/mo EMI).\nIs it in stock today?`
    );
  };

  const handleToggleBag = () => {
    onToggleBagItem({
      id: bagKey,
      kind: 'sales',
      title: product.name,
      subtitle: `${selectedFinish.name} · ${selectedOption.label}`,
      estimatedPrice: totalPrice,
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="flex"
    >
      <InteractiveTiltCard
        delay={Math.min(index * 0.035, 0.2)}
        glowColor={selectedFinish.glow}
        className="flex w-full flex-col rounded-[28px] border border-white/[0.09] bg-[#0C0D11] p-4 shadow-[0_20px_60px_rgba(0,0,0,0.55)] transition-colors hover:border-white/[0.18] sm:p-5"
      >
        {/* Top Row: Badge + In-Stock Indicator */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          {product.badge ? (
            <span className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-200">
              {product.badge}
            </span>
          ) : (
            <span />
          )}
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            In Stock
          </span>
        </div>

        {/* Crisp Pure-White Official Apple Studio Showcase Canvas — Live Cross-Fade on Color Click */}
        <div className="relative z-10 mt-3 overflow-hidden rounded-2xl bg-white aspect-[4/3] shadow-inner">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25 transition-all duration-500"
            style={{
              background: `radial-gradient(circle at 50% 85%, ${selectedFinish.glow}, transparent 68%)`,
            }}
          />
          <AnimatePresence mode="wait">
            <motion.img
              key={selectedFinish.image}
              src={selectedFinish.image}
              alt={`${product.name} in ${selectedFinish.name}`}
              loading="lazy"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </AnimatePresence>

          {/* Active Finish Pill Overlay */}
          <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-black/75 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
            {selectedFinish.name}
          </span>
        </div>

        {/* Product Info */}
        <div className="relative z-10 mt-4 flex flex-1 flex-col">
          <h3 className="font-display text-lg font-bold text-white">{product.name}</h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
            {product.tagline}
          </p>

          {/* Compact Specs */}
          <ul className="mt-3 space-y-1 border-y border-white/[0.07] py-2.5">
            {product.specs.map((spec) => (
              <li key={spec} className="flex items-center gap-2 text-[11px] text-zinc-300">
                <span className="h-1 w-1 shrink-0 rounded-full bg-[#2997FF]" />
                <span className="truncate">{spec}</span>
              </li>
            ))}
          </ul>

          {/* Interactive Real Color Swatches */}
          <div className="mt-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-zinc-300 truncate">
                Color: <span className="text-white">{selectedFinish.name}</span>
              </span>
              <span className="shrink-0 text-[10px] text-zinc-500">
                {product.finishes.length} {product.finishes.length === 1 ? 'finish' : 'colors'}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {product.finishes.map((finish, idx) => (
                <motion.button
                  key={finish.name}
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={() => setFinishIdx(idx)}
                  title={`${finish.name}${finish.priceDelta ? ` (+${formatCurrency(finish.priceDelta)})` : ''}`}
                  aria-label={`Select ${finish.name} finish`}
                  className={`h-5 w-5 rounded-full border transition-transform cursor-pointer ${
                    idx === finishIdx
                      ? 'scale-115 border-[#2997FF] ring-2 ring-[#2997FF]/60'
                      : 'border-white/30 hover:scale-110'
                  }`}
                  style={{ backgroundColor: finish.hex }}
                />
              ))}
            </div>
            {selectedFinish.editionNote && (
              <p className="mt-1.5 text-[10px] font-medium text-[#75BDFF]">
                {selectedFinish.editionNote}
              </p>
            )}
          </div>

          {/* Interactive Storage / Config Pills */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setOptionIdx(idx)}
                className={`rounded-lg px-2 py-1 text-[11px] font-medium transition cursor-pointer ${
                  idx === optionIdx
                    ? 'bg-white text-black font-semibold'
                    : 'border border-white/10 bg-white/[0.04] text-zinc-300 hover:bg-white/[0.09]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Live India INR Pricing Block (reacts to BOTH Color Finish & Storage/Option!) */}
          <div className="mt-auto pt-4 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <motion.div
                key={`${totalPrice}-${showEmiMode}-${selectedFinish.name}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="font-display text-xl font-bold tracking-tight text-white tabular-nums sm:text-2xl"
              >
                {showEmiMode ? (
                  <>
                    {formatCurrency(monthlyPrice)}
                    <span className="text-xs font-medium text-zinc-400">/mo</span>
                  </>
                ) : (
                  formatCurrency(totalPrice)
                )}
              </motion.div>
              <p className="truncate text-[11px] text-zinc-400">
                {showEmiMode
                  ? `0% EMI · MRP ${formatCurrency(totalPrice)}`
                  : `or ${formatCurrency(monthlyPrice)}/mo · incl. GST`}
              </p>
            </div>
            {product.tradeInUpTo > 0 && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-[#E5C9A8] border border-amber-400/20">
                <RefreshCw className="h-2.5 w-2.5" />
                -{formatCurrency(product.tradeInUpTo)}
              </span>
            )}
          </div>

          {/* One-Click Direct-to-Owner Action Row */}
          <div className="mt-3.5 grid grid-cols-[1fr_auto_auto_auto] items-center gap-1.5 pt-1">
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={handleInstantMail}
              className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0071E3] px-2.5 text-[11px] font-semibold text-white shadow-[0_0_20px_rgba(0,113,227,0.35)] transition hover:bg-[#147CE5] cursor-pointer"
              title={`1-click pre-filled email straight to ${STORE_CONFIG.ownerName}`}
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              <span>Mail Owner</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => callStoreOwner(`${product.name} (${selectedFinish.name})`)}
              aria-label={`Call ${STORE_CONFIG.ownerName} about ${product.name}`}
              title={`1-Click Call ${STORE_CONFIG.ownerName}`}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/12 text-emerald-300 transition hover:bg-emerald-500/22 cursor-pointer"
            >
              <Phone className="h-3.5 w-3.5" />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={handleInstantWhatsApp}
              aria-label={`WhatsApp ${STORE_CONFIG.ownerName} about ${product.name}`}
              title={`1-Click WhatsApp ${STORE_CONFIG.ownerName}`}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-green-400/30 bg-green-500/12 text-green-300 transition hover:bg-green-500/22 cursor-pointer"
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={handleToggleBag}
              aria-label={isInBag ? 'Remove from inquiry bag' : 'Add to inquiry bag'}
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
        </div>
      </InteractiveTiltCard>
    </motion.div>
  );
}
