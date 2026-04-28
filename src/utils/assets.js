const GITHUB_PAGES_BASE = "/Jingyuan-filtration-website";
export function siteBasePath() {
  if (typeof window === "undefined" || window.location.protocol === "file:") return "";
  const pathname = window.location.pathname;
  if (pathname === GITHUB_PAGES_BASE || pathname.startsWith(`${GITHUB_PAGES_BASE}/`)) {
    return GITHUB_PAGES_BASE;
  }
  return "";
}
export function assetPath(path) {
  if (!path) return path;
  if (typeof window !== "undefined" && window.location.protocol === "file:" && path.startsWith("/images/")) {
    return `./public${path}`;
  }
  if (typeof window !== "undefined" && path.startsWith("/images/")) {
    return `${siteBasePath()}${path}`;
  }
  return path;
}
export function currentRoutePath() {
  if (typeof window === "undefined") return "/";
  if (window.location.protocol === "file:") {
    return (window.location.hash.replace(/^#/, "").split("?")[0] || "/").replace(/\/$/, "") || "/";
  }
  const base = siteBasePath();
  let pathname = window.location.pathname;
  if (base && pathname === base) return "/";
  if (base && pathname.startsWith(`${base}/`)) pathname = pathname.slice(base.length);
  return pathname.replace(/\/$/, "") || "/";
}
export function navigateToRoute(path) {
  if (typeof window === "undefined") return;
  if (window.location.protocol === "file:") {
    window.location.hash = path;
    return;
  }
  window.history.pushState({}, "", `${siteBasePath()}${path}`);
}