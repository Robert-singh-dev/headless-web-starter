import type { ComponentType } from "react";
import type { BaseSectionData } from "@/types/sections";

export type SectionComponent<TData extends BaseSectionData = BaseSectionData> =
  ComponentType<TData>;

/**
 * Register project-specific ACF Flexible Content layouts here.
 * Each key must match the exact `acf_fc_layout` string returned by WordPress.
 *
 * Example:
 * import HeroSection from "@/components/sections/HeroSection";
 *
 * export const sectionRegistry: Record<string, SectionComponent> = {
 *   hero_section: HeroSection,
 * };
 */
export const sectionRegistry: Record<string, SectionComponent> = {};

export function getSectionComponent(
  layoutName: string
): SectionComponent | undefined {
  return sectionRegistry[layoutName];
}
