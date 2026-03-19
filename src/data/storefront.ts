export type ProductPlan = {
  name: string;
  price: string;
  cadence: string;
  note: string;
};

export type CartLine = {
  id: string;
  slug: string;
  title: string;
  game: string;
  planName: string;
  cadence: string;
  unitPrice: string;
  quantity: number;
};

export type ProductEntry = {
  slug: string;
  title: string;
  game: string;
  category: string;
  audience: string;
  excerpt: string;
  overview: string;
  status: string;
  updateCadence: string;
  delivery: string;
  supportLevel: string;
  priceFrom: string;
  accent: string;
  tags: string[];
  highlights: string[];
  features: string[];
  included: string[];
  compatibleWith: string[];
  previewShots: string[];
  plans: ProductPlan[];
  faqs: { question: string; answer: string }[];
  changelog: { version: string; date: string; summary: string }[];
};

export const trustPoints = [
  "Instant digital delivery flow",
  "Premium UI designed for conversion",
  "Structured product tiers and bundles",
  "Account area ready for future backend",
];

export const supportTopics = [
  {
    title: "Setup and onboarding",
    text: "Walkthroughs, install steps, environment setup, and FAQ style help content for first-time buyers.",
  },
  {
    title: "Billing and subscriptions",
    text: "Plan changes, renewals, cancellation messaging, receipts, and account lifecycle screens.",
  },
  {
    title: "Updates and releases",
    text: "Version notes, maintenance banners, service windows, and product status communication.",
  },
];

export const products: ProductEntry[] = [
  {
    slug: "ghostline-suite",
    title: "Ghostline Suite",
    game: "Valor Rift",
    category: "Private Toolkit",
    audience: "Premium buyers",
    excerpt: "Flagship product page demo with premium packaging, structured tiers, and strong conversion layout.",
    overview:
      "Ghostline Suite is the hero product in this demo storefront. It is positioned as a polished, premium toolkit listing with structured offers, update cadence messaging, and a support-first presentation style.",
    status: "Top seller",
    updateCadence: "Updated weekly",
    delivery: "Instant account delivery",
    supportLevel: "Priority desk",
    priceFrom: "$39",
    accent: "from-cyan-400/35 via-sky-400/20 to-emerald-300/15",
    tags: ["Private access", "Weekly updates", "Priority support"],
    highlights: [
      "Clear package hierarchy with entry, monthly, and lifetime tiers",
      "Hero-proof product detail layout with release notes and FAQ",
      "Designed to showcase trust, value, and differentiation",
    ],
    features: [
      "Structured onboarding checklist",
      "Version notes and release timeline",
      "Rich comparison between plans",
      "Compatibility and environment block",
    ],
    included: [
      "Premium product detail layout",
      "Onboarding guidance block",
      "Priority support framing",
      "Roadmap and release storytelling",
    ],
    compatibleWith: ["Windows 11", "Windows 10", "Cloud accounts"],
    previewShots: ["Overview panel", "Plan stack", "Timeline block"],
    plans: [
      { name: "Starter", price: "$39", cadence: "One-time", note: "Best for demos and first-time buyers." },
      { name: "Monthly", price: "$69", cadence: "30 days", note: "Strong default tier with updates included." },
      { name: "Lifetime", price: "$139", cadence: "Lifetime", note: "Premium bundle with priority support." },
    ],
    faqs: [
      { question: "How are updates shown in this demo?", answer: "Each product includes a release note timeline and a visible update cadence block." },
      { question: "Can this page support bundles later?", answer: "Yes. The card and plan structure is built so future bundle pricing can slot in cleanly." },
    ],
    changelog: [
      { version: "v2.8", date: "Mar 14", summary: "UI refresh, feature cleanup, and compatibility copy update." },
      { version: "v2.7", date: "Mar 06", summary: "Added new plan messaging and purchase reassurance section." },
    ],
  },
  {
    slug: "nightfall-panel",
    title: "Nightfall Panel",
    game: "Aether Strike",
    category: "Subscription",
    audience: "Retention-focused stores",
    excerpt: "Subscription-style product card that emphasizes recurring value, patch cadence, and roadmap trust.",
    overview:
      "Nightfall Panel is positioned as a subscription-first offer with clean recurring plan communication, concise trust signals, and a softer premium tone.",
    status: "Monthly pick",
    updateCadence: "Patch day priority",
    delivery: "Member dashboard unlock",
    supportLevel: "Live chat ready",
    priceFrom: "$24",
    accent: "from-fuchsia-400/30 via-violet-400/20 to-sky-300/15",
    tags: ["Recurring plan", "Patch day coverage", "Member area"],
    highlights: [
      "Strong recurring billing presentation",
      "Customer account UX for active plan visibility",
      "Roadmap and cadence messaging that feels credible",
    ],
    features: [
      "Dedicated membership summary block",
      "Release cadence language",
      "Mock account page integration",
      "Support topic routing",
    ],
    included: [
      "Recurring billing presentation",
      "Membership status messaging",
      "Renewal-friendly account UX",
      "Support and update positioning",
    ],
    compatibleWith: ["Windows 11", "Windows 10"],
    previewShots: ["Membership card", "Renewal state", "Support route"],
    plans: [
      { name: "Weekly", price: "$24", cadence: "7 days", note: "Short-cycle access for testing the offer." },
      { name: "Monthly", price: "$54", cadence: "30 days", note: "Main recurring plan in this storefront." },
      { name: "Quarterly", price: "$129", cadence: "90 days", note: "Best for retention-oriented presentation." },
    ],
    faqs: [
      { question: "How would renewals be shown later?", answer: "The account demo already includes plan and renewal placeholders for a future backend." },
      { question: "Is the recurring UX already modeled?", answer: "Yes. This page is intentionally structured for future billing integration." },
    ],
    changelog: [
      { version: "v1.9", date: "Mar 12", summary: "Plan cards tightened and membership details refreshed." },
      { version: "v1.8", date: "Mar 03", summary: "Support copy and roadmap section refined." },
    ],
  },
  {
    slug: "ember-pack",
    title: "Ember Pack",
    game: "Skylance",
    category: "Bundle",
    audience: "Bundle-driven launches",
    excerpt: "Bundle-focused listing with stacked value framing, compact pricing, and strong visual hierarchy.",
    overview:
      "Ember Pack is the bundle story in the demo. It highlights layered value, package comparison, and a tighter card layout for multiple included items.",
    status: "Bundle",
    updateCadence: "Seasonal refresh",
    delivery: "Multi-item bundle unlock",
    supportLevel: "Guided setup",
    priceFrom: "$89",
    accent: "from-orange-300/30 via-rose-400/20 to-amber-200/15",
    tags: ["Bundle", "Multi-package", "Seasonal content"],
    highlights: [
      "Bundle framing with better perceived value",
      "Compact pricing row that still feels premium",
      "Useful for showcasing multi-product merchandising",
    ],
    features: [
      "Bundle-includes section",
      "Category tags and related items",
      "FAQ block tuned for package questions",
      "Cross-sell friendly product layout",
    ],
    included: [
      "Value stacking layout",
      "Bundle comparison framing",
      "Seasonal campaign messaging",
      "Cross-sell ready content blocks",
    ],
    compatibleWith: ["Windows 11", "Windows 10", "Steam environments"],
    previewShots: ["Bundle summary", "Tier framing", "Cross-sell module"],
    plans: [
      { name: "Core", price: "$89", cadence: "Bundle", note: "Essential package with curated components." },
      { name: "Expanded", price: "$129", cadence: "Bundle+", note: "Adds extra content and premium assets." },
      { name: "Creator", price: "$169", cadence: "Bundle Pro", note: "Best visual tier for upsell behavior." },
    ],
    faqs: [
      { question: "What makes the bundle page different?", answer: "It emphasizes included value and package composition rather than a single-feature narrative." },
      { question: "Can this structure support seasonal campaigns?", answer: "Yes. The product card and detail layout are made for drops, bundles, and event campaigns." },
    ],
    changelog: [
      { version: "v3.2", date: "Mar 10", summary: "Bundle composition block refreshed for seasonal drop." },
      { version: "v3.1", date: "Feb 28", summary: "Related products and cross-sell positioning updated." },
    ],
  },
];

