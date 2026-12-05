import { LandingHero } from "./landing-hero";
import { CtaBand } from "./sections/cta-band";
import { FeaturePanels } from "./sections/feature-panels";
import { InstallRow } from "./sections/install-row";
import { NumbersStrip } from "./sections/numbers-strip";
import { Statement } from "./sections/statement";
import { HeroStage } from "./stage/hero-stage";

export function LandingPage() {
  return (
    <article className="flex w-full min-w-0 flex-col">
      <LandingHero />
      <HeroStage />
      <div className="flex flex-col gap-16 pt-32 pb-40 sm:gap-20 sm:pt-44 sm:pb-52">
        <Statement
          lead="Every part asks first."
          accent="asks first"
          rest="Approvals, plans and logs, built in."
        />
        <FeaturePanels />
      </div>
      <div className="flex flex-col gap-16 pb-40 sm:gap-20 sm:pb-52">
        <Statement
          lead="Everything ships."
          accent="ships"
          rest="Typed, documented, ready to copy."
        />
        <NumbersStrip />
      </div>
      <div className="flex flex-col gap-16 pb-40 sm:gap-20 sm:pb-52">
        <Statement lead="Start in a minute." accent="a minute" />
        <InstallRow />
      </div>
      <CtaBand />
    </article>
  );
}
