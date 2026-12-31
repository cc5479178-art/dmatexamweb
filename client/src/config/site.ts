/**
 * Client details. Edit before launch. If a value is empty, the matching
 * element is hidden. Never invent a value.
 */
export const site = {
  brandName: 'Abroad Aspirants Consultancy',
  productLine: "dMAT preparation for Master's in Germany",
  /** Local copy of the client wordmark, supplied by the client. */
  logoUrl: '/brand/logo.png',
  phone: '+91 6305781406',
  phoneHref: 'tel:+916305781406',
  /** Empty means no WhatsApp button is rendered. Format: 91XXXXXXXXXX */
  whatsapp: '',
  email: 'hcskolluru@gmail.com',
  emailHref: 'mailto:hcskolluru@gmail.com',
  address: [
    '2nd Floor, Hitesh Arcade, Beside Karnataka Bank, Amaravathi Road, Guntur, Andhra Pradesh 522002',
    'Flat 304, Kadamanchi Complex, Beside Neerus, Opp. HP Petrol Pump, Chaitanyapuri, Dilsukhnagar, Hyderabad, Telangana 500060',
  ],
  hours: 'Monday to Saturday, 9:30 AM to 7:00 PM (IST)',
  instagram: '',
  youtube: '',
  linkedin: '',
  /** Founder details. Photo and bio stay hidden until supplied. */
  founderOrTeacher: { name: 'Nagaraju', photoUrl: '', bio: '' },
  services: ['Germany application guidance', 'Profile evaluation', 'University shortlisting'],
  /** Google accounts allowed into /admin. */
  adminEmails: ['hcskolluru@gmail.com'],
};
