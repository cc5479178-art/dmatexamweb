/**
 * Client details. Edit before launch. If a value is empty, the matching
 * element is hidden. Never invent a value.
 */
export const site = {
  brandName: 'Abroad Aspirants Consultancy',
  productLine: "dMAT preparation for Master's in Germany",
  /** Empty means the built-in SVG mark is used. Paste the client logo link here. */
  logoUrl: '',
  phone: '+91 9494998269',
  phoneHref: 'tel:+919494998269',
  /** Empty means no WhatsApp button is rendered. Format: 91XXXXXXXXXX */
  whatsapp: '',
  email: 'admissions@abroadaspirants.in',
  emailHref: 'mailto:admissions@abroadaspirants.in',
  address: [
    '2nd Floor, Hitesh Arcade, Beside Karnataka Bank, Amaravathi Road, Guntur, Andhra Pradesh 522002',
    'Flat 304, Kadamanchi Complex, Beside Neerus, Opp. HP Petrol Pump, Chaitanyapuri, Dilsukhnagar, Hyderabad, Telangana 500060',
  ],
  hours: 'Monday to Saturday, 9:30 AM to 7:00 PM (IST)',
  instagram: '',
  youtube: '',
  linkedin: '',
  /** { name, photoUrl, bio } once the client supplies them. */
  founderOrTeacher: null as { name: string; photoUrl: string; bio: string } | null,
  services: ['Germany application guidance', 'Profile evaluation', 'University shortlisting'],
  /** Google accounts allowed into /admin. Empty means admin is disabled. */
  adminEmails: [] as string[],
};
