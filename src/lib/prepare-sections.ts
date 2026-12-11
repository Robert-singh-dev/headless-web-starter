import { enrichSectionsMedia } from "@/lib/wordpress";
import type { PageSection } from "@/types/sections";

/**
 * Prepares ACF Flexible Content sections for rendering.
 * Enriches numeric attachment IDs with WordPress media metadata and serves as
 * the extension point for any project-specific server-side hydration.
 */
export async function preparePageSections(
  _pathname: string,
  rawSections: PageSection[]
): Promise<PageSection[]> {
  if (rawSections.length === 0) {
    return [];
  }

  return enrichSectionsMedia(rawSections);
}
