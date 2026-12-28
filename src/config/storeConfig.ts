export interface StoreBranch {
  id: string;
  name: string;
  tag: string;
  area: string;
  address: string;
  landmark: string;
  hours: string;
  services: string[];
  /** Exact destination query passed to Google Maps Directions API */
  mapsDestination: string;
}

/**
 * Centralized Store Owner & Branch Configuration
 * ----------------------------------------------
 * Update owner details or Hyderabad branch addresses in ONE place to update
 * every Call, Mail, WhatsApp, SMS, and Google Maps link across the entire site.
 */
export const STORE_CONFIG = {
  brandName: 'iStore',
  brandSuffix: 'PRO',
  tagline: 'Apple Sales & Precision Service Center',
  ownerName: 'Akhilesh Patel',
  ownerEmail: 'Akhileshaarey@gmail.com',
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
  optionalFormEndpoint: '',
} as const;

export const STORE_BRANCHES: StoreBranch[] = [
  {
    id: 'jubilee-hills',
    name: 'Jubilee Hills Flagship',
    tag: 'Flagship HQ · Sales & Lab',
    area: 'Jubilee Hills, Hyderabad',
    address: 'Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
    landmark: 'Near Peddamma Gudi Metro Station',
    hours: 'Mon – Sun · 10:00 AM – 9:00 PM',
    services: ['Full Apple Sales', '60-Min Express Lab', 'Chip-Level Mac Repair', 'Instant Trade-In'],
    mapsDestination: 'Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
  },
  {
    id: 'hitec-city',
    name: 'HITEC City · Madhapur',
    tag: 'Tech Hub · B2B & Express Service',
    area: 'HITEC City, Hyderabad',
    address: 'Mindspace Main Road, HITEC City, Madhapur, Hyderabad, Telangana 500081',
    landmark: 'Near Raidurg Metro & Mindspace Gate',
    hours: 'Mon – Sun · 10:00 AM – 9:30 PM',
    services: ['Corporate & GST Billing', 'MacBook Pro Lab', 'Doorstep Pickup', 'AirPods & Accessories'],
    mapsDestination: 'Mindspace Main Road, HITEC City, Madhapur, Hyderabad, Telangana 500081',
  },
  {
    id: 'banjara-hills',
    name: 'Banjara Hills Lounge',
    tag: 'Premium Experience Store',
    area: 'Banjara Hills, Hyderabad',
    address: 'Road No. 12, Banjara Hills, Hyderabad, Telangana 500034',
    landmark: 'Near GVK One Mall & Care Hospital',
    hours: 'Mon – Sun · 10:30 AM – 9:00 PM',
    services: ['iPhone & Watch Studio', '1-on-1 Data Setup', 'Same-Day Display Swap', 'AppleCare+ Desk'],
    mapsDestination: 'Road No. 12, Banjara Hills, Hyderabad, Telangana 500034',
  },
  {
    id: 'gachibowli',
    name: 'Gachibowli · Financial District',
    tag: 'Sales & Diagnostics Center',
    area: 'Gachibowli, Hyderabad',
    address: 'ISB Road, Financial District, Gachibowli, Hyderabad, Telangana 500032',
    landmark: 'Near Waverock SEZ & DLF Cyber City',
    hours: 'Mon – Sun · 10:00 AM – 9:00 PM',
    services: ['Student & Education Offers', 'Liquid Damage Rescue', 'Data Recovery Lab', '0% EMI Counter'],
    mapsDestination: 'Financial District, Gachibowli, Hyderabad, Telangana 500032',
  },
];

export function buildGoogleMapsDirectionsUrl(destination: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}
