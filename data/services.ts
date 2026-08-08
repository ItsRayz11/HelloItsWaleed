export type Service = {
  index: string;
  name: string;
  description: string;
  items: string[];
};

export const SERVICES: Service[] = [
  {
    index: "01",
    name: "Community Building & Management",
    description:
      "Building crypto and Web3 communities that stay active long after launch day, not just group chats that go quiet.",
    items: [
      "Community strategy and moderation",
      "Ambassador program design and management",
      "Creator and KOL relationship building",
      "Ongoing engagement and retention",
    ],
  },
  {
    index: "02",
    name: "Brand Ambassadorship & Representation",
    description:
      "Representing your brand credibly in front of real people, online and in the room, the way Binance trusted me to.",
    items: [
      "On-the-ground brand representation",
      "Community and industry relationship building",
      "Local market visibility",
      "Trust-building with creators and professionals",
    ],
  },
  {
    index: "03",
    name: "Event & Meetup Management",
    description:
      "Planning and running crypto meetups, activations, and charity events that leave a real impression.",
    items: [
      "End-to-end event planning",
      "On-site execution and logistics",
      "Community activations",
      "Charity and goodwill initiatives",
    ],
  },
  {
    index: "04",
    name: "Affiliate & KOL Partnerships",
    description:
      "Connecting brands with the affiliates, KOLs, and investors that actually move growth numbers.",
    items: [
      "Affiliate network development",
      "KOL sourcing and management",
      "Partnership facilitation",
      "Investor and startup introductions",
    ],
  },
  {
    index: "05",
    name: "Social Media & Content Management",
    description:
      "Running social channels day to day, from content and posting cadence to paid boosting, for audiences from thousands to millions.",
    items: [
      "Content planning and creation",
      "Paid ads and content boosting",
      "Multi-platform posting and distribution",
      "Influencer and studio collaboration",
    ],
  },
  {
    index: "06",
    name: "Growth Campaigns & User Onboarding",
    description:
      "Designing campaigns that convert interest into activated users, not just impressions.",
    items: [
      "Growth campaign planning",
      "User onboarding funnels",
      "Activation-focused incentives",
      "Performance tracking and iteration",
    ],
  },
];
