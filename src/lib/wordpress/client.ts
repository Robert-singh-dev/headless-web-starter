const WORDPRESS_API_URL = process.env.WORDPRESS_API_URL
  ?.trim()
  .replace(/\/+$/, "")
  .replace(/\/wp-json\/wp\/v2$/i, "")
  .replace(/\/wp-json$/i, "");

const USE_REVALIDATE_CACHE = process.env.WORDPRESS_ENABLE_CACHE === "true";

export class WordPressApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "WordPressApiError";
  }
}

export interface WordPressFetchOptions {
  revalidate?: number;
  tags?: string[];
}

function buildAuthHeader(): string | undefined {
  const user = process.env.WORDPRESS_AUTH_USER?.trim();
  const password = process.env.WORDPRESS_AUTH_PASSWORD?.trim();
  if (!user || !password) {
    return undefined;
  }

  const credentials = Buffer.from(`${user}:${password}`).toString("base64");
  return `Basic ${credentials}`;
}

export async function wordpressFetch<T>(
  endpoint: string,
  options?: WordPressFetchOptions,
): Promise<T> {
  if (!WORDPRESS_API_URL) {
    throw new WordPressApiError(
      "WORDPRESS_API_URL is missing. Add it to your .env.local file.",
    );
  }

  const normalizedEndpoint = endpoint.replace(/^\/+/, "");
  const url = `${WORDPRESS_API_URL}/wp-json/wp/v2/${normalizedEndpoint}`;

  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  const authHeader = buildAuthHeader();
  if (authHeader) {
    headers.Authorization = authHeader;
  }

  // Avoid passing both `cache: "no-store"` and `next.revalidate`, which Next.js treats as conflicting.
  const fetchInit: RequestInit & {
    next?: { revalidate?: number; tags?: string[] };
  } =
    options?.revalidate !== undefined || USE_REVALIDATE_CACHE
      ? {
          headers,
          next: {
            revalidate: options?.revalidate ?? 60,
            ...(options?.tags ? { tags: options.tags } : {}),
          },
        }
      : {
          headers,
          cache: "no-store",
        };

  const response = await fetch(url, fetchInit);

  if (!response.ok) {
    throw new WordPressApiError(
      `WordPress API request failed (${response.status}): ${url}`,
      response.status,
    );
  }

  return (await response.json()) as T;
}
