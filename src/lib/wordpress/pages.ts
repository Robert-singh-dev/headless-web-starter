import { wordpressFetch, WordPressApiError } from "./client";
import type {
  AcfSection,
  WordPressPage,
  WordPressPageResponse,
} from "@/types/wordpress";

export type FrontendPage = {
  id: number;
  slug: string;
  title: string;
  sections: AcfSection[];
  seo?: {
    description?: string;
  };
};

const sectionsField =
  process.env.WORDPRESS_SECTIONS_FIELD?.trim() || "sections";

function getFieldValue(
  page: WordPressPage,
  fieldName: string,
): unknown {
  return page.acf?.[fieldName];
}

function normalizePage(page: WordPressPage): FrontendPage {
  const rawSections = getFieldValue(page, sectionsField);

  return {
    id: page.id,
    slug: page.slug,
    title: page.title?.rendered
      ? stripHtml(page.title.rendered)
      : page.slug,
    sections: Array.isArray(rawSections)
      ? (rawSections as AcfSection[])
      : [],
    seo: {
      description: page.excerpt?.rendered
        ? stripHtml(page.excerpt.rendered)
        : undefined,
    },
  };
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, "").trim();
}

export async function getWordPressPage(
  slug: string,
): Promise<FrontendPage | null> {
  try {
    if (!slug) {
      const pageId = process.env.WORDPRESS_HOME_PAGE_ID?.trim();

      if (pageId) {
        const page = await wordpressFetch<WordPressPage>(
          `pages/${encodeURIComponent(pageId)}?_embed`,
        );
        return normalizePage(page);
      }

      slug =
        process.env.WORDPRESS_HOME_PAGE_SLUG?.trim() || "home";
    }

    const pages = await wordpressFetch<WordPressPageResponse>(
      `pages?slug=${encodeURIComponent(slug)}&_embed`,
    );

    if (!Array.isArray(pages) || pages.length === 0) {
      return null;
    }

    return normalizePage(pages[0]);
  } catch (error) {
    if (
      error instanceof WordPressApiError &&
      error.status === 404
    ) {
      return null;
    }

    throw error;
  }
}
