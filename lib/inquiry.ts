export const roles = [
  "Shop owner",
  "Purchasing",
  "Install lead",
  "Dealer",
  "Other",
] as const;

export const interests = [
  "Clear gloss PPF",
  "Matte / satin PPF",
  "Color PPF",
  "TPU PPF",
  "Nano-ceramic window tint",
  "Photochromic window tint",
  "Dash cam parking radar",
  "Wholesale partnership",
  "Samples",
  "Other",
] as const;

export type Role = (typeof roles)[number];
export type Interest = (typeof interests)[number];

export const intentPresets: Record<
  string,
  { banner: string; interests: Interest[] }
> = {
  sample: {
    banner: "This inquiry is tagged as a sample request.",
    interests: ["Samples"],
  },
  wholesale: {
    banner: "This inquiry is tagged as a wholesale partnership.",
    interests: ["Wholesale partnership"],
  },
  dealer: {
    banner:
      "This inquiry is tagged as a dealer application. You can also read the application outline before you send it.",
    interests: ["Wholesale partnership"],
  },
  starter: {
    banner: "This inquiry is tagged as a starter shop program.",
    interests: ["Clear gloss PPF", "Nano-ceramic window tint"],
  },
  "parking-radar": {
    banner: "This inquiry is tagged as a Sentry Radar dash cam parking monitor inquiry.",
    interests: ["Dash cam parking radar"],
  },
  "full-body": {
    banner: "This inquiry is tagged as a full-vehicle PPF project.",
    interests: ["Clear gloss PPF", "TPU PPF"],
  },
};

export type InquiryInput = {
  company?: unknown;
  contactName?: unknown;
  role?: unknown;
  country?: unknown;
  city?: unknown;
  email?: unknown;
  phone?: unknown;
  productInterest?: unknown;
  quantity?: unknown;
  message?: unknown;
  intent?: unknown;
  consent?: unknown;
  website?: unknown;
  pageUrl?: unknown;
  pageTitle?: unknown;
  language?: unknown;
  utm?: unknown;
};

export const utmKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

export type UtmKey = (typeof utmKeys)[number];
export type Utm = Partial<Record<UtmKey, string>>;

export type InquiryRecord = {
  company: string;
  contactName: string;
  role: Role;
  country: string;
  city: string;
  email: string;
  phone: string;
  productInterest: Interest[];
  quantity: string;
  message: string;
  intent: string;
  consent: true;
  receivedAt: string;
  pageUrl: string;
  pageTitle: string;
  language: string;
  utm: Utm;
};

export type InquiryResult =
  | { ok: true; honeypot: true }
  | { ok: true; record: InquiryRecord }
  | { ok: false; errors: string[] };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function parseInquiry(input: InquiryInput): InquiryResult {
  if (text(input.website, 200)) {
    return { ok: true, honeypot: true };
  }

  const errors: string[] = [];
  const company = text(input.company, 160);
  const contactName = text(input.contactName, 120);
  const role = text(input.role, 40);
  const country = text(input.country, 80);
  const city = text(input.city, 80);
  const email = text(input.email, 160);
  const phone = text(input.phone, 40);
  const quantity = text(input.quantity, 200);
  const message = text(input.message, 4000);
  const intent = text(input.intent, 40);
  const rawInterests = Array.isArray(input.productInterest)
    ? input.productInterest
    : [];
  const productInterest = rawInterests
    .map((item) => text(item, 80))
    .filter((item): item is Interest =>
      (interests as readonly string[]).includes(item),
    );

  if (!company) errors.push("Company name is required.");
  if (!contactName) errors.push("Contact name is required.");
  if (!(roles as readonly string[]).includes(role)) {
    errors.push("Select a role.");
  }
  if (!country) errors.push("Country or region is required.");
  if (!email || !emailPattern.test(email)) errors.push("A valid work email is required.");
  if (productInterest.length === 0) {
    errors.push("Select at least one product interest.");
  }
  if (input.consent !== true) {
    errors.push("Consent to be contacted is required.");
  }
  if (intent && !(intent in intentPresets)) {
    errors.push("Unknown inquiry intent.");
  }

  if (errors.length) return { ok: false, errors };

  const rawUtm =
    input.utm && typeof input.utm === "object" ? (input.utm as Record<string, unknown>) : {};
  const utm: Utm = {};
  for (const key of utmKeys) {
    const value = text(rawUtm[key], 200);
    if (value) utm[key] = value;
  }

  return {
    ok: true,
    record: {
      company,
      contactName,
      role: role as Role,
      country,
      city,
      email,
      phone,
      productInterest,
      quantity,
      message,
      intent,
      consent: true,
      receivedAt: new Date().toISOString(),
      pageUrl: text(input.pageUrl, 500),
      pageTitle: text(input.pageTitle, 200),
      language: text(input.language, 20),
      utm,
    },
  };
}

export const unifiedInquiryEndpoint = "https://inquiry.panpantechnology.com/api/inquiries";
export const leadBrand = "PanPan Auto";

// Maps a validated record to the PanPanTech unified inquiry fields
// (Zoho CRM Leads + Feishu Bitable). Fields with no unified column
// (role, city, intent) go into the message so sales still sees them.
export function toUnifiedPayload(record: InquiryRecord, fallbackPageUrl = "") {
  const pageUrl = record.pageUrl || fallbackPageUrl;
  let siteDomain = "panpanauto.com";
  try {
    if (pageUrl) siteDomain = new URL(pageUrl).hostname;
  } catch {
    // keep the default domain
  }
  // The unified service needs a name of at least 2 characters.
  const name = record.contactName.length >= 2 ? record.contactName : `${record.contactName} (${record.company})`;
  const details = [
    `Role: ${record.role}`,
    record.city ? `City: ${record.city}` : "",
    record.intent ? `Intent: ${record.intent}` : "",
  ].filter(Boolean);
  const message = [details.join("\n"), record.message].filter(Boolean).join("\n\n");

  return {
    name,
    email: record.email,
    company: record.company,
    country: record.country,
    phone: record.phone,
    product_interest: record.productInterest.join(", "),
    quantity: record.quantity,
    message,
    lead_brand: leadBrand,
    site_domain: siteDomain,
    page_url: pageUrl,
    page_title: record.pageTitle,
    language: record.language || "en",
    market: "global",
    ...record.utm,
  };
}
