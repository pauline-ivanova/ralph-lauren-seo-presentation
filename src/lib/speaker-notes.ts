import { anchor, type SlideAnchor } from "@/lib/slide-anchors";

/** Speaker notes keyed by slide anchor — synced with Notes/Presentation v3.md */
export const speakerNotes: Partial<Record<SlideAnchor, string>> = {
  [anchor.theVision]:
    "Good morning. The core premise of my strategy today is simple: if we are building pages when Google Trends hits 100, we have already lost to fast fashion. Our goal is to shift Ralph Lauren from a reactive SEO model to a predictive one. Google Trends is great for confirming demand, but visual platforms reveal it earlier. We need to capture the user during the 'inspiration' phase, build URL authority early, and be firmly positioned in the Top 3 when the commercial peak hits.",
  [anchor.theVisionStrategy]:
    "Good morning. The core premise of my strategy today is simple: if we are building pages when Google Trends hits 100, we have already lost to fast fashion. Our goal is to shift Ralph Lauren from a reactive SEO model to a predictive one. Google Trends is great for confirming demand, but visual platforms reveal it earlier. We need to capture the user during the 'inspiration' phase, build URL authority early, and be firmly positioned in the Top 3 when the commercial peak hits.",

  [anchor.crochet]:
    "Let's look at our first opportunity: Crochet. The data shows a clear pattern—Pinterest interest spikes in spring, followed by commercial Google searches in summer. Reiss reacted to this just last month. Ralph Lauren currently has 14 beautiful crochet SKUs. The beauty of this opportunity is that the inventory already exists; it requires minimal merchandising effort. My recommendation is to deploy an indexable `/r/crochet` facet. It's a quick win that connects existing inventory to high-intent demand.",
  [anchor.crochetAction]:
    "Let's look at our first opportunity: Crochet. The data shows a clear pattern—Pinterest interest spikes in spring, followed by commercial Google searches in summer. Reiss reacted to this just last month. Ralph Lauren currently has 14 beautiful crochet SKUs. The beauty of this opportunity is that the inventory already exists; it requires minimal merchandising effort. My recommendation is to deploy an indexable `/r/crochet` facet. It's a quick win that connects existing inventory to high-intent demand.",

  [anchor.tenniscore]:
    "Our second opportunity is 'Tenniscore'. The search demand for 'tennis aesthetic' hit a five-year high this year. Culturally, most brands are just borrowing this trend, but Ralph Lauren already owns the cultural association. However, technically, we are leaving money on the table. Hugo Boss has a dedicated tennis hub, while our 270+ relevant SKUs are scattered. We need to aggregate this into a curated `/explore/tennis-club/` hub to capture this high-intent lifestyle traffic.",
  [anchor.tenniscoreAction]:
    "Our second opportunity is 'Tenniscore'. The search demand for 'tennis aesthetic' hit a five-year high this year. Culturally, most brands are just borrowing this trend, but Ralph Lauren already owns the cultural association. However, technically, we are leaving money on the table. Hugo Boss has a dedicated tennis hub, while our 270+ relevant SKUs are scattered. We need to aggregate this into a curated `/explore/tennis-club/` hub to capture this high-intent lifestyle traffic.",

  [anchor.resortWear]:
    "The third opportunity is about intent matching. 'Resort Wear' is a highly commercial, premium query. Currently, Ralph Lauren houses this inventory under the `/gifts/vacation-shop/` directory. While the products are right, the URL architecture signals 'gifting' rather than 'luxury seasonal fashion'. We need to elevate Resort Wear out of the gifts section to properly match the user's search intent and capture that premium traffic.",
  [anchor.resortWearAction]:
    "The third opportunity is about intent matching. 'Resort Wear' is a highly commercial, premium query. Currently, Ralph Lauren houses this inventory under the `/gifts/vacation-shop/` directory. While the products are right, the URL architecture signals 'gifting' rather than 'luxury seasonal fashion'. We need to elevate Resort Wear out of the gifts section to properly match the user's search intent and capture that premium traffic.",

  [anchor.prioritisation]:
    "You might ask, 'Why these three trends out of dozens?' I don't rely on gut feeling; I use a weighted prioritisation framework. We score opportunities based on Demand, Brand Fit, Inventory Readiness, and Technical Effort. Crochet scored highest because the inventory is ready and a facet is low-effort to deploy. This framework ensures SEO aligns with actual business capabilities.",
  [anchor.prioritisationScoring]:
    "You might ask, 'Why these three trends out of dozens?' I don't rely on gut feeling; I use a weighted prioritisation framework. We score opportunities based on Demand, Brand Fit, Inventory Readiness, and Technical Effort. Crochet scored highest because the inventory is ready and a facet is low-effort to deploy. This framework ensures SEO aligns with actual business capabilities.",

  [anchor.trendRunway]:
    "How do we make this repeatable? I use a 4-phase runway. We identify the trend early. Crucially, we 'stage' the page months before the peak, allowing Google to index it. When the peak hits, we amplify internal linking. And importantly, the 'Sunset' phase: we don't just blindly 301 redirect everything. We retain recurring seasonal URLs to build long-term authority, and redirect only temporary trends to protect our crawl budget.",
  [anchor.trendRunwayPeak]:
    "How do we make this repeatable? I use a 4-phase runway. We identify the trend early. Crucially, we 'stage' the page months before the peak, allowing Google to index it. When the peak hits, we amplify internal linking. And importantly, the 'Sunset' phase: we don't just blindly 301 redirect everything. We retain recurring seasonal URLs to build long-term authority, and redirect only temporary trends to protect our crawl budget.",

  [anchor.technicalExecution]:
    "Execution must be scalable and safe. A common question is 'How do you avoid facet bloat?' My approach is strict: SEO shouldn't index everything. We only index facets that pass demand and inventory thresholds. Once approved, we use dynamic metadata templates to scale the optimisation instantly. Finally, to ensure these new pages actually rank, we use agile internal linking—like automated 'Trending Now' modules on parent categories—to flow PageRank without requiring constant developer support.",
  [anchor.technicalLinking]:
    "Execution must be scalable and safe. A common question is 'How do you avoid facet bloat?' My approach is strict: SEO shouldn't index everything. We only index facets that pass demand and inventory thresholds. Once approved, we use dynamic metadata templates to scale the optimisation instantly. Finally, to ensure these new pages actually rank, we use agile internal linking—like automated 'Trending Now' modules on parent categories—to flow PageRank without requiring constant developer support.",

  [anchor.automation]:
    "To truly automate this over time, we cannot rely on search volume alone. If an automated script creates a page for a trending term, but we only have two items left, we create a 'Soft 404' for Google. The automation engine must sync search data with our PIM system. The logic gate is simple: only trigger a page creation alert if the search demand is high AND we have sufficient inventory to support it.",
  [anchor.automationSolution]:
    "To truly automate this over time, we cannot rely on search volume alone. If an automated script creates a page for a trending term, but we only have two items left, we create a 'Soft 404' for Google. The automation engine must sync search data with our PIM system. The logic gate is simple: only trigger a page creation alert if the search demand is high AND we have sufficient inventory to support it.",

  [anchor.kpis]:
    "Traffic alone is a vanity metric. I focus on four pillars. Agility: how fast are we getting indexed? Visibility: are we capturing Share of Voice? Quality: is the Add-to-Bag rate strong? And most importantly, Commercial impact: we must look at incremental revenue to ensure our new trend pages are driving new business, not just cannibalising existing categories.",
  [anchor.kpisCommercial]:
    "Traffic alone is a vanity metric. I focus on four pillars. Agility: how fast are we getting indexed? Visibility: are we capturing Share of Voice? Quality: is the Add-to-Bag rate strong? And most importantly, Commercial impact: we must look at incremental revenue to ensure our new trend pages are driving new business, not just cannibalising existing categories.",

  [anchor.first90Days]:
    "If I join the team, here is my focus for the first 90 days. Month 1 is about alignment: auditing our current indexation and sitting down with the Merchandising team to understand our PIM data. Month 2 is about execution: launching a quick win like the Crochet facet to show immediate ROI. By Month 3, the goal is to scale: piloting the automated PIM logic gate and setting up our runway for the upcoming Autumn/Winter trends.",
  [anchor.first90DaysScale]:
    "If I join the team, here is my focus for the first 90 days. Month 1 is about alignment: auditing our current indexation and sitting down with the Merchandising team to understand our PIM data. Month 2 is about execution: launching a quick win like the Crochet facet to show immediate ROI. By Month 3, the goal is to scale: piloting the automated PIM logic gate and setting up our runway for the upcoming Autumn/Winter trends.",

  [anchor.summary]:
    "To summarise: Ralph Lauren has the inventory and the brand authority to dominate emerging trends. By shifting to a proactive model, tightening the sync between search data and our PIM system, and executing with strict technical safeguards, we can consistently capture high-intent traffic before our competitors do. Thank you for your time, and I'd be happy to answer any questions.",

  [anchor.dataSources]:
    'Backup slide for Q&A — use only if asked "where did the numbers come from?"',
};

export function getSpeakerNotes(slideId: string): string | undefined {
  return speakerNotes[slideId as SlideAnchor];
}
