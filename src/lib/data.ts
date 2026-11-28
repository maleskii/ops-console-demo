// All numbers in this demo are fictitious and generated from a fixed seed,
// so every visitor sees the same data and no real company is represented.

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20261128);
const between = (min: number, max: number) => min + rand() * (max - min);
const pick = <T,>(items: readonly T[]) => items[Math.floor(rand() * items.length)];

export const COMPANY = "Acme Supply Co.";
export const CHANNELS = ["Wholesale", "Online store", "Marketplace"] as const;
export type Channel = (typeof CHANNELS)[number];

export const MONTHS = [
  "Nov 25", "Dec 25", "Jan 26", "Feb 26", "Mar 26", "Apr 26",
  "May 26", "Jun 26", "Jul 26", "Aug 26", "Sep 26", "Oct 26",
] as const;

export type MonthRow = {
  month: string;
  revenue: Record<Channel, number>;
  cogs: Record<Channel, number>;
  fees: Record<Channel, number>;
};

const base: Record<Channel, number> = { Wholesale: 410_000, "Online store": 165_000, Marketplace: 92_000 };
const cogsRate: Record<Channel, number> = { Wholesale: 0.61, "Online store": 0.47, Marketplace: 0.49 };
const feeRate: Record<Channel, number> = { Wholesale: 0.02, "Online store": 0.06, Marketplace: 0.17 };
const season = [1.08, 1.34, 0.82, 0.86, 0.95, 1.0, 1.06, 0.98, 0.93, 1.02, 1.09, 1.15];

export const PNL: MonthRow[] = MONTHS.map((month, i) => {
  const revenue = {} as Record<Channel, number>;
  const cogs = {} as Record<Channel, number>;
  const fees = {} as Record<Channel, number>;
  for (const ch of CHANNELS) {
    const growth = 1 + i * (ch === "Online store" ? 0.022 : ch === "Marketplace" ? 0.03 : 0.006);
    const r = Math.round(base[ch] * season[i] * growth * between(0.94, 1.06));
    revenue[ch] = r;
    cogs[ch] = Math.round(r * cogsRate[ch] * between(0.97, 1.03));
    fees[ch] = Math.round(r * feeRate[ch] * between(0.95, 1.05));
  }
  return { month, revenue, cogs, fees };
});

export const OPEX_MONTHLY = 148_000;

export function channelTotals(row: MonthRow) {
  return CHANNELS.map((ch) => {
    const revenue = row.revenue[ch];
    const gross = revenue - row.cogs[ch];
    const contribution = gross - row.fees[ch];
    return { channel: ch, revenue, cogs: row.cogs[ch], fees: row.fees[ch], gross, contribution };
  });
}

export function monthTotals(row: MonthRow) {
  const perChannel = channelTotals(row);
  const revenue = perChannel.reduce((s, c) => s + c.revenue, 0);
  const gross = perChannel.reduce((s, c) => s + c.gross, 0);
  const contribution = perChannel.reduce((s, c) => s + c.contribution, 0);
  return { revenue, gross, contribution, operating: contribution - OPEX_MONTHLY, perChannel };
}

// ---------- Inventory ----------

export type Sku = {
  sku: string;
  name: string;
  category: string;
  onHand: number;
  inTransit: number;
  weeklySales: number;
  daysOfCover: number;
  status: "Healthy" | "Reorder" | "Stockout risk" | "Overstock";
};

const CATALOG: [string, string][] = [
  ["Canvas tote bag", "Bags"], ["Leather card holder", "Accessories"], ["Travel duffel", "Bags"],
  ["Insulated bottle 750ml", "Drinkware"], ["Ceramic mug set", "Drinkware"], ["Desk organizer", "Office"],
  ["Notebook A5 dotted", "Office"], ["Gel pen 12-pack", "Office"], ["Laptop sleeve 14in", "Accessories"],
  ["Phone stand aluminium", "Accessories"], ["Scented candle", "Home"], ["Linen throw", "Home"],
  ["Cotton apron", "Home"], ["Cork coaster set", "Home"], ["Backpack 22L", "Bags"],
  ["Lunch box bento", "Drinkware"], ["Wall planner 2027", "Office"], ["Key organizer", "Accessories"],
  ["Picnic blanket", "Home"], ["Weekender bag", "Bags"], ["Thermal flask 1L", "Drinkware"],
  ["Sticky notes cube", "Office"], ["Passport cover", "Accessories"], ["Storage basket", "Home"],
];

export const INVENTORY: Sku[] = CATALOG.map(([name, category], i) => {
  const weeklySales = Math.round(between(8, 210));
  const coverTarget = pick([4, 9, 16, 28, 45, 70, 120] as const);
  const onHand = Math.max(0, Math.round((weeklySales / 7) * coverTarget * between(0.8, 1.2)));
  const daysOfCover = weeklySales === 0 ? 999 : Math.round(onHand / (weeklySales / 7));
  const inTransit = daysOfCover < 21 ? Math.round(weeklySales * between(1.5, 4)) : rand() > 0.75 ? Math.round(weeklySales * 2) : 0;
  const status: Sku["status"] =
    daysOfCover <= 7 ? "Stockout risk" : daysOfCover <= 21 ? "Reorder" : daysOfCover >= 90 ? "Overstock" : "Healthy";
  return { sku: `AC-${String(1001 + i)}`, name, category, onHand, inTransit, weeklySales, daysOfCover, status };
});

