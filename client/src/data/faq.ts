import { site } from '../config/site';

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'Where can I find dMAT previous year papers?',
    a: 'The exam body, g.a.s.t., does not publish previous papers. Any paper calling itself a previous year paper is not official. We write original exam-style papers in the same format, with a worked solution for every question.',
  },
  {
    q: 'Are written notes allowed in the exam?',
    a: 'No. Written notes are not allowed during the dMAT. Our practice advice is to build mental calculation and time management skills from day one.',
  },
  {
    q: 'Are marks deducted for wrong answers?',
    a: 'No. The dMAT has no negative marking, so it is always worth attempting every question, even when you are unsure.',
  },
  {
    q: 'How is the dMAT scored and used?',
    a: 'Each module is scored from 0 to 200 with a mean of 100, and the total is the sum of both. The certificate also shows a percentile rank. No minimum score is needed for the visa step; each university decides how it uses the score.',
  },
  {
    q: 'What does the dMAT cost?',
    a: 'The fee is EUR 150, paid to g.a.s.t. and separate from the APS fee. Payment is by PayPal or Mastercard/Visa credit card with 3D Secure. Debit cards are not accepted, and a valid passport is the only accepted ID.',
  },
  {
    q: 'Can I retake the dMAT?',
    a: 'Yes. There are unlimited retakes, and the certificate is generally valid indefinitely.',
  },
  {
    q: 'What is your refund policy?',
    a: `Our refund terms are being finalized with the business. If you have questions before purchasing, write to ${site.email} and we will answer before you pay.`,
  },
  {
    q: 'How long is access to a package?',
    a: "Access length is shown on each package before checkout. The Video Course includes 12 months of access. Any package that includes recorded lessons stays on the waitlist until those lessons exist.",
  },
];
