export interface BusinessConfig {
  name: string;
  legalName: string;
  tagline: string;
  establishmentYear: number;
  phone: string;
  phoneDisplay: string;
  secondaryPhone: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  address: {
    line1: string;
    landmark: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    fullAddress: string;
    isOwnerVerified: boolean;
    verificationNote: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  mapsEmbedUrl: string;
  mapsDirectionsUrl: string;
  timings: {
    weekdays: string;
    sunday: string;
    holidays: string;
  };
  badges: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'ANIL APPLIANCES',
  legalName: 'Anil Appliances & Electronics Pvt. Ltd.',
  tagline: 'Bringing Comfort to Your Home',
  establishmentYear: 1998,
  phone: '+919826012345',
  phoneDisplay: '+91 98260 12345',
  secondaryPhone: '+91 731 2548900',
  whatsappNumber: '919827451511',
  whatsappDisplay: '+91 98274 51511',
  email: 'sales@anilappliancesindore.com',
  address: {
    line1: '170, Jawahar Marg',
    landmark: 'Near Rajwada & Malharganj Square',
    area: 'Jawahar Marg Central Market',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pincode: '452002',
    country: 'India',
    fullAddress: '170, Jawahar Marg, Indore, Madhya Pradesh, India - 452002',
    isOwnerVerified: true,
    verificationNote: 'Official Storefront Address – Verified with Store Owner'
  },
  coordinates: {
    lat: 22.7165,
    lng: 75.8567
  },
  // Direct Google Maps embed query for Jawahar Marg, Indore
  mapsEmbedUrl: 'https://maps.google.com/maps?q=170+Jawahar+Marg+Indore+Madhya+Pradesh+India&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapsDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=170+Jawahar+Marg+Indore+Madhya+Pradesh+India',
  timings: {
    weekdays: 'Monday – Saturday: 10:30 AM – 9:00 PM',
    sunday: 'Sunday: 11:00 AM – 8:00 PM',
    holidays: 'Open All Festive Days & Public Holidays'
  },
  badges: [
    {
      title: '100% Genuine Authorized Dealer',
      description: 'Official brand warranty with brand installation for LG, Samsung, Whirlpool, Daikin & Sony.',
      icon: 'verified'
    },
    {
      title: 'Express Doorstep Indore Delivery',
      description: 'Fast same-day and next-day delivery across all Indore zones and bypass colonies.',
      icon: 'local_shipping'
    },
    {
      title: 'Best In-Store Price & Exchange',
      description: 'Get extra in-store cash discount and unbeatable old appliance exchange value.',
      icon: 'currency_rupee'
    },
    {
      title: 'Easy 0% EMI & Finance Options',
      description: 'Instant paperless approval via Bajaj Finserv, HDFC, ICICI, and debit/credit cards.',
      icon: 'credit_card'
    }
  ]
};
