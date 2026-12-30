// Prefixes every internal root-relative path (hrefs, image/doc/script asset
// paths) with the deploy base path, set via NEXT_PUBLIC_BASE_PATH at build
// time (e.g. "/ccd" for the iitg.ac.in/ccd subpath deploy). Empty by default,
// so a root-domain deploy (e.g. the ccdnew.avinashgupta.in staging setup)
// needs no change. External links, mailto:, and tel: links pass through
// unchanged. Must mirror next.config.ts's basePath.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBase(path: string): string {
  if (!path) return path;
  if (/^(https?:)?\/\//.test(path) || path.startsWith("mailto:") || path.startsWith("tel:") || path.startsWith("#")) {
    return path;
  }
  return `${BASE_PATH}${path}`;
}
