/** Human-readable URL anchors — shareable as /#the-vision, /#crochet, etc. */

export const anchor = {
  title: "title",
  theVision: "the-vision",
  theVisionStrategy: "the-vision-strategy",
  opportunities: "opportunities",
  crochet: "crochet",
  crochetAction: "crochet-action",
  tenniscore: "tenniscore",
  tenniscoreAction: "tenniscore-action",
  resortWear: "resort-wear",
  resortWearAction: "resort-wear-action",
  prioritisationIntro: "prioritisation-intro",
  prioritisation: "prioritisation",
  prioritisationScoring: "prioritisation-scoring",
  trendRunway: "trend-runway",
  trendRunwayPeak: "trend-runway-peak",
  technicalIntro: "technical-intro",
  technicalExecution: "technical-execution",
  technicalLinking: "technical-linking",
  automation: "automation",
  automationSolution: "automation-solution",
  kpisIntro: "kpis-intro",
  kpis: "kpis",
  kpisCommercial: "kpis-commercial",
  first90Days: "first-90-days",
  first90DaysScale: "first-90-days-scale",
  summary: "summary",
  dataSources: "data-sources",
  contact: "contact",
} as const;

export type SlideAnchor = (typeof anchor)[keyof typeof anchor];

export const CHAPTERS = [
  { id: anchor.title, label: "Title", targetId: anchor.title },
  { id: anchor.theVision, label: "The Vision", targetId: anchor.theVision },
  { id: anchor.crochet, label: "Crochet", targetId: anchor.crochet },
  { id: anchor.tenniscore, label: "Tenniscore", targetId: anchor.tenniscore },
  { id: anchor.resortWear, label: "Resort Wear", targetId: anchor.resortWear },
  { id: anchor.prioritisation, label: "Prioritisation", targetId: anchor.prioritisation },
  { id: anchor.trendRunway, label: "Trend Runway", targetId: anchor.trendRunway },
  { id: anchor.technicalExecution, label: "Technical", targetId: anchor.technicalExecution },
  { id: anchor.automation, label: "Automation", targetId: anchor.automation },
  { id: anchor.kpis, label: "KPIs", targetId: anchor.kpis },
  { id: anchor.first90Days, label: "90 Days", targetId: anchor.first90Days },
  { id: anchor.summary, label: "Summary", targetId: anchor.summary },
  { id: anchor.contact, label: "Contact", targetId: anchor.contact },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];

const ANCHOR_TO_CHAPTER: Record<SlideAnchor, ChapterId> = {
  [anchor.title]: anchor.title,
  [anchor.theVision]: anchor.theVision,
  [anchor.theVisionStrategy]: anchor.theVision,
  [anchor.opportunities]: anchor.crochet,
  [anchor.crochet]: anchor.crochet,
  [anchor.crochetAction]: anchor.crochet,
  [anchor.tenniscore]: anchor.tenniscore,
  [anchor.tenniscoreAction]: anchor.tenniscore,
  [anchor.resortWear]: anchor.resortWear,
  [anchor.resortWearAction]: anchor.resortWear,
  [anchor.prioritisationIntro]: anchor.prioritisation,
  [anchor.prioritisation]: anchor.prioritisation,
  [anchor.prioritisationScoring]: anchor.prioritisation,
  [anchor.trendRunway]: anchor.trendRunway,
  [anchor.trendRunwayPeak]: anchor.trendRunway,
  [anchor.technicalIntro]: anchor.technicalExecution,
  [anchor.technicalExecution]: anchor.technicalExecution,
  [anchor.technicalLinking]: anchor.technicalExecution,
  [anchor.automation]: anchor.automation,
  [anchor.automationSolution]: anchor.automation,
  [anchor.kpisIntro]: anchor.kpis,
  [anchor.kpis]: anchor.kpis,
  [anchor.kpisCommercial]: anchor.kpis,
  [anchor.first90Days]: anchor.first90Days,
  [anchor.first90DaysScale]: anchor.first90Days,
  [anchor.summary]: anchor.summary,
  [anchor.dataSources]: anchor.summary,
  [anchor.contact]: anchor.contact,
};

export function resolveChapter(slideId: string): ChapterId {
  return ANCHOR_TO_CHAPTER[slideId as SlideAnchor] ?? CHAPTERS[0].id;
}

export function isSlideAnchor(value: string): value is SlideAnchor {
  return value in ANCHOR_TO_CHAPTER;
}

export function scrollToAnchor(targetId: string, behavior: ScrollBehavior = "smooth") {
  const target = document.getElementById(targetId);
  const mainEl = document.getElementById("main-scroll");
  if (!target || !mainEl) return false;

  mainEl.scrollTo({
    top: target.offsetTop,
    behavior,
  });

  if (window.location.hash !== `#${targetId}`) {
    history.replaceState(null, "", `#${targetId}`);
  }

  return true;
}
