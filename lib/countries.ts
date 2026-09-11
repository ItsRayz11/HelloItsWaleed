// Vercel's edge network sets x-vercel-ip-country as an ISO 3166-1 alpha-2 code
// (e.g. "PK", "US"). These turn that code into a display name and flag emoji
// without needing a lookup table or dependency.

let displayNames: Intl.DisplayNames | null = null;
try {
  displayNames = new Intl.DisplayNames(["en"], { type: "region" });
} catch {
  displayNames = null;
}

export function countryName(code: string | null | undefined): string {
  if (!code || code === "XX") return "Unknown";
  return displayNames?.of(code) ?? code;
}

export function countryFlag(code: string | null | undefined): string {
  if (!code || code.length !== 2 || code === "XX") return "🏳️";
  const codePoints = [...code.toUpperCase()].map((c) => 0x1f1e6 - 65 + c.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}
