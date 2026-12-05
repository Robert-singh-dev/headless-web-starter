export type AcfSection = {
  acf_fc_layout: string;
  [key: string]: unknown;
};

export type WordPressRenderedField = {
  rendered: string;
};

export type WordPressPage = {
  id: number;
  date: string;
  slug: string;
  status: string;
  link: string;
  title: WordPressRenderedField;
  content?: WordPressRenderedField;
  excerpt?: WordPressRenderedField;
  acf?: Record<string, unknown> | null;
};

export type WordPressPageResponse = WordPressPage[];
