import { Mail, Phone } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { callStoreOwner, sendOwnerEmail } from '../utils/contactActions';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#040406] pb-24 pt-14 text-zinc-400 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold text-white">
                {STORE_CONFIG.brandName}
              </span>
              <span className="rounded-md border border-[#2997FF]/30 bg-[#0071E3]/20 px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#5EB0FF]">
                {STORE_CONFIG.brandSuffix}
              </span>
            </div>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-zinc-400">
              Owned & led by <span className="font-semibold text-zinc-200">{STORE_CONFIG.ownerName}</span>.
              Your complete destination for official India Apple hardware sales, instant trade-in,
              0% No-Cost EMI, GST billing, and 62+ precision repair services.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => callStoreOwner('Footer')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 transition hover:text-[#5EB0FF] cursor-pointer"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                <span>{STORE_CONFIG.ownerName} · {STORE_CONFIG.ownerPhoneDisplay}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  sendOwnerEmail(
                    `Inquiry — ${STORE_CONFIG.brandName} ${STORE_CONFIG.brandSuffix}`,
                    `Hello ${STORE_CONFIG.ownerName},\n\nI'd like to get in touch regarding Apple sales or repair services.`
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 transition hover:text-[#5EB0FF] cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5 text-[#5EB0FF]" />
                <span>{STORE_CONFIG.ownerEmail}</span>
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Sales Lineup
            </h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li><a href="#sales" className="hover:text-white">iPhone 18 Pro & Duo</a></li>
              <li><a href="#sales" className="hover:text-white">MacBook Pro, Air & Neo</a></li>
              <li><a href="#sales" className="hover:text-white">iPad Pro, Air & mini</a></li>
              <li><a href="#sales" className="hover:text-white">Watch Ultra 4 & Series 12</a></li>
              <li><a href="#sales" className="hover:text-white">AirPods & Silicone Cases</a></li>
              <li><a href="#branches" className="hover:text-white">Hyderabad Branches (Maps)</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Precision Services
            </h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li><a href="#services" className="hover:text-white">OLED Screen & Battery</a></li>
              <li><a href="#services" className="hover:text-white">Mac Logic Board Repair</a></li>
              <li><a href="#services" className="hover:text-white">Liquid Damage Rescue</a></li>
              <li><a href="#services" className="hover:text-white">Secure Data Recovery</a></li>
              <li><a href="#services" className="hover:text-white">Free 40-Point Diagnostics</a></li>
              <li><a href="#services" className="hover:text-white">Doorstep Pickup & Drop</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.07] pt-6 text-[11px] text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {year} {STORE_CONFIG.brandName} {STORE_CONFIG.brandSuffix}. Independent Apple
            ecosystem sales & precision repair showcase. Apple, iPhone, Mac, iPad, Watch, and
            AirPods are trademarks of Apple Inc.
          </p>
          <p className="shrink-0">{STORE_CONFIG.storeHours}</p>
        </div>
      </div>
    </footer>
  );
}
