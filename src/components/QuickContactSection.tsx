import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  UserCheck,
} from 'lucide-react';
import {
  buildGoogleMapsDirectionsUrl,
  STORE_CONFIG,
} from '../config/storeConfig';
import {
  callStoreOwner,
  sendOwnerEmail,
  smsStoreOwner,
  whatsappStoreOwner,
} from '../utils/contactActions';

const INQUIRY_TOPICS = [
  'Buy Apple Device',
  'Book Express Repair',
  'Trade-In Valuation',
  '0% EMI / Bank Cashback',
  'Student Discount',
  'Business / GST Billing',
] as const;

export function QuickContactSection() {
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deviceModel, setDeviceModel] = useState('');
  const [message, setMessage] = useState('');

  const buildComposedText = () => {
    const lines = [
      `Hello ${STORE_CONFIG.ownerName},`,
      '',
      `Topic: ${topic}`,
      customerName.trim() ? `Name: ${customerName.trim()}` : null,
      customerPhone.trim() ? `Callback Phone: ${customerPhone.trim()}` : null,
      deviceModel.trim() ? `Device / Model: ${deviceModel.trim()}` : null,
      '',
      message.trim()
        ? `Message:\n${message.trim()}`
        : `I'd like quick assistance from ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix} regarding "${topic}".`,
      '',
      `Sent directly from ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix} Website.`,
    ].filter((line): line is string => line !== null);

    return lines.join('\n');
  };

  const handleDispatchEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `${topic}${deviceModel.trim() ? ` — ${deviceModel.trim()}` : ''}${
      customerName.trim() ? ` (${customerName.trim()})` : ''
    }`;
    sendOwnerEmail(subject, buildComposedText());
  };

  const handleDispatchWhatsApp = () => {
    whatsappStoreOwner(buildComposedText());
  };

  const handleDispatchSms = () => {
    smsStoreOwner(
      `Hi ${STORE_CONFIG.ownerName} (${topic}): ${
        deviceModel.trim() ? `${deviceModel.trim()} - ` : ''
      }${message.trim() || 'Please call me back!'}`
    );
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 relative overflow-hidden border-t border-white/[0.07] bg-[#050507] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Ambient Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[420px] w-[min(760px,100vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,113,227,0.22)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2997FF]/30 bg-[#0071E3]/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#75BDFF]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Direct Owner Concierge · Zero Wait
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Reach {STORE_CONFIG.ownerName}
            <span className="text-zinc-400"> in a single click.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            No bots, no call centers, no forms going into a black hole. Tap any button below to
            call, email, or message{' '}
            <span className="font-semibold text-zinc-200">{STORE_CONFIG.ownerName}</span> directly
            from your phone or computer.
          </p>
        </motion.div>

        {/* 3 Hero 1-Click Direct Channel Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* 1-Click Direct Call */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => callStoreOwner('Direct Owner Call')}
            className="group flex flex-col justify-between rounded-[26px] border border-emerald-500/25 bg-gradient-to-br from-emerald-500/[0.12] via-[#0C0E13] to-[#0B0C10] p-6 text-left transition hover:border-emerald-400/50 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                <Phone className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                1-Click Dial
              </span>
            </div>
            <div className="mt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                Owner · {STORE_CONFIG.ownerName}
              </p>
              <p className="font-display mt-1 text-xl font-bold text-white">
                {STORE_CONFIG.ownerPhoneDisplay}
              </p>
              <p className="mt-1.5 text-xs text-zinc-400">
                Tap to launch your phone dialer immediately for instant stock & repair answers.
              </p>
            </div>
          </motion.button>

          {/* 1-Click Direct Email */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ delay: 0.06 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() =>
              sendOwnerEmail(
                `Direct Inquiry — ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix}`,
                `Hello ${STORE_CONFIG.ownerName},\n\nI would like to connect regarding Apple sales or repair services.\n\nDetails:\n\nThank you!`
              )
            }
            className="group flex flex-col justify-between rounded-[26px] border border-[#2997FF]/30 bg-gradient-to-br from-[#0071E3]/[0.18] via-[#0C0E13] to-[#0B0C10] p-6 text-left transition hover:border-[#2997FF]/60 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0071E3]/25 text-[#64B5FF] border border-[#2997FF]/35">
                <Mail className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-[#0071E3]/25 px-3 py-1 text-[11px] font-semibold text-[#75BDFF]">
                1-Click Email
              </span>
            </div>
            <div className="mt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                Direct Owner Inbox
              </p>
              <p className="font-display mt-1 break-all text-xl font-bold text-white">
                {STORE_CONFIG.ownerEmail}
              </p>
              <p className="mt-1.5 text-xs text-zinc-400">
                Tap to open a ready-to-send email addressed straight to {STORE_CONFIG.ownerName}.
              </p>
            </div>
          </motion.button>

          {/* 1-Click Direct WhatsApp */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ delay: 0.12 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() =>
              whatsappStoreOwner(
                `Hi ${STORE_CONFIG.ownerName}! I'd like instant assistance with an Apple product or service at ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix}.`
              )
            }
            className="group flex flex-col justify-between rounded-[26px] border border-green-400/25 bg-gradient-to-br from-green-500/[0.12] via-[#0C0E13] to-[#0B0C10] p-6 text-left transition hover:border-green-400/55 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500/20 text-green-300 border border-green-400/30">
                <MessageCircle className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-green-500/20 px-3 py-1 text-[11px] font-semibold text-green-300">
                1-Click Chat
              </span>
            </div>
            <div className="mt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                Instant WhatsApp Desk
              </p>
              <p className="font-display mt-1 text-xl font-bold text-white">
                Chat with {STORE_CONFIG.ownerName}
              </p>
              <p className="mt-1.5 text-xs text-zinc-400">
                Send photos of your device, check live stock, or schedule doorstep pickup instantly.
              </p>
            </div>
          </motion.button>
        </div>

        {/* Instant Message Composer + Store Info */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Smart Zero-Backend Message Composer */}
          <motion.form
            onSubmit={handleDispatchEmail}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            className="rounded-[28px] border border-white/[0.1] bg-[#0B0C11] p-6 sm:p-8 lg:col-span-8"
          >
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              Send a Custom Message Straight to {STORE_CONFIG.ownerName}
            </h3>
            <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
              Pick a topic, write a quick note, and dispatch in 1 click via Email, WhatsApp, or SMS
              — zero account signup needed.
            </p>

            {/* Quick Topic Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {INQUIRY_TOPICS.map((t) => {
                const active = t === topic;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-[#0071E3] text-white shadow-[0_0_18px_rgba(0,113,227,0.4)]'
                        : 'border border-white/10 bg-white/[0.04] text-zinc-300 hover:bg-white/[0.09]'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-400">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ravi Teja"
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#2997FF] focus:bg-white/[0.07]"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="block text-xs font-medium text-zinc-400">
                  Your Phone Number (for callback)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98480 00000"
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#2997FF] focus:bg-white/[0.07]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-device" className="block text-xs font-medium text-zinc-400">
                Apple Device / Model (Optional)
              </label>
              <input
                id="contact-device"
                type="text"
                value={deviceModel}
                onChange={(e) => setDeviceModel(e.target.value)}
                placeholder="e.g., iPhone 18 Pro Max Burgundy 256GB or AirPods Silicone Case"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#2997FF] focus:bg-white/[0.07]"
              />
            </div>

            <div className="mt-4">
              <label htmlFor="contact-msg" className="block text-xs font-medium text-zinc-400">
                Your Message
              </label>
              <textarea
                id="contact-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Tell ${STORE_CONFIG.ownerName} what you're looking for, preferred color, repair issue, or Hyderabad branch...`}
                className="mt-1.5 w-full resize-none rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#2997FF] focus:bg-white/[0.07]"
              />
            </div>

            {/* Instant 1-Click Dispatch Buttons */}
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#0071E3] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(0,113,227,0.42)] transition hover:bg-[#147CE5] cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Send via Email to Owner</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleDispatchWhatsApp}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-green-400/35 bg-green-500/15 px-5 py-3.5 text-sm font-semibold text-green-300 transition hover:bg-green-500/25 cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleDispatchSms}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3.5 text-sm font-semibold text-zinc-200 transition hover:bg-white/[0.12] cursor-pointer"
              >
                <MessageSquare className="h-4 w-4" />
                <span>SMS</span>
              </motion.button>
            </div>
          </motion.form>

          {/* Flagship Showroom Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ delay: 0.08 }}
            className="flex flex-col justify-between rounded-[28px] border border-white/[0.1] bg-[#0B0C11] p-6 sm:p-8 lg:col-span-4"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4B996]">
                Visit Our Experience Store
              </span>
              <h3 className="font-display mt-2 text-2xl font-bold text-white">
                {STORE_CONFIG.brandName} {STORE_CONFIG.brandSuffix} Flagship
              </h3>

              <div className="mt-6 space-y-4 text-sm text-zinc-300">
                <div className="flex items-start gap-3">
                  <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D4B996]" />
                  <div>
                    <p className="font-semibold text-white">Store Owner & Lead Specialist</p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      {STORE_CONFIG.ownerName} · {STORE_CONFIG.ownerPhoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#5EB0FF]" />
                  <div>
                    <p className="font-semibold text-white">Main Branch & Repair Lab</p>
                    <a
                      href={buildGoogleMapsDirectionsUrl(STORE_CONFIG.storeMainMapsDestination)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-xs leading-relaxed text-zinc-400 transition hover:text-[#64B5FF]"
                    >
                      {STORE_CONFIG.storeAddress}
                      <br />
                      {STORE_CONFIG.storeCity}
                      <span className="mt-1 inline-block font-semibold text-[#5EB0FF]">
                        Open Directions in Google Maps →
                      </span>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#30D158]" />
                  <div>
                    <p className="font-semibold text-white">Open 7 Days a Week</p>
                    <p className="mt-0.5 text-xs text-zinc-400">{STORE_CONFIG.storeHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
              <p className="text-xs font-semibold text-white">Walk-In Express Counter</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Complimentary 40-point Apple diagnostics while you wait. Transparent inspection
                before any repair begins.
              </p>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => callStoreOwner('Store Directions & Walk-In')}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-xs font-bold text-black transition hover:bg-[#2997FF] hover:text-white cursor-pointer"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call {STORE_CONFIG.ownerName}</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
