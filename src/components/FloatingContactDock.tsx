import { motion } from 'framer-motion';
import { Mail, MessageCircle, Phone, ShoppingBag } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import {
  callStoreOwner,
  sendOwnerEmail,
  whatsappStoreOwner,
} from '../utils/contactActions';

interface FloatingContactDockProps {
  bagCount: number;
  onOpenBag: () => void;
}

/**
 * Always-accessible 1-click owner contact dock.
 * - Centered sleek bottom glass pill on mobile (respecting notch safe areas)
 * - Bottom-right floating glass dock on desktop
 */
export function FloatingContactDock({ bagCount, onOpenBag }: FloatingContactDockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 sm:left-auto sm:right-5 sm:translate-x-0"
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
    >
      <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0D0E14]/90 p-1.5 shadow-[0_14px_50px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => callStoreOwner('Floating Quick Dock')}
          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-2.5 text-xs font-semibold text-emerald-300 border border-emerald-500/30 transition hover:bg-emerald-500/30 cursor-pointer"
          aria-label="1-click call store owner"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Call</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          onClick={() =>
            sendOwnerEmail(
              `Instant Message — ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix}`,
              `Hello ${STORE_CONFIG.ownerName},\n\nI clicked the instant mail button on your website and would love assistance with an Apple purchase or repair.\n\nDetails:\n\nThank you!`
            )
          }
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-3.5 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(0,113,227,0.5)] transition hover:bg-[#147CE5] cursor-pointer"
          aria-label="1-click email store owner"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Mail</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          onClick={() =>
            whatsappStoreOwner(
              `Hi ${STORE_CONFIG.ownerName}! I'd like instant help from your ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix} website.`
            )
          }
          className="inline-flex items-center gap-1.5 rounded-full bg-green-500/20 px-3.5 py-2.5 text-xs font-semibold text-green-300 border border-green-400/30 transition hover:bg-green-500/30 cursor-pointer"
          aria-label="1-click WhatsApp store owner"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span className="sm:hidden">Chat</span>
          <span className="hidden sm:inline">WhatsApp</span>
        </motion.button>

        {bagCount > 0 && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileTap={{ scale: 0.94 }}
            onClick={onOpenBag}
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white text-black shadow-md cursor-pointer"
            aria-label="View quote bag"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0071E3] px-1 text-[9px] font-bold text-white">
              {bagCount}
            </span>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
