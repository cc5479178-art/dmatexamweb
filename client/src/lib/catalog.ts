import { PACKAGES, type Package } from '../data/packages';

/**
 * Demo catalog and enquiry store. Everything is kept in this browser's
 * localStorage so the admin demo and student demo can be tried together.
 * Production needs a real database; no real payments are processed here.
 */

export type PaidKind = 'video' | 'paper' | 'mock' | 'material';
export type PaidStatus = 'waitlist' | 'available';
export type PackageAction = Package['action'];

export interface PaidItem {
  id: string;
  kind: PaidKind;
  title: string;
  description: string;
  priceInr: number;
  status: PaidStatus;
  createdAt: number;
}

export interface Enquiry {
  id: string;
  itemKey: string;
  itemTitle: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: number;
  status: 'new' | 'contacted' | 'closed';
}

interface CatalogState {
  packageOverrides: Record<string, { priceInr: number; action: PackageAction }>;
  paidItems: PaidItem[];
}

interface EnquiryState {
  enquiries: Enquiry[];
}

const CATALOG_KEY = 'dmat-catalog-v1';
const ENQUIRY_KEY = 'dmat-enquiries-v1';

function loadCatalog(): CatalogState {
  try {
    const raw = localStorage.getItem(CATALOG_KEY);
    if (raw) return JSON.parse(raw) as CatalogState;
  } catch {
    /* fall through to defaults */
  }
  return { packageOverrides: {}, paidItems: [] };
}

function saveCatalog(state: CatalogState) {
  localStorage.setItem(CATALOG_KEY, JSON.stringify(state));
}

function loadEnquiries(): EnquiryState {
  try {
    const raw = localStorage.getItem(ENQUIRY_KEY);
    if (raw) return JSON.parse(raw) as EnquiryState;
  } catch {
    /* fall through to defaults */
  }
  return { enquiries: [] };
}

function saveEnquiries(state: EnquiryState) {
  localStorage.setItem(ENQUIRY_KEY, JSON.stringify(state));
}

export function getPackages(): Package[] {
  const { packageOverrides } = loadCatalog();
  return PACKAGES.map((p) => {
    const o = packageOverrides[p.slug];
    if (!o) return p;
    return { ...p, priceInr: o.priceInr, action: o.action };
  });
}

export function setPackagePricing(slug: string, priceInr: number, action: PackageAction) {
  const state = loadCatalog();
  state.packageOverrides[slug] = { priceInr: Math.max(0, Math.round(priceInr)), action };
  saveCatalog(state);
}

export function getPaidItems(kind?: PaidKind): PaidItem[] {
  const { paidItems } = loadCatalog();
  const list = kind ? paidItems.filter((i) => i.kind === kind) : paidItems;
  return [...list].sort((a, b) => b.createdAt - a.createdAt);
}

export function addPaidItem(input: Omit<PaidItem, 'id' | 'createdAt'>): PaidItem {
  const state = loadCatalog();
  const item: PaidItem = { ...input, id: crypto.randomUUID(), createdAt: Date.now() };
  state.paidItems.push(item);
  saveCatalog(state);
  return item;
}

export function updatePaidItem(id: string, patch: Partial<Omit<PaidItem, 'id' | 'createdAt'>>) {
  const state = loadCatalog();
  state.paidItems = state.paidItems.map((i) => (i.id === id ? { ...i, ...patch } : i));
  saveCatalog(state);
}

export function removePaidItem(id: string) {
  const state = loadCatalog();
  state.paidItems = state.paidItems.filter((i) => i.id !== id);
  saveCatalog(state);
}

export function addEnquiry(input: Omit<Enquiry, 'id' | 'createdAt' | 'status'>): Enquiry {
  const state = loadEnquiries();
  const enquiry: Enquiry = { ...input, id: crypto.randomUUID(), createdAt: Date.now(), status: 'new' };
  state.enquiries.push(enquiry);
  saveEnquiries(state);
  return enquiry;
}

export function getEnquiries(): Enquiry[] {
  return [...loadEnquiries().enquiries].sort((a, b) => b.createdAt - a.createdAt);
}

export function getMyEnquiries(email: string): Enquiry[] {
  const lower = email.toLowerCase();
  return getEnquiries().filter((e) => e.email.toLowerCase() === lower);
}

export function setEnquiryStatus(id: string, status: Enquiry['status']) {
  const state = loadEnquiries();
  state.enquiries = state.enquiries.map((e) => (e.id === id ? { ...e, status } : e));
  saveEnquiries(state);
}

export const PAID_KIND_LABELS: Record<PaidKind, string> = {
  video: 'Video lesson',
  paper: 'Practice paper',
  mock: 'Mock test',
  material: 'Study material',
};
