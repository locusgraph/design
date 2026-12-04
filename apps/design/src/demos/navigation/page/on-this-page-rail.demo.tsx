import { OnThisPage, type RailPlacement } from "@locusgraph/components";
import { defineDemo, select, toggle } from "../../../registry/define-demo";
import { DemoArticle, demoSections, ReadingFrame } from "./demo-reading";

const placements = ["left", "right", "inline"] as const satisfies readonly RailPlacement[];

const leftSections = demoSections("rail-left");
const rightSections = demoSections("rail-right");
const inlineSections = demoSections("rail-inline");

function FixedLeft() {
  return (
    <ReadingFrame
      scrollId="rail-left-scroll"
      className="pl-[210px]"
      outside={
        <OnThisPage
          variant="rail"
          placement="left"
          sections={leftSections}
          contentId="rail-left-article"
          scrollContainerId="rail-left-scroll"
        />
      }
    >
      <DemoArticle id="rail-left-article" sections={leftSections} />
    </ReadingFrame>
  );
}

function FixedRight() {
  return (
    <ReadingFrame
      scrollId="rail-right-scroll"
      className="pr-[210px]"
      outside={
        <OnThisPage
          variant="rail"
          placement="right"
          sections={rightSections}
          contentId="rail-right-article"
          scrollContainerId="rail-right-scroll"
        />
      }
    >
      <DemoArticle id="rail-right-article" sections={rightSections} />
    </ReadingFrame>
  );
}

function InlineInAColumn() {
  return (
    <ReadingFrame scrollId="rail-inline-scroll" className="grid grid-cols-[170px_1fr] gap-8">
      <div className="sticky top-24 self-start">
        <OnThisPage
          variant="rail"
          placement="inline"
          sections={inlineSections}
          scrollContainerId="rail-inline-scroll"
        />
      </div>
      <div>
        <DemoArticle id="rail-inline-article" sections={inlineSections} />
      </div>
    </ReadingFrame>
  );
}

const playgroundPadding: Record<RailPlacement, string> = {
  left: "pl-[210px]",
  right: "pr-[210px]",
  inline: "grid grid-cols-[170px_1fr] gap-8",
};

export default defineDemo({
  title: "On This Page Rail",
  isNew: true,
  description:
    "The rail variant of On This Page, for long reads. One bar per section fills as you read it, the current title swaps beside it with the reading time left, hovering a bar previews its section, and the rail slides in at the first heading and away when the article ends.",
  controls: { placement: select(placements, "left"), readingTime: toggle(true) },
  playground: ({ placement, readingTime }) => {
    const sections = demoSections(`play-rail-${placement}`);
    const rail = (
      <OnThisPage
        variant="rail"
        placement={placement}
        showReadingTime={readingTime}
        sections={sections}
        contentId="play-rail-article"
        scrollContainerId="play-rail-scroll"
      />
    );
    const isInline = placement === "inline";
    return (
      <ReadingFrame
        scrollId="play-rail-scroll"
        className={playgroundPadding[placement]}
        outside={isInline ? undefined : rail}
      >
        {isInline && <div className="sticky top-24 self-start">{rail}</div>}
        <div>
          <DemoArticle id="play-rail-article" sections={sections} />
        </div>
      </ReadingFrame>
    );
  },
  code: ({ placement, readingTime }) =>
    `<OnThisPage\n  variant="rail"\n  placement="${placement}"\n${readingTime ? "" : "  showReadingTime={false}\n"}  sections={sections}${placement === "inline" ? "" : '\n  contentId="article-body"'}\n/>`,
  props: [
    { name: "variant", type: '"list" | "rail"', defaultValue: '"list"' },
    { name: "placement", type: '"left" | "right" | "inline"', defaultValue: '"left"' },
    { name: "sections", type: "{ id: string; title: string }[]" },
    { name: "contentId", type: "string", defaultValue: "the article around the first heading" },
    { name: "scrollContainerId", type: "string", defaultValue: "the window" },
    { name: "activeLine", type: "number", defaultValue: "120" },
    { name: "showReadingTime", type: "boolean", defaultValue: "true" },
    { name: "title", type: "string", defaultValue: '"On this page"' },
  ],
  examples: {
    FixedLeft: {
      description:
        "Pinned to the left edge, as on a blog. Hidden above the first heading and after the article ends.",
      component: FixedLeft,
      code: '<OnThisPage\n  variant="rail"\n  placement="left"\n  sections={sections}\n  contentId="article-body"\n/>\n<article id="article-body">…</article>',
    },
    FixedRight: {
      description: "The mirror image, for layouts whose left side is taken by navigation.",
      component: FixedRight,
      code: '<OnThisPage\n  variant="rail"\n  placement="right"\n  sections={sections}\n  contentId="article-body"\n/>\n<article id="article-body">…</article>',
    },
    InlineInAColumn: {
      description: "Inside a sticky column of its own. Inline rails never hide.",
      component: InlineInAColumn,
      code: '<div className="sticky top-24 self-start">\n  <OnThisPage variant="rail" placement="inline" sections={sections} />\n</div>',
    },
  },
});
