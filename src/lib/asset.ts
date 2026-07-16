/**
 * Resolve a public asset path against the app's base URL so it works whether
 * the site is served from a domain root or a subpath (project page).
 * Pass paths relative to /public without a leading slash, e.g. asset("projects/x.png").
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  const clean = path.replace(/^\/+/, "");
  return `${base.replace(/\/+$/, "/")}${clean}`;
}
