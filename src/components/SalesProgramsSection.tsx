import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  CheckCircle2,
  CreditCard,
  GraduationCap,
  HeartHandshake,
  Mail,
  Phone,
  Shield,
} from 'lucide-react';
import { SALES_PROGRAMS } from '../data/catalogData';
import { callStoreOwner, sendOwnerEmail } from '../utils/contactActions';

const PROGRAM_ICONS = [
  CreditCard,
  Shield,
  GraduationCap,
  Briefcase,
  Award,
  HeartHandshake,
];

export function SalesProgramsSection() {
  return (
    <section
      id="programs"
      className="scroll-mt-16 relative border-t border-black/[0.06] bg-white py-20 text-[#1D1D1F] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0071E3]">
            Complete Apple iStore Programs
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl lg:text-5xl">
            More ways to buy smarter,
            <span className="text-zinc-500"> protect longer, and scale faster.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            From zero-cost monthly financing and AppleCare+ coverage to student pricing, B2B
            enterprise deployments, certified pre-owned devices, and personal data setup.
          </p>
        </motion.div>

        {/* Bento Grid of 6 Sales Value Programs */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SALES_PROGRAMS.map((program, idx) => {
            const Icon = PROGRAM_ICONS[idx % PROGRAM_ICONS.length];
            return (
              <motion.article
                key={program.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.28) }}
                whileHover={{ y: -5 }}
                className="group relative flex flex-col overflow-hidden rounded-[28px] border border-black/[0.07] bg-[#F5F5F7] p-6 transition-shadow hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] sm:p-7"
              >
                {/* Soft Top-Right Color Halo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-35"
                  style={{ backgroundColor: program.accent }}
                />

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm border border-black/[0.05]"
                    style={{ color: program.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                    {program.eyebrow}
                  </span>
                </div>

                <h3 className="font-display relative z-10 mt-5 text-xl font-bold text-[#1D1D1F]">
                  {program.title}
                </h3>
                <p className="relative z-10 mt-2 text-sm leading-relaxed text-zinc-600">
                  {program.description}
                </p>

                <ul className="relative z-10 mt-5 flex-1 space-y-2 border-t border-black/[0.06] pt-4">
                  {program.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-medium text-zinc-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: program.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative z-10 mt-6 flex items-center gap-2">
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={() => sendOwnerEmail(program.emailSubject, program.emailBody)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1D1D1F] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0071E3] cursor-pointer"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{program.ctaLabel}</span>
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.94 }}
                    onClick={() => callStoreOwner(program.title)}
                    aria-label={`Call owner about ${program.title}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white text-[#1D1D1F] transition hover:border-[#0071E3] hover:text-[#0071E3] cursor-pointer"
                  >
                    <Phone className="h-4 w-4" />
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
