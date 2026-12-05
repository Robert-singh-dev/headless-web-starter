import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SectionRenderer from "@/components/sections/SectionRenderer";
import { getWordPressPage } from "@/lib/wordpress/pages";

type PageProps = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug = [] } = await params;
  const page = await getWordPressPage(slug.join("/"));

  if (!page) return {};

  return {
    title: page.title,
    description: page.seo?.description,
  };
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug = [] } = await params;
  const page = await getWordPressPage(slug.join("/"));

  if (!page) notFound();

  return (
    <main>
      <SectionRenderer sections={page.sections} />
    </main>
  );
}
