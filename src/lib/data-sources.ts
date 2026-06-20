/** Per-slide source footnotes — matched to content on each slide (UK, Jun 2026). */

export const slideSources = {
  crochet: {
    insight: "Google Trends (UK) · Pinterest Trends (GB&I)",
    action: "Semrush UK (Jun 2026) · RL UK sitemap · Reiss sitemap · Wayback Machine",
  },
  tenniscore: {
    insight: 'Google Trends — "tennis aesthetic", UK, 5yr',
    action: "Semrush UK (Jun 2026) · RL UK category sitemap · Hugo Boss UK sitemap",
  },
  resortWear: {
    insight: "Semrush UK (Jun 2026) · Google SERP · RL UK site structure",
    action: "RL UK sitemap · Tommy Hilfiger, Zara & Boss sitemaps",
  },
  prioritisation: {
    scoring: "Derived from Semrush, trend data & sitemap audits (Jun 2026)",
  },
} as const;

export const appendixSources = [
  {
    topic: "Search demand & difficulty",
    items: ["Semrush — UK volume, global volume, KD, intent (Jun 2026)"],
  },
  {
    topic: "Trend timing",
    items: [
      "Google Trends — UK, 5-year seasonality",
      "Pinterest Trends — Great Britain & Ireland",
    ],
  },
  {
    topic: "Ralph Lauren inventory & IA",
    items: [
      "RL UK sitemaps: facetsitemap.xml, categorysitemap.xml, productsitemap_0.xml",
    ],
  },
  {
    topic: "Competitor validation",
    items: [
      "Category & product sitemaps: Reiss, Zara UK, Brooks Brothers EU, Burberry ROW, Hugo Boss UK, Tommy Hilfiger UK",
      "Wayback Machine — launch timing verification (verified 19 Jun 2026)",
    ],
  },
] as const;
