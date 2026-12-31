export interface LegalDoc {
  title: string;
  updated: string;
  paragraphs: string[];
}

/** Draft legal texts. Each must be reviewed by the business before launch. */
export const LEGAL_DOCS: Record<'privacy' | 'terms' | 'refunds', LegalDoc> = {
  privacy: {
    title: 'Privacy policy',
    updated: 'Draft — needs review by the business before launch',
    paragraphs: [
      'We collect only the information needed to respond to your enquiry or provide preparation services: your name, contact details and the messages you choose to send.',
      'Enquiry details are used to contact you about your request and are not sold or shared for advertising. You may ask us to delete your enquiry data by writing to us.',
      'This draft does not yet describe analytics, cookies or payment data handling. Those sections will be completed before launch.',
    ],
  },
  terms: {
    title: 'Terms of use',
    updated: 'Draft — needs review by the business before launch',
    paragraphs: [
      'This website is an independent dMAT preparation service. It is not affiliated with or endorsed by g.a.s.t., TestDaF-Institut, DAAD or APS India.',
      'Free resources remain free. Paid packages, access periods and refunds will be described at checkout before any payment. Content remains the property of its respective owners.',
      'These terms are a draft and will be finalized with the business before launch.',
    ],
  },
  refunds: {
    title: 'Refund policy',
    updated: 'Draft — needs review by the business before launch',
    paragraphs: [
      'Refund terms will be approved by the business before online payment is activated. No instant-refund promise is made on this site.',
      'If you have a question about a purchase, write to us before paying and we will explain the terms clearly.',
      'This draft will describe eligibility windows, processing time and how refunds are reconciled once payment is live.',
    ],
  },
};
