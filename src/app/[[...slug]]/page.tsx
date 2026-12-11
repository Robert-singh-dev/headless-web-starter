import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import SectionRenderer from "@/components/SectionRenderer";
import { WordPressContent } from "@/components/wp-content";
import { WordPressErrorCard } from "@/components/wp-error";
import { preparePageSections } from "@/lib/prepare-sections";
import {
  extractPageSections,
  formatWordPressError,
  getAllPages,
  getPageByPath,
  getWordPressBaseUrl,
  isWordPressConfigured,
  stripHtml,
  yoastToMetadata,
  type WordPressPage,
} from "@/lib/wordpress";
import type { PageSection } from "@/types/sections";

type SlugPageProps = {
  params: Promise<{ slug?: string[] }>;
};

function SetupGuide() {
  return (
    <section style={{ padding: "48px 16px" }}>
      <div
        style={{
          borderRadius: "16px",
          border: "1px solid #d1d5db",
          padding: "32px",
          maxWidth: "760px",
          margin: "0 auto",
        }}
      >
        <span
          style={{
            display: "inline-block",
            borderRadius: "999px",
            backgroundColor: "#fef3c7",
            color: "#92400e",
            padding: "4px 12px",
            fontSize: "0.75rem",
            fontWeight: 600,
            marginBottom: "12px",
          }}
        >
          WordPress URL not configured
        </span>
        <h1 style={{ marginBottom: "12px", marginTop: 0 }}>
          Agency Headless Next.js Starter
        </h1>
        <p style={{ margin: 0, color: "#4b5563", lineHeight: 1.6 }}>
          Configure <code>WORDPRESS_API_URL</code> in <code>.env</code> or{" "}
          <code>.env.local</code> to render your WordPress ACF Flexible
          Content sections.
        </p>
      </div>
    </section>
  );
}

export async function generateStaticParams(): Promise<
  Array<{ slug: string[] }>
> {
  const result: Array<{ slug: string[] }> = [{ slug: [] }];
  if (!isWordPressConfigured()) {
    return result;
  }

  try {
    const pages = await getAllPages();
    const seen = new Set<string>([""]);
    const homeSlug = (
      process.env.WORDPRESS_HOME_PAGE_SLUG?.trim() || "home"
    ).toLowerCase();

    for (const page of pages) {
      let cleanPath = "";
      try {
        cleanPath = new URL(page.link).pathname.replace(/^\/+|\/+$/g, "");
      } catch {
        cleanPath = page.slug;
      }

      const lower = cleanPath.toLowerCase();
      if (!lower || lower === homeSlug || seen.has(lower)) {
        continue;
      }
      seen.add(lower);
      result.push({ slug: cleanPath.split("/").filter(Boolean) });
    }
  } catch {
    // Fallback to root param if WordPress is unreachable at build time
  }

  return result;
}

export async function generateMetadata({
  params,
}: SlugPageProps): Promise<Metadata> {
  if (!isWordPressConfigured()) {
    return {};
  }

  const { slug } = await params;
  const segments = slug ?? [];

  try {
    const page = await getPageByPath(segments);
    if (!page) {
      return {};
    }
    return yoastToMetadata(
      page.yoast_head_json,
      stripHtml(page.title.rendered),
      stripHtml(page.excerpt.rendered) || undefined
    );
  } catch {
    return {};
  }
}

async function DynamicWordPressPageContent({ params }: SlugPageProps) {
  if (!isWordPressConfigured()) {
    return <SetupGuide />;
  }

  const { slug } = await params;
  const segments = slug ?? [];
  const isHomeRoute = segments.length === 0;
  const pathname = isHomeRoute ? "/" : `/${segments.join("/")}/`;

  let page: WordPressPage | null = null;
  let errorMessage: string | null = null;

  try {
    page = await getPageByPath(segments);
  } catch (error) {
    errorMessage = formatWordPressError(error);
  }

  if (errorMessage) {
    return <WordPressErrorCard message={errorMessage} />;
  }

  if (!page) {
    if (isHomeRoute) {
      const wpUrl = getWordPressBaseUrl();
      const homeSlug = process.env.WORDPRESS_HOME_PAGE_SLUG?.trim() || "home";
      return (
        <section style={{ padding: "48px 16px" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <h1 style={{ marginTop: 0 }}>
              No &ldquo;Home&rdquo; page found in WordPress
            </h1>
            <p style={{ marginTop: 12, color: "#4b5563", lineHeight: 1.6 }}>
              Set <code>WORDPRESS_HOME_PAGE_ID</code> or publish a page with
              slug <code>{homeSlug}</code> in <code>{wpUrl}</code>.
            </p>
          </div>
        </section>
      );
    }

    notFound();
  }

  const rawSections = extractPageSections(page.acf);
  let sections: PageSection[] = rawSections;

  try {
    sections = await preparePageSections(pathname, rawSections);
  } catch (error) {
    errorMessage = formatWordPressError(error);
  }

  if (errorMessage) {
    return <WordPressErrorCard message={errorMessage} />;
  }

  const bodyHtml = page.content.rendered.trim();

  return (
    <>
      {sections.length > 0 && <SectionRenderer sections={sections} />}

      {bodyHtml && <WordPressContent html={bodyHtml} />}

      {sections.length === 0 && !bodyHtml && (
        <section style={{ padding: "48px 16px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <h1
              style={{ marginBottom: 16 }}
              dangerouslySetInnerHTML={{ __html: page.title.rendered }}
            />
            <WordPressContent
              html=""
              emptyFallback="This WordPress page has no ACF flexible sections or block content yet."
            />
          </div>
        </section>
      )}
    </>
  );
}

export default function DynamicWordPressPage(props: SlugPageProps) {
  return (
    <Suspense fallback={<div style={{ minHeight: "40vh" }} />}>
      <DynamicWordPressPageContent params={props.params} />
    </Suspense>
  );
}
