import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, MessageCircle, MessageSquare, Phone, X } from 'lucide-react';
import {
  subscribeContactFeedback,
  type ContactFeedback,
} from '../utils/contactActions';

/**
 * Apple Dynamic-Island-style live confirmation banner shown whenever any
 * single-click Mail / Call / WhatsApp / SMS action fires — includes a handy
 * 1-click Copy button in case a desktop device has no default mail app set.
 */
export function ContactToast() {
  const [feedback, setFeedback] = useState<ContactFeedback | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let timeoutId: number | undefined;
    const unsubscribe = subscribeContactFeedback((next) => {
      setFeedback(next);
      setCopied(false);
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        setFeedback(null);
      }, 6500);
    });
    return () => {
      unsubscribe();
      window.clearTimeout(timeoutId);
    };
  }, []);

  const handleCopy = async () => {
    if (!feedback?.copyText) return;
    try {
      await navigator.clipboard.writeText(feedback.copyText);
      setCopied(true);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const Icon =
    feedback?.channel === 'phone'
      ? Phone
      : feedback?.channel === 'whatsapp'
        ? MessageCircle
        : feedback?.channel === 'sms'
          ? MessageSquare
          : Mail;

  return (
    <AnimatePresence>
      {feedback && (
        <motion.div
          initial={{ opacity: 0, y: -32, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -24, scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
          className="fixed left-1/2 top-20 z-[60] w-[calc(100%-2rem)] max-w-md -translate-x-1/2"
        >
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#12131A]/95 p-3.5 text-white shadow-[0_20px_60px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0071E3]/25 text-[#75BDFF]">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-white">{feedback.title}</p>
                <p className="truncate text-[11px] text-zinc-400">{feedback.detail}</p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {feedback.copyText && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.08] px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-white/[0.16] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => setFeedback(null)}
                aria-label="Dismiss notification"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
