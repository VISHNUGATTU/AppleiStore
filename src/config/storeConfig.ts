/**
 * Centralized Store Owner Configuration
 * -------------------------------------
 * Update the owner details below in ONE place to automatically update every
 * single-click Call, Mail, WhatsApp, and SMS button across the entire website.
 */
export const STORE_CONFIG = {
  brandName: 'iStore',
  brandSuffix: 'PRO',
  tagline: 'Apple Sales & Precision Service Center',
  ownerName: 'Akhilesh Yadav',
  ownerEmail: 'akhileshyadav@istorepro.in',
  ownerPhoneDisplay: '+91 7207207046',
  ownerPhoneRaw: '+917207207046',
  /** International digits only (no +, spaces, or dashes) for direct WhatsApp links */
  ownerWhatsApp: '917207207046',
  storeAddress: 'Road No. 36, Jubilee Hills, Tech Promenade, Suite 104',
  storeCity: 'Hyderabad, Telangana 500033, India',
  storeHours: 'Mon – Sun · 10:00 AM – 9:00 PM IST',
  expressTurnaround: 'Same-Day Express Service',
  partsWarranty: 'Genuine-Grade Parts & Warranty',
  currencySymbol: '₹',
  /**
   * Optional Zero-Backend Form Relay (e.g. FormSubmit / Web3Forms endpoint).
   * Leave empty to use 100% native instant Mail / WhatsApp / Call dispatch
   * with zero third-party dependencies.
   */
  optionalFormEndpoint: '',
} as const;
