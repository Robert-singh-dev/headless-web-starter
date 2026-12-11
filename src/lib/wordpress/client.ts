const WORDPRESS_API_URL = process.env.WORDPRESS_API_URL?.replace(/\/$/, "");

export class WordPressApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "WordPressApiError";
  }
}

export async function wordpressFetch<T>(
  endpoint: string,
  options?: { revalidate?: number },
): Promise<T> {
  if (!WORDPRESS_API_URL) {
    throw new WordPressApiError(
      "WORDPRESS_API_URL is missing. Add it to your .env.local file.",
    );
  }

  const normalizedEndpoint = endpoint.replace(/^\/+/, "");
  const url = `${WORDPRESS_API_URL}/wp-json/wp/v2/${normalizedEndpoint}`;

  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: options?.revalidate ?? 60 },
  });

  if (!response.ok) {
    throw new WordPressApiError(
      `WordPress API request failed (${response.status}): ${url}`,
      response.status,
    );
  }

  return (await response.json()) as T;
}
