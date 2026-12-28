import { STORE_CONFIG } from '../config/storeConfig';

export type ContactChannel = 'email' | 'phone' | 'whatsapp' | 'sms';

export interface ContactFeedback {
  channel: ContactChannel;
  title: string;
  detail: string;
  copyText?: string;
}

type FeedbackListener = (feedback: ContactFeedback) => void;
const listeners = new Set<FeedbackListener>();

export function subscribeContactFeedback(listener: FeedbackListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function emitFeedback(feedback: ContactFeedback) {
  listeners.forEach((fn) => fn(feedback));
}

/**
 * Triggers a native protocol link (`mailto:`, `tel:`, `sms:`) cleanly across
 * iOS Safari, Android Chrome, and Desktop browsers without popup issues.
 */
function triggerNativeLink(href: string, newTab = false) {
  const link = document.createElement('a');
  link.href = href;
  if (newTab) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  window.setTimeout(() => {
    if (link.parentNode) {
      link.parentNode.removeChild(link);
    }
  }, 150);
}

export function buildMailtoHref(subject: string, body: string): string {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  return `mailto:${STORE_CONFIG.ownerEmail}?subject=${encodedSubject}&body=${encodedBody}`;
}

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${STORE_CONFIG.ownerWhatsApp}?text=${encodeURIComponent(message)}`;
}

export function buildTelHref(): string {
  return `tel:${STORE_CONFIG.ownerPhoneRaw}`;
}

export function buildSmsHref(message: string): string {
  return `sms:${STORE_CONFIG.ownerPhoneRaw}?&body=${encodeURIComponent(message)}`;
}

export function sendOwnerEmail(subject: string, body: string) {
  const href = buildMailtoHref(subject, body);
  triggerNativeLink(href);
  emitFeedback({
    channel: 'email',
    title: 'Opening Email to Store Owner',
    detail: `Pre-filled message ready for ${STORE_CONFIG.ownerEmail}`,
    copyText: `To: ${STORE_CONFIG.ownerEmail}\nSubject: ${subject}\n\n${body}`,
  });
}

export function callStoreOwner(contextLabel?: string) {
  triggerNativeLink(buildTelHref());
  emitFeedback({
    channel: 'phone',
    title: contextLabel ? `Calling Owner · ${contextLabel}` : 'Calling Store Owner',
    detail: `Dialing ${STORE_CONFIG.ownerPhoneDisplay}`,
    copyText: STORE_CONFIG.ownerPhoneDisplay,
  });
}

export function whatsappStoreOwner(message: string) {
  triggerNativeLink(buildWhatsAppHref(message), true);
  emitFeedback({
    channel: 'whatsapp',
    title: 'Opening Direct WhatsApp Chat',
    detail: `Message pre-filled for ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix}`,
    copyText: message,
  });
}

export function smsStoreOwner(message: string) {
  triggerNativeLink(buildSmsHref(message));
  emitFeedback({
    channel: 'sms',
    title: 'Opening Text Message',
    detail: `SMS ready for ${STORE_CONFIG.ownerPhoneDisplay}`,
    copyText: message,
  });
}

export function formatCurrency(amount: number): string {
  return `${STORE_CONFIG.currencySymbol}${Math.round(amount).toLocaleString('en-IN')}`;
}
