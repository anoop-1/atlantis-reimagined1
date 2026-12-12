// Types for src/data/search-terms-2026-12.mjs
export type SearchTermsBlock = { kind: string; place: string; h: string; p: string; links: [string, string][] };
export const SEARCH_TERMS_PATHS: string[];
export const SEARCH_TERMS_CLASS: Record<string, string>;
export function searchTermsFor(path: string): SearchTermsBlock | null;
export function searchTermsHtml(b: SearchTermsBlock): string;
