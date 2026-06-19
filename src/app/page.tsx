"use client";

import { Hero } from "@/components/sections-rl/Hero";
import { TheVision } from "@/components/sections-rl/TheVision";
import { OpportunityCrochet } from "@/components/sections-rl/OpportunityCrochet";
import { OpportunityTenniscore } from "@/components/sections-rl/OpportunityTenniscore";
import { OpportunityResortWear } from "@/components/sections-rl/OpportunityResortWear";
import { PrioritisationFramework } from "@/components/sections-rl/PrioritisationFramework";
import { TrendRunway } from "@/components/sections-rl/TrendRunway";
import { TechnicalExecution } from "@/components/sections-rl/TechnicalExecution";
import { AutomationEngine } from "@/components/sections-rl/AutomationEngine";
import { KPIs } from "@/components/sections-rl/KPIs";
import { First90Days } from "@/components/sections-rl/First90Days";
import { Summary } from "@/components/sections-rl/Summary";
import { DataSourcesAppendix } from "@/components/sections-rl/DataSourcesAppendix";
import { Contact } from "@/components/sections-rl/Contact";

import { StoryTransition } from "@/components/ui/StoryTransition";
import { FadeIn, Slide } from "@/components/ui/Slide";
import { SidebarV3 } from "@/components/SidebarV3";
import { SpeakerNotesPanel } from "@/components/SpeakerNotesPanel";
import { anchor } from "@/lib/slide-anchors";

export default function PresentationRL() {
  return (
    <div className="presentation-root bg-[#F5F5F0] text-[#041E3A] font-sans relative h-[100dvh] overflow-hidden">
      <SidebarV3 />
      <SpeakerNotesPanel />

      <main
        id="main-scroll"
        className="w-full h-[100dvh] overflow-y-auto snap-y snap-mandatory scroll-smooth relative"
      >
        <Slide id={anchor.title}>
          <FadeIn><Hero /></FadeIn>
        </Slide>

        <Slide id={anchor.theVision}>
          <FadeIn><TheVision part="shift" /></FadeIn>
        </Slide>
        <Slide id={anchor.theVisionStrategy}>
          <FadeIn><TheVision part="strategy" /></FadeIn>
        </Slide>

        <Slide id={anchor.opportunities}>
          <FadeIn>
            <StoryTransition text="Three data-backed opportunities where we can apply this predictive model." />
          </FadeIn>
        </Slide>

        <Slide id={anchor.crochet}>
          <FadeIn><OpportunityCrochet part="insight" /></FadeIn>
        </Slide>
        <Slide id={anchor.crochetAction}>
          <FadeIn><OpportunityCrochet part="action" /></FadeIn>
        </Slide>

        <Slide id={anchor.tenniscore}>
          <FadeIn><OpportunityTenniscore part="insight" /></FadeIn>
        </Slide>
        <Slide id={anchor.tenniscoreAction}>
          <FadeIn><OpportunityTenniscore part="action" /></FadeIn>
        </Slide>

        <Slide id={anchor.resortWear}>
          <FadeIn><OpportunityResortWear part="insight" /></FadeIn>
        </Slide>
        <Slide id={anchor.resortWearAction}>
          <FadeIn><OpportunityResortWear part="action" /></FadeIn>
        </Slide>

        <Slide id={anchor.prioritisationIntro}>
          <FadeIn>
            <StoryTransition text="With multiple opportunities identified, how do we decide what to execute first?" />
          </FadeIn>
        </Slide>

        <Slide id={anchor.prioritisation}>
          <FadeIn><PrioritisationFramework part="factors" /></FadeIn>
        </Slide>
        <Slide id={anchor.prioritisationScoring}>
          <FadeIn><PrioritisationFramework part="scoring" /></FadeIn>
        </Slide>

        <Slide id={anchor.trendRunway}>
          <FadeIn><TrendRunway part="early" /></FadeIn>
        </Slide>
        <Slide id={anchor.trendRunwayPeak}>
          <FadeIn><TrendRunway part="peak" /></FadeIn>
        </Slide>

        <Slide id={anchor.technicalIntro}>
          <FadeIn>
            <StoryTransition text="A strategy is only as good as its technical execution." />
          </FadeIn>
        </Slide>

        <Slide id={anchor.technicalExecution}>
          <FadeIn><TechnicalExecution part="indexation" /></FadeIn>
        </Slide>
        <Slide id={anchor.technicalLinking}>
          <FadeIn><TechnicalExecution part="linking" /></FadeIn>
        </Slide>

        <Slide id={anchor.automation}>
          <FadeIn><AutomationEngine part="problem" /></FadeIn>
        </Slide>
        <Slide id={anchor.automationSolution}>
          <FadeIn><AutomationEngine part="solution" /></FadeIn>
        </Slide>

        <Slide id={anchor.kpisIntro}>
          <FadeIn>
            <StoryTransition text="We must measure success not just in traffic, but in commercial value." />
          </FadeIn>
        </Slide>

        <Slide id={anchor.kpis}>
          <FadeIn><KPIs part="growth" /></FadeIn>
        </Slide>
        <Slide id={anchor.kpisCommercial}>
          <FadeIn><KPIs part="commercial" /></FadeIn>
        </Slide>

        <Slide id={anchor.first90Days}>
          <FadeIn><First90Days part="start" /></FadeIn>
        </Slide>
        <Slide id={anchor.first90DaysScale}>
          <FadeIn><First90Days part="scale" /></FadeIn>
        </Slide>

        <Slide id={anchor.summary}>
          <FadeIn><Summary /></FadeIn>
        </Slide>

        <Slide id={anchor.dataSources}>
          <FadeIn><DataSourcesAppendix /></FadeIn>
        </Slide>

        <Slide id={anchor.contact}>
          <FadeIn><Contact /></FadeIn>
        </Slide>
      </main>
    </div>
  );
}
