import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Mail, Menu, MessageCircle, Phone, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { callStoreOwner, sendOwnerEmail, whatsappStoreOwner } from '../utils/contactActions';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { label: 'Sales', href: '#sales' },
  { label: 'Trade-In', href: '#trade-in' },
  { label: 'Programs', href: '#programs' },
  { label: 'Services', href: '#services' },
  { label: 'Ratings', href: '#ratings' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleQuickMail = () => {
    sendOwnerEmail(
      `Quick Inquiry — ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix}`,
      `Hello ${STORE_CONFIG.ownerName},\n\nI visited the ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix} website and would love quick assistance with Apple sales or service.\n\nPlease get back to me at your convenience.\n\nBest regards,`
    );
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#050507]/82 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_10px_40px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#050507]/90 to-transparent border-b border-transparent'
        }`}
      >
        {/* Smooth Apple-Sapphire Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#0071E3] via-[#64B5FF] to-[#D4B996]"
        />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a href="#top" className="group flex items-center gap-2.5 focus:outline-none">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-white/15 via-white/8 to-white/[0.03] border border-white/15 shadow-inner transition-transform duration-300 group-hover:scale-105">
              <img
                src="/icons/apple-logo.svg"
                alt=""
                aria-hidden="true"
                className="h-5 w-5"
              />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display flex items-center gap-1.5 text-lg font-bold tracking-tight text-white">
                {STORE_CONFIG.brandName}
                <span className="rounded-md bg-[#0071E3]/20 px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#5EB0FF] border border-[#2997FF]/30">
                  {STORE_CONFIG.brandSuffix}
                </span>
              </span>
              <span className="hidden text-[10px] font-medium tracking-wider text-zinc-400 sm:block">
                SALES & PRECISION SERVICE
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Quick Actions */}
          <div className="flex items-center gap-2">
            {/* Compact Mobile 1-Click Call */}
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => callStoreOwner('Mobile Header Call')}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15 text-emerald-300 sm:hidden cursor-pointer"
              aria-label="Call store owner in one click"
            >
              <Phone className="h-4 w-4" />
            </motion.button>

            {/* One-Click Call */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => callStoreOwner('Header Direct Line')}
              className="hidden items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-white/[0.12] sm:inline-flex cursor-pointer"
              aria-label="Call store owner in one click"
            >
              <Phone className="h-3.5 w-3.5 text-[#30D158]" />
              <span>Call Owner</span>
            </motion.button>

            {/* One-Click Mail */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleQuickMail}
              className="hidden items-center gap-1.5 rounded-full bg-[#0071E3] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(0,113,227,0.45)] transition hover:bg-[#147CE5] md:inline-flex cursor-pointer"
              aria-label="Email store owner in one click"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Mail Owner</span>
            </motion.button>

            {/* Quote Bag Trigger */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={onOpenBag}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white transition hover:bg-white/[0.14] cursor-pointer"
              aria-label={`Open quick quote bag (${bagCount} items)`}
            >
              <ShoppingBag className="h-4 w-4" />
              <AnimatePresence>
                {bagCount > 0 && (
                  <motion.span
                    key={bagCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2997FF] px-1 text-[10px] font-bold text-white shadow-lg"
                  >
                    {bagCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white lg:hidden cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Width Animated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 z-40 border-b border-white/10 bg-[#08080C]/95 px-5 py-6 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-zinc-100 transition active:bg-white/10 hover:bg-white/[0.06]"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-zinc-500">→</span>
                </motion.a>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  callStoreOwner('Mobile Menu');
                }}
                className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/12 py-3 text-xs font-semibold text-emerald-300 active:scale-95"
              >
                <Phone className="h-4 w-4" />
                <span>Call</span>
              </button>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  handleQuickMail();
                }}
                className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#2997FF]/35 bg-[#0071E3]/20 py-3 text-xs font-semibold text-[#64B5FF] active:scale-95"
              >
                <Mail className="h-4 w-4" />
                <span>Mail</span>
              </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                whatsappStoreOwner(
                  `Hi ${STORE_CONFIG.ownerName}! I'd like help with an Apple purchase or service at ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix}.`
                );
              }}
                className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-green-400/30 bg-green-500/15 py-3 text-xs font-semibold text-green-300 active:scale-95"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
