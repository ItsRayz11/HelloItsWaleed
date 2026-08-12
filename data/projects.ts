export type Project = {
  slug: string;
  name: string;
  category: string;
  role: string;
  /** Shown on cards + hero of case study. Kept short and factual. */
  summary: string;
  /** Optional — only shown when a concrete metric exists. Never invent numbers. */
  headlineResult?: string;
  challenge: string;
  responsibilities: string[];
  whatIDid: string[];
  results: string[];
  takeaway: string;
  accent: string; // used for the abstract cover treatment
  /** Real cover photo, e.g. "/images/projects/binance/cover.jpg". Falls back to ProjectCover when absent. */
  coverImage?: string;
  /**
   * Real photos for the case-study gallery. Falls back to placeholder tiles when absent.
   * width/height are the file's intrinsic pixel size — the gallery renders each photo at its
   * own aspect ratio so nothing gets cropped.
   */
  gallery?: { src: string; alt: string; width: number; height: number }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "binance",
    name: "Binance",
    category: "Web3 / Centralized Exchange",
    role: "Binance Angel & Brand Ambassador",
    summary:
      "Represented Binance on the ground, organizing events and building the community relationships that pure digital marketing can't reach.",
    challenge:
      "Binance needed a genuine, on-the-ground presence: someone who could represent the brand credibly in front of local crypto communities, creators, and industry professionals, not just push content online.",
    responsibilities: ["Brand Representation", "Event Management", "Community Building", "Partnerships"],
    whatIDid: [
      "Supported the brand across online and offline channels as a Binance Angel & Brand Ambassador",
      "Organized and managed multiple crypto events, meetups, and community activities",
      "Built strong relationships with crypto communities, creators, and industry professionals",
      "Helped increase Binance's local visibility through community engagement and online promotion",
    ],
    results: [
      "Strengthened Binance's local visibility through sustained event activity and community engagement",
    ],
    takeaway:
      "Trust in crypto gets built face-to-face first. Online promotion works best once that credibility already exists offline.",
    accent: "#F0B90B",
    coverImage: "/images/projects/binance/gallery-1.jpg",
    gallery: [
      { src: "/images/projects/binance/gallery-1.jpg", alt: "Binance team group photo at the branded exhibition booth", width: 2000, height: 1334 },
      { src: "/images/projects/binance/gallery-2.jpg", alt: "Binance representative with branded merchandise at a conference booth", width: 2000, height: 1333 },
      { src: "/images/projects/binance/gallery-3.jpg", alt: "Binance Workshop Pakistan group photo", width: 2000, height: 1333 },
      { src: "/images/projects/binance/gallery-4.jpg", alt: "Binance team at an Exchange the World event booth", width: 2000, height: 1333 },
      { src: "/images/projects/binance/gallery-5.jpg", alt: "Binance ambassadors posed at a conference activation", width: 1024, height: 768 },
    ],
  },
  {
    slug: "bitget-wallet",
    name: "Bitget Wallet",
    category: "Web3 / Crypto Wallet",
    role: "Affiliate & Ambassador Program Lead",
    summary:
      "Built the affiliate and ambassador engine behind Bitget Wallet Card, turning awareness into real card activations.",
    headlineResult: "20,000+ users onboarded",
    challenge:
      "Bitget Wallet Card needed more than sign-ups. It needed a structured way to turn interest into active, spending cardholders, driven by a network of affiliates and on-the-ground advocates rather than paid ads alone.",
    responsibilities: ["Partnerships", "Community Building", "Event Management", "Growth Campaigns"],
    whatIDid: [
      "Managed affiliates and growth campaigns for Bitget Wallet Card",
      "Launched and managed the Bitget Wallet Ambassador Program from the ground up",
      "Organized events and meetups to build awareness and onboard new users",
      "Drove card activations and spending through consistent affiliate and community follow-through",
    ],
    results: [
      "Onboarded 20,000+ users to the Card within a few months",
      "Established a repeatable ambassador program structure still driving activations",
    ],
    takeaway:
      "A structured ambassador program with clear ownership converts awareness into activations far more reliably than one-off promotions.",
    accent: "#2E6BFF",
    coverImage: "/images/projects/bitget-wallet/gallery-1.jpg",
    gallery: [
      { src: "/images/projects/bitget-wallet/gallery-1.jpg", alt: "Bitget Wallet ambassador team group photo", width: 2000, height: 1333 },
      { src: "/images/projects/bitget-wallet/gallery-2.jpg", alt: "Bitget Wallet ambassadors posing together", width: 1333, height: 2000 },
      { src: "/images/projects/bitget-wallet/gallery-3.jpg", alt: "Bitget Wallet team members at the event", width: 2000, height: 1333 },
      { src: "/images/projects/bitget-wallet/gallery-4.jpg", alt: "Bitget Wallet team members chatting at the event", width: 1333, height: 2000 },
      { src: "/images/projects/bitget-wallet/gallery-5.jpg", alt: "Bitget Wallet ambassadors group photo, second angle", width: 1333, height: 2000 },
    ],
  },
  {
    slug: "bitget",
    name: "Bitget",
    category: "Web3 / Centralized Exchange",
    role: "Affiliate & Regional Growth Support",
    summary:
      "Connected Bitget Exchange with regional affiliates and KOLs while supporting leadership on the ground.",
    challenge:
      "Bitget Exchange needed to grow its regional network of affiliates and key opinion leaders, while also giving its South Asia Regional Manager local support to execute on growth and partnership priorities.",
    responsibilities: ["Partnerships", "Event Management", "Digital Marketing", "Regional Growth Support"],
    whatIDid: [
      "Helped Bitget connect with top affiliates and KOLs across the region",
      "Successfully executed an Iftar charity event for Bitget Exchange",
      "Planned and ran multiple marketing and community campaigns",
      "Supported and guided the South Asia Regional Manager with local growth and partnership activities",
    ],
    results: [
      "Delivered a well-received regional charity event that strengthened community goodwill",
      "Expanded Bitget's regional affiliate and KOL network",
    ],
    takeaway:
      "Community goodwill initiatives, like the Iftar charity event, build regional brand trust that pure marketing spend can't buy.",
    accent: "#00F0FF",
    coverImage: "/images/projects/bitget/gallery-1.jpg",
    gallery: [
      { src: "/images/projects/bitget/gallery-1.jpg", alt: "Bitget Exchange team posed at the Iftar charity event backdrop", width: 2000, height: 1335 },
      { src: "/images/projects/bitget/gallery-2.jpg", alt: "Bitget Exchange Iftar charity event with the community", width: 2000, height: 1333 },
      { src: "/images/projects/bitget/gallery-3.jpg", alt: "Bitget Exchange Iftar charity event, wide view with attendees seated", width: 1712, height: 904 },
    ],
  },
  {
    slug: "vantage-markets",
    name: "Vantage Markets",
    category: "Trading / Financial Services",
    role: "Social Media & Content Growth",
    summary:
      "Grew Vantage Markets' Instagram from the ground up into a real content and paid-media engine.",
    headlineResult: "10K+ followers · 2M+ views",
    challenge:
      "Vantage Markets needed a stronger, more consistent Instagram presence capable of both organic engagement and paid content performance to reach its target trading audience.",
    responsibilities: ["Social Media", "Content Management", "Paid Ads", "Digital Marketing"],
    whatIDid: [
      "Built and managed the company's online presence with a strong focus on Instagram",
      "Managed social media, content creation, paid ads, and content boosting",
      "Collaborated with Web2 female influencers and a professional studio agency to produce content",
    ],
    results: [
      "Grew Instagram to 10K+ followers",
      "Generated 2M+ views across content and boosted campaigns",
    ],
    takeaway:
      "Pairing owned content with the right creator collaborations compounds reach faster than either working alone.",
    accent: "#1E9E6B",
    coverImage: "/images/projects/vantage-markets/gallery-3.jpg",
    gallery: [
      { src: "/images/projects/vantage-markets/gallery-2.jpg", alt: "Vantage Markets brand event, host presenting on stage", width: 1331, height: 2000 },
      { src: "/images/projects/vantage-markets/gallery-1.jpg", alt: "Vantage Markets content creators studio portrait", width: 1500, height: 2000 },
      { src: "/images/projects/vantage-markets/gallery-3.jpg", alt: "Vantage Markets team member presenting a gift bag at a brand event", width: 2000, height: 1331 },
      { src: "/images/projects/vantage-markets/gallery-4.jpg", alt: "Behind the scenes on a Vantage Markets content shoot", width: 1500, height: 2000 },
      { src: "/images/projects/vantage-markets/gallery-5.jpg", alt: "Vantage Markets content team on a green screen set", width: 2000, height: 1930 },
      { src: "/images/projects/vantage-markets/gallery-6.jpg", alt: "Vantage Markets Instagram content performance overview", width: 641, height: 1280 },
    ],
  },
  {
    slug: "coin-bureau",
    name: "Coin Bureau",
    category: "Crypto Media",
    role: "Social Media & Content Support",
    summary:
      "Supported content and distribution for one of crypto's largest media brands across a multi-million-strong audience.",
    headlineResult: "3M+ YouTube · 1M+ X audience supported",
    challenge:
      "One of the largest crypto media brands needed reliable, fast-moving content support to keep a massive, highly engaged audience up to date across social channels.",
    responsibilities: ["Content Management", "Social Media", "Digital Marketing"],
    whatIDid: [
      "Supported the social media presence of a leading crypto media brand",
      "Managed content and posting for a 3M+ subscriber YouTube audience",
      "Supported content distribution across a 1M+ follower Twitter/X audience",
      "Actively covered and posted updates on major developments and trends in the crypto industry",
    ],
    results: [
      "Kept a combined 3M+ YouTube and 1M+ X audience consistently informed on major industry developments",
    ],
    takeaway:
      "At this scale, speed and accuracy on breaking industry news matter as much as the content itself.",
    accent: "#111111",
  },
  {
    slug: "chaingpt",
    name: "ChainGPT",
    category: "Web3 / AI Infrastructure",
    role: "Partnerships & Business Development",
    summary:
      "Built bridges between ChainGPT and the startups, investors, and Web3 projects that could grow its ecosystem.",
    challenge:
      "ChainGPT wanted stronger connections with promising startups, investors, and Web3 projects, opening the door to partnerships and funding across its ecosystem.",
    responsibilities: ["Partnerships", "Business Development", "Research", "Strategy"],
    whatIDid: [
      "Helped ChainGPT connect with startups, investors, and Web3 projects",
      "Facilitated collaborations between ChainGPT and promising startups",
      "Supported startups in building connections with elite investors and potential funding opportunities",
      "Helped identify and develop strategic partnership and fundraising opportunities",
    ],
    results: [
      "Facilitated new startup collaborations within the ChainGPT ecosystem",
      "Opened investor introduction paths for partner startups",
    ],
    takeaway:
      "In Web3 BD, being a credible connector between founders and investors is often more valuable than any single deal.",
    accent: "#7B5CFF",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
