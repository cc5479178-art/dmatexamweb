/**
 * Demo campaign store (browser localStorage). Campaigns power the scrolling
 * offer strip at the top of the site. Only 'active' campaigns inside their
 * date range are shown publicly. Drafts stay invisible until approved.
 */

export interface Campaign {
  id: string;
  headline: string;
  offerText: string;
  link: string;
  status: 'draft' | 'active';
  startDate: string; // ISO yyyy-mm-dd, IST
  endDate: string; // ISO yyyy-mm-dd, IST
  createdAt: number;
}

const KEY = 'dmat-campaigns-v1';

function todayISO(): string {
  return new Date().toLocaleDateString('en-CA');
}

const SEED: Campaign[] = [
  {
    id: 'seed-newyear-2027',
    headline: 'New Year. New Goals. Germany 2027.',
    offerText: 'New Year Offer: ₹2,000 off on Complete A to Z',
    link: '/packages/complete',
    status: 'draft',
    startDate: '2027-01-01',
    endDate: '2027-01-10',
    createdAt: 0,
  },
];

function load(): Campaign[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Campaign[];
  } catch {
    /* fall through to seed */
  }
  return SEED;
}

function save(campaigns: Campaign[]) {
  localStorage.setItem(KEY, JSON.stringify(campaigns));
}

export function getCampaigns(): Campaign[] {
  return [...load()].sort((a, b) => b.createdAt - a.createdAt);
}

export function getActiveCampaigns(): Campaign[] {
  const today = todayISO();
  return load().filter((c) => c.status === 'active' && c.startDate <= today && c.endDate >= today);
}

export function addCampaign(input: Omit<Campaign, 'id' | 'createdAt'>): Campaign {
  const campaigns = load();
  const campaign: Campaign = { ...input, id: crypto.randomUUID(), createdAt: Date.now() };
  campaigns.push(campaign);
  save(campaigns);
  return campaign;
}

export function updateCampaign(id: string, patch: Partial<Omit<Campaign, 'id' | 'createdAt'>>) {
  save(load().map((c) => (c.id === id ? { ...c, ...patch } : c)));
}

export function removeCampaign(id: string) {
  save(load().filter((c) => c.id !== id));
}
