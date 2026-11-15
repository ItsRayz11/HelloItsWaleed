// Ordered as provided. No exact dates were supplied — add real ones here when available
// (e.g. period: "2022 — 2023") rather than displaying invented ones.
export type ExperienceEntry = {
  company: string;
  role: string;
  period?: string;
  summary: string;
  contributions: string[];
  slug?: string; // links to a full case study when one exists
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    company: "Binance",
    role: "Binance Angel & Brand Ambassador",
    summary: "Supported the brand across online and offline channels in the local crypto community.",
    contributions: [
      "Organized and managed multiple crypto events, meetups, and community activities",
      "Built strong relationships with crypto communities, creators, and industry professionals",
      "Helped increase Binance's local visibility through community engagement and online promotion",
    ],
    slug: "binance",
  },
  {
    company: "Vantage Markets",
    role: "Social Media & Content Growth",
    summary: "Built the company's Instagram presence into a real content and paid-media engine.",
    contributions: [
      "Managed social media, content creation, paid ads, and content boosting",
      "Grew Instagram to 10K+ followers and generated 2M+ views",
      "Collaborated with Web2 female influencers and a professional studio agency to produce content",
    ],
    slug: "vantage-markets",
  },
  {
    company: "Bitget",
    role: "Affiliate & Regional Growth Support",
    summary: "Connected the exchange with regional affiliates and KOLs, supporting local leadership.",
    contributions: [
      "Helped Bitget connect with top affiliates and KOLs across the region",
      "Successfully executed an Iftar charity event for Bitget Exchange",
      "Planned and ran multiple marketing and community campaigns",
      "Supported and guided the South Asia Regional Manager with local growth and partnership activities",
    ],
    slug: "bitget",
  },
  {
    company: "Bitget Wallet",
    role: "Affiliate & Ambassador Program Lead",
    summary: "Built the affiliate and ambassador engine behind the Bitget Wallet Card.",
    contributions: [
      "Managed affiliates and growth campaigns for Bitget Wallet Card",
      "Launched and managed the Bitget Wallet Ambassador Program",
      "Organized events and meetups to build awareness and onboard new users",
      "Onboarded 20,000+ users to the Card within a few months, driving activations and spending",
    ],
    slug: "bitget-wallet",
  },
  {
    company: "Coin Bureau",
    role: "Social Media & Content Support",
    summary: "Supported one of crypto's largest media brands across a multi-million-strong audience.",
    contributions: [
      "Managed content and posting for a 3M+ subscriber YouTube audience",
      "Supported content distribution across a 1M+ follower Twitter/X audience",
      "Actively covered and posted updates on major developments and trends in the crypto industry",
    ],
    slug: "coin-bureau",
  },
  {
    company: "ChainGPT",
    role: "Partnerships & Business Development",
    summary: "Connected ChainGPT with startups, investors, and Web3 projects across its ecosystem.",
    contributions: [
      "Facilitated collaborations between ChainGPT and promising startups",
      "Supported startups in building connections with elite investors and potential funding opportunities",
      "Helped identify and develop strategic partnership and fundraising opportunities",
    ],
    slug: "chaingpt",
  },
];
