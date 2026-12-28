import { motion } from 'framer-motion';
import { MapPin, Star } from 'lucide-react';
import { CLIENT_REVIEWS } from '../data/catalogData';

export function TestimonialsSection() {
  return (
    <section
      id="ratings"
      className="scroll-mt-16 relative border-t border-white/[0.07] bg-[#08090D] py-16 text-white sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4B996]">
              Verified Customer Ratings · తెలుగు & English Reviews
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              4.9 / 5 Loved by Apple Owners Across India
            </h2>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-300">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>10,000+ Happy Apple Customers</span>
          </div>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLIENT_REVIEWS.map((review, idx) => (
            <motion.blockquote
              key={review.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.24) }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between rounded-[26px] border border-white/[0.08] bg-[#0E1016] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500">
                    <MapPin className="h-3 w-3 text-[#5EB0FF]" />
                    {review.city}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-200">
                  “{review.quote}”
                </p>
              </div>
              <footer className="mt-5 border-t border-white/[0.07] pt-4">
                <p className="text-sm font-bold text-white">{review.name}</p>
                <p className="text-xs text-zinc-400">{review.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
