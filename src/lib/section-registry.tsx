import type { ComponentType } from "react";
import type { AcfSection } from "@/types/wordpress";

/**
 * Register project-specific ACF layouts here.
 *
 * Example:
 * import HeroSection from "@/components/sections/HeroSection/HeroSection";
 *
 * export const sectionRegistry: Record<string, ComponentType<{ data: AcfSection }>> = {
 *   hero_section: HeroSection,
 * };
 *
 * Keep this registry empty in the starter boilerplate. Each client project
 * adds only the sections that exist in its own WordPress ACF configuration.
 */
export const sectionRegistry: Record<
  string,
  ComponentType<{ data: AcfSection }>
> = {};