export const featuredProducts = products.slice(0, 3);

export const categories = [
  {
    name: "Private Toolkit",
    description: "High-ticket flagship pages with deeper trust framing and roadmap language.",
  },
  {
    name: "Subscription",
    description: "Recurring offers with cadence, renewal, and account-management storytelling.",
  },
  {
    name: "Bundle",
    description: "Multi-item packages that emphasize value stacking and tier comparison.",
  },
];

export const faqItems = [
  {
    question: "Is this a real store or a frontend concept?",
    answer: "This build is a frontend-only concept with mock data and demo interaction states.",
  },
  {
    question: "Can this become a real storefront later?",
    answer: "Yes. The page map, product structure, and account areas are intentionally shaped for a future backend.",
  },
  {
    question: "Will the account page work without auth?",
    answer: "For now it is a fully mocked dashboard that demonstrates the experience without requiring backend services.",
  },
];

export const accountStats = [
  { label: "Active plans", value: "03" },
  { label: "Download slots", value: "12" },
  { label: "Support priority", value: "Gold" },
];

export const mockOrders = [
  { id: "ORD-1048", product: "Ghostline Suite", status: "Active", date: "March 12, 2026" },
  { id: "ORD-1034", product: "Nightfall Panel", status: "Renewing", date: "March 01, 2026" },
  { id: "ORD-0987", product: "Ember Pack", status: "Delivered", date: "February 18, 2026" },
];

export const mockDownloads = [
  { id: "DL-210", product: "Ghostline Suite", build: "v2.8", status: "Ready", expires: "April 02, 2026" },
  { id: "DL-187", product: "Nightfall Panel", build: "v1.9", status: "Synced", expires: "March 28, 2026" },
  { id: "DL-144", product: "Ember Pack", build: "v3.2", status: "Bundle ready", expires: "April 08, 2026" },
];

export const mockSubscriptions = [
  { name: "Nightfall Panel Monthly", status: "Renewing", renewal: "April 01, 2026", perk: "Patch day priority" },
  { name: "Ghostline Priority Desk", status: "Active", renewal: "April 14, 2026", perk: "Fast lane support" },
  { name: "Ember Seasonal Bundle", status: "Scheduled", renewal: "May 03, 2026", perk: "Campaign refresh access" },
];

export const mockSupportThreads = [
  { subject: "Install guide follow-up", status: "Answered", updated: "2 hours ago", channel: "Priority desk" },
  { subject: "Plan migration question", status: "Open", updated: "Yesterday", channel: "Billing route" },
  { subject: "Release notes clarification", status: "Closed", updated: "March 16, 2026", channel: "Product support" },
];

export const mockActivityFeed = [
  { title: "Ghostline Suite synced", detail: "Latest build is ready in the download vault.", time: "Just now" },
  { title: "Nightfall renewal reminder", detail: "Your monthly tier renews in 13 days.", time: "Today" },
  { title: "Support queue updated", detail: "Priority desk replied to your install follow-up.", time: "2 hours ago" },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function parsePrice(price: string) {
  return Number(price.replace(/[^0-9.]/g, ""));
}
