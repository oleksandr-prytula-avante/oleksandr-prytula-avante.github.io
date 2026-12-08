import { ESection } from "@root/enums/sections";

export { ESection } from "@root/enums/sections";

export type SectionHash = `#${ESection}`;

export function isSectionHash(
  value: string,
  validHashes: readonly string[],
): value is SectionHash {
  return validHashes.includes(value);
}

export function getCurrentHash(): string {
  // SSR/prerender has no window; callers fall back to the default hash.
  return typeof window === "undefined" ? "" : window.location.hash;
}

export function toSectionHash(sectionId: ESection): SectionHash {
  return `#${sectionId}` as SectionHash;
}
