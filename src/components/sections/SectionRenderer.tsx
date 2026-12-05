import { sectionRegistry } from "@/lib/section-registry";
import type { AcfSection } from "@/types/wordpress";

type SectionRendererProps = {
  sections?: AcfSection[];
};

export default function SectionRenderer({
  sections = [],
}: SectionRendererProps) {
  return (
    <>
      {sections.map((section, index) => {
        const Component = sectionRegistry[section.acf_fc_layout];

        if (!Component) {
          if (process.env.NODE_ENV === "development") {
            console.warn(
              `[Agency Boilerplate] No React component registered for ACF layout: "${section.acf_fc_layout}".`,
            );
          }
          return null;
        }

        return (
          <Component
            key={`${section.acf_fc_layout}-${index}`}
            data={section}
          />
        );
      })}
    </>
  );
}
