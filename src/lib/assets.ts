const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Prefixes public asset paths with NEXT_PUBLIC_BASE_PATH when deployed under a subpath (e.g. GitHub Pages).
 */
export function withBasePath(assetPath: string): string {
  if (!BASE_PATH || !assetPath.startsWith("/")) {
    return assetPath;
  }
  return `${BASE_PATH}${assetPath}`;
}
