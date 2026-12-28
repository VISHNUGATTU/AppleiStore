import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  buildGoogleMapsDirectionsUrl,
  STORE_BRANCHES,
  STORE_CONFIG,
} from '../config/storeConfig';
import { callStoreOwner, whatsappStoreOwner } from '../utils/contactActions';

export function BranchesSection() {
  return (
    <section
      id="branches"
      className="scroll-mt-16 relative overflow-hidden border-t border-white/[0.07] bg-[#06070B] py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-1/4 h-[340px] w-[min(560px,100vw)] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,113,227,0.16)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5EB0FF]">
              <MapPin className="h-3.5 w-3.5" />
              Hyderabad Showrooms & Service Centers
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Visit any of our 4 branches
              <span className="text-zinc-400"> across Hyderabad.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Tap any branch below to launch Google Maps immediately with turn-by-turn directions
              set straight to our store destination.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300">
            <Navigation className="h-3.5 w-3.5" />
            <span>1-Click Google Maps Navigation</span>
          </span>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {STORE_BRANCHES.map((branch, idx) => {
            const mapsUrl = buildGoogleMapsDirectionsUrl(branch.mapsDestination);
            return (
              <motion.article
                key={branch.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.24) }}
                whileHover={{ y: -4 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] border p-6 transition-colors ${
                  branch.isMain
                    ? 'border-[#D4B996]/55 bg-gradient-to-br from-[#14131A] via-[#0E1017] to-[#0B0C11] shadow-[0_0_50px_rgba(212,185,150,0.12)] hover:border-[#D4B996]'
                    : 'border-white/[0.09] bg-[#0C0E14] hover:border-[#2997FF]/45'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                        branch.isMain
                          ? 'border-[#D4B996]/50 bg-[#D4B996]/15 text-[#F0D9B5]'
                          : 'border-[#2997FF]/30 bg-[#0071E3]/15 text-[#75BDFF]'
                      }`}
                    >
                      {branch.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400">
                      <Clock className="h-3.5 w-3.5 text-emerald-400" />
                      {branch.hours}
                    </span>
                  </div>

                  {/* Clickable Branch Title & Address directly launches Google Maps Directions */}
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 block focus:outline-none"
                  >
                    <h3 className="font-display flex items-center justify-between gap-2 text-xl font-bold text-white transition-colors group-hover:text-[#64B5FF] sm:text-2xl">
                      <span>{branch.name}</span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#64B5FF]" />
                    </h3>
                    <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-zinc-300">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5EB0FF]" />
                      <span>{branch.address}</span>
                    </p>
                    <p className="mt-1 pl-6 text-xs text-zinc-500">Landmark: {branch.landmark}</p>
                  </a>

                  {branch.mapsPlaceUrl && (
                    <a
                      href={branch.mapsPlaceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 pl-6 text-[11px] font-semibold text-[#D4B996] underline-offset-4 hover:underline"
                    >
                      <span>View Official Google Maps Store Pin</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                    {branch.services.map((srv) => (
                      <span
                        key={srv}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Row: Primary Google Maps Destination CTA + Call + WhatsApp */}
                <div className="mt-5 grid grid-cols-[1fr_auto_auto] items-center gap-2">
                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#0071E3] px-4 text-xs font-semibold text-white shadow-[0_0_24px_rgba(0,113,227,0.38)] transition hover:bg-[#147CE5]"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Open Directions in Google Maps</span>
                  </motion.a>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => callStoreOwner(branch.name)}
                    aria-label={`Call ${branch.name}`}
                    title={`Call ${STORE_CONFIG.ownerName} (${branch.name})`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/12 text-emerald-300 transition hover:bg-emerald-500/22 cursor-pointer"
                  >
                    <Phone className="h-4 w-4" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() =>
                      whatsappStoreOwner(
                        `Hi ${STORE_CONFIG.ownerName}! I'm planning to visit the *${branch.name}* (${branch.area}) branch today. Are you available?`
                      )
                    }
                    aria-label={`WhatsApp ${branch.name}`}
                    title={`WhatsApp ${branch.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-green-400/30 bg-green-500/12 text-green-300 transition hover:bg-green-500/22 cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
