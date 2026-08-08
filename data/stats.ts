// Every number here traces back to a specific case study — see data/projects.ts.
export type Stat = { value: number; suffix: string; label: string };

export const STATS: Stat[] = [
  { value: 6, suffix: "+", label: "Global Brands" },
  { value: 2000, suffix: "+", label: "Users Onboarded (Bitget Wallet)" },
  { value: 2, suffix: "M+", label: "Content Views Generated (Vantage Markets)" },
  { value: 3, suffix: "M+", label: "Audience Reach Supported (Coin Bureau)" },
];