// ---------- Customer onboarding ----------

export type Check = { label: string; result: "pass" | "warn" | "fail"; detail: string };
export type Applicant = {
  id: string;
  company: string;
  city: string;
  submitted: string;
  rep: string;
  requestedLimit: number;
  checks: Check[];
};

const CITIES = ["Austin, TX", "Portland, OR", "Denver, CO", "Raleigh, NC", "Tampa, FL", "Columbus, OH", "Boise, ID", "Tucson, AZ"];
const REPS = ["Dana Whitfield", "Marcus Lee", "Priya Raman"];
const SHOPS = [
  "Juniper & Pine Goods", "Harbor Lane Outfitters", "Northfield Paper Co.", "Copper Kettle Market",
  "Bluebird Home Store", "Willow Street Gifts", "Granite Peak Supply", "Sunroom Collective",
];

export const APPLICANTS: Applicant[] = SHOPS.map((company, i) => {
  const taxOk = rand() > 0.14;
  const stateOk = rand() > 0.3;
  const addressOk = rand() > 0.2;
  const dup = rand() > 0.86;
  return {
    id: `REG-${2301 + i}`,
    company,
    city: CITIES[i],
    submitted: `Nov ${String(14 + i).padStart(2, "0")}, 2026`,
    rep: pick(REPS),
    requestedLimit: Math.round(between(4, 40)) * 500,
    checks: [
      { label: "Tax ID", result: taxOk ? "pass" : "fail", detail: taxOk ? "Active and matches the legal name" : "Not found in the registry" },
      { label: "State registration", result: stateOk ? "pass" : "warn", detail: stateOk ? "Active reseller permit" : "Permit expires within 30 days" },
      { label: "Address", result: addressOk ? "pass" : "warn", detail: addressOk ? "Matches the registry record" : "Suite number differs from the registry" },
      { label: "Duplicate check", result: dup ? "fail" : "pass", detail: dup ? "Same tax ID already exists in the ERP" : "No existing customer with this tax ID" },
    ],
  };
});

// ---------- Monthly close ----------

export const PNL_LINES = [
  "Sales - Online store", "Sales - Marketplace", "Sales - Wholesale", "Cost of goods", "Payment fees",
  "Marketplace fees", "Shipping", "Advertising", "Payroll", "Software", "Rent", "Taxes", "Owner transfer",
] as const;
export type PnlLine = (typeof PNL_LINES)[number];

export type StatementLine = {
  id: number;
  date: string;
  source: "Bank" | "Card" | "Payment provider";
  description: string;
  amount: number;
  suggested: PnlLine;
  confidence: number;
};

const TEMPLATES: [string, StatementLine["source"], PnlLine, number, number, number][] = [
  ["STRIPE PAYOUT", "Payment provider", "Sales - Online store", 2400, 9800, 0.99],
  ["MARKETPLACE SETTLEMENT", "Payment provider", "Sales - Marketplace", 1800, 7200, 0.98],
  ["ACH CREDIT HARBOR LANE OUTFITTERS", "Bank", "Sales - Wholesale", 3200, 14500, 0.93],
  ["WIRE OUT SHENZHEN TRADING LTD", "Bank", "Cost of goods", -22000, -6000, 0.95],
  ["STRIPE FEE", "Payment provider", "Payment fees", -310, -70, 0.99],
  ["MARKETPLACE REFERRAL FEE", "Payment provider", "Marketplace fees", -1300, -280, 0.98],
  ["UPS SHIPPING", "Card", "Shipping", -1900, -240, 0.97],
  ["META ADS", "Card", "Advertising", -3600, -400, 0.98],
  ["GOOGLE ADS", "Card", "Advertising", -2800, -350, 0.98],
  ["GUSTO PAYROLL", "Bank", "Payroll", -41000, -36000, 0.99],
  ["SHOPIFY SUBSCRIPTION", "Card", "Software", -420, -39, 0.97],
  ["NOTION LABS", "Card", "Software", -96, -40, 0.96],
  ["WAREHOUSE LEASE NOV", "Bank", "Rent", -9200, -9200, 0.99],
  ["STATE SALES TAX PMT", "Bank", "Taxes", -7400, -2100, 0.94],
  ["TRANSFER TO 4471", "Bank", "Owner transfer", -12000, -2000, 0.58],
  ["CHECK 1182", "Bank", "Cost of goods", -4800, -600, 0.41],
  ["ZELLE J MARTIN", "Bank", "Payroll", -1800, -300, 0.47],
  ["AMZN MKTP US", "Card", "Software", -260, -18, 0.39],
];

export const STATEMENT: StatementLine[] = Array.from({ length: 42 }, (_, i) => {
  const [desc, source, suggested, min, max, conf] = TEMPLATES[i < TEMPLATES.length ? i : Math.floor(rand() * TEMPLATES.length)];
  const day = 1 + Math.floor(rand() * 30);
  return {
    id: i + 1,
    date: `Oct ${String(day).padStart(2, "0")}`,
    source,
    description: desc,
    amount: Math.round(between(Math.min(min, max), Math.max(min, max)) * 100) / 100,
    suggested,
    confidence: Math.min(0.99, Math.max(0.3, conf + between(-0.03, 0.01))),
  };
}).sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);

export const REVIEW_THRESHOLD = 0.8;

export const money = (n: number, digits = 0) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits });
export const compact = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 1 });
export const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
