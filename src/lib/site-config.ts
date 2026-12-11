export function getWordPressPublicBaseUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_WORDPRESS_URL?.trim() ||
    process.env.WORDPRESS_API_URL?.trim() ||
    "";
  return raw
    .replace(/\/+$/, "")
    .replace(/\/wp-json\/wp\/v2$/i, "")
    .replace(/\/wp-json$/i, "");
}

/**
 * Resolves relative `/wp-content/...` or root-relative WordPress URLs into
 * absolute URLs pointing at the configured WordPress origin.
 */
export function resolveWpAssetUrl(url: string | null | undefined): string {
  if (!url || typeof url !== "string") {
    return "";
  }
  const trimmed = url.trim();
  if (!trimmed) {
    return "";
  }
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:")
  ) {
    return trimmed;
  }

  const base = getWordPressPublicBaseUrl();
  if (!base) {
    return trimmed;
  }

  if (trimmed.startsWith("/")) {
    return `${base}${trimmed}`;
  }

  return `${base}/${trimmed}`;
}

/**
 * Converts internal WordPress page links into clean local Next.js routes
 * while preserving external URLs, wp-content file downloads, tel:, mailto:, and hash anchors.
 */
export function normalizeHref(href: string | null | undefined): string {
  if (!href || typeof href !== "string") {
    return "#";
  }
  const trimmed = href.trim();
  if (!trimmed) {
    return "#";
  }
  if (
    trimmed.startsWith("#") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:")
  ) {
    return trimmed;
  }

  const base = getWordPressPublicBaseUrl();
  if (base && (trimmed.startsWith("http://") || trimmed.startsWith("https://"))) {
    try {
      const targetUrl = new URL(trimmed);
      const wpUrl = new URL(base);
      const targetHost = targetUrl.hostname.replace(/^www\./i, "").toLowerCase();
      const wpHost = wpUrl.hostname.replace(/^www\./i, "").toLowerCase();

      if (targetHost === wpHost) {
        if (targetUrl.pathname.startsWith("/wp-content/")) {
          return trimmed;
        }
        return `${targetUrl.pathname}${targetUrl.search}${targetUrl.hash}` || "/";
      }
    } catch {
      return trimmed;
    }
  }

  return trimmed;
}

export function isExternalHref(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}
