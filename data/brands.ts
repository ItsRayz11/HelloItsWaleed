// Brands Waleed has worked with. Used for the logo strip.
// "hasCaseStudy" links through to a full project page when detail exists.
export type Brand = {
  name: string;
  slug: string;
  hasCaseStudy: boolean;
  /** Official logo, self-hosted at /images/brands/. Aspect ratio varies per mark. */
  logo: string;
  /** logo's intrinsic width/height, used to size the <Image> without layout shift. */
  logoSize: { width: number; height: number };
};

export const BRANDS: Brand[] = [
  { name: "Binance", slug: "binance", hasCaseStudy: true, logo: "/images/brands/binance.png", logoSize: { width: 160, height: 160 } },
  { name: "Bitget", slug: "bitget", hasCaseStudy: true, logo: "/images/brands/bitget.png", logoSize: { width: 531, height: 160 } },
  { name: "Vantage Markets", slug: "vantage-markets", hasCaseStudy: true, logo: "/images/brands/vantage-markets.png", logoSize: { width: 692, height: 160 } },
  { name: "Bitget Wallet", slug: "bitget-wallet", hasCaseStudy: true, logo: "/images/brands/bitget-wallet.png", logoSize: { width: 1014, height: 160 } },
  { name: "Coin Bureau", slug: "coin-bureau", hasCaseStudy: true, logo: "/images/brands/coin-bureau.png", logoSize: { width: 518, height: 93 } },
  { name: "IBC Group", slug: "ibc-group", hasCaseStudy: false, logo: "/images/brands/ibc-group.png", logoSize: { width: 766, height: 160 } },
  { name: "ChainGPT", slug: "chaingpt", hasCaseStudy: true, logo: "/images/brands/chaingpt.png", logoSize: { width: 742, height: 160 } },
];
