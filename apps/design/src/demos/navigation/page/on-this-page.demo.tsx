import { OnThisPage } from "@locusgraph/components";
import { defineDemo, text, toggle } from "../../../registry/define-demo";
import { DemoArticle, demoSections, ReadingFrame } from "./demo-reading";

const basicSections = demoSections("list-basic");
const nestedSections = demoSections("list-nested", true);
const titledSections = demoSections("list-titled");

function Basic() {
  return (
    <ReadingFrame scrollId="list-basic-scroll" className="grid grid-cols-[1fr_9rem] gap-8">
      <DemoArticle id="list-basic-article" sections={basicSections} />
      <aside className="sticky top-0 self-start">
        <OnThisPage sections={basicSections} scrollContainerId="list-basic-scroll" />
      </aside>
    </ReadingFrame>
  );
}

function WithNestedSections() {
  return (
    <ReadingFrame scrollId="list-nested-scroll" className="grid grid-cols-[1fr_9rem] gap-8">
      <DemoArticle id="list-nested-article" sections={nestedSections} />
      <aside className="sticky top-0 self-start">
        <OnThisPage sections={nestedSections} scrollContainerId="list-nested-scroll" />
      </aside>
    </ReadingFrame>
  );
}

function CustomTitle() {
  return (
    <ReadingFrame scrollId="list-titled-scroll" className="grid grid-cols-[1fr_9rem] gap-8">
      <DemoArticle id="list-titled-article" sections={titledSections} />
      <aside className="sticky top-0 self-start">
        <OnThisPage
          title="In this guide"
          sections={titledSections}
          scrollContainerId="list-titled-scroll"
        />
      </aside>
    </ReadingFrame>
  );
}

export default defineDemo({
  title: "On This Page",
  isNew: true,
  description:
    "A list of the page's sections that marks the one you are reading. Clicking a section scrolls to it. Works on the window or inside any scrolling pane.",
  controls: { title: text("On this page"), nested: toggle(false) },
  playground: ({ title, nested }) => {
    const sections = demoSections(nested ? "play-nested" : "play", nested);
    return (
      <ReadingFrame scrollId="play-list-scroll" className="grid grid-cols-[1fr_9rem] gap-8">
        <DemoArticle id="play-list-article" sections={sections} />
        <aside className="sticky top-0 self-start">
          <OnThisPage title={title} sections={sections} scrollContainerId="play-list-scroll" />
        </aside>
      </ReadingFrame>
    );
  },
  code: ({ title, nested }) => {
    const titleProp = title === "On this page" ? "" : `\n  title="${title}"`;
    const nestedProp = nested ? ", nested: true" : "";
    return `const sections = [\n  { id: "overview", title: "Overview" },\n  { id: "scopes", title: "Scopes" },\n  { id: "rotate", title: "Rotate a key"${nestedProp} },\n];\n\n<OnThisPage${titleProp}\n  sections={sections}\n/>`;
  },
  props: [
    { name: "sections", type: "{ id: string; title: string; nested?: boolean }[]" },
    { name: "title", type: "string", defaultValue: '"On this page"' },
    { name: "variant", type: '"list" | "rail"', defaultValue: '"list"' },
    { name: "scrollContainerId", type: "string", defaultValue: "the window" },
    { name: "activeLine", type: "number", defaultValue: "120" },
  ],
  examples: {
    Basic: {
      description:
        "Beside an article. The section crossing the line 120 px from the top is marked.",
      component: Basic,
      code: 'const sections = [\n  { id: "overview", title: "Overview" },\n  { id: "create-a-key", title: "Create a key" },\n  { id: "scopes", title: "Scopes" },\n  { id: "rotate", title: "Rotate a key" },\n];\n\n<aside className="sticky top-24 self-start">\n  <OnThisPage sections={sections} />\n</aside>',
    },
    WithNestedSections: {
      description: "Subsections set nested and sit indented under their parent.",
      component: WithNestedSections,
      code: 'const sections = [\n  { id: "overview", title: "Overview" },\n  { id: "create-a-key", title: "Create a key" },\n  { id: "scopes", title: "Scopes" },\n  { id: "rotate", title: "Rotate a key", nested: true },\n];\n\n<aside className="sticky top-24 self-start">\n  <OnThisPage sections={sections} />\n</aside>',
    },
    CustomTitle: {
      description: "Rename the heading, for guides and changelogs.",
      component: CustomTitle,
      code: 'const sections = [\n  { id: "overview", title: "Overview" },\n  { id: "create-a-key", title: "Create a key" },\n  { id: "scopes", title: "Scopes" },\n  { id: "rotate", title: "Rotate a key" },\n];\n\n<aside className="sticky top-24 self-start">\n  <OnThisPage title="In this guide" sections={sections} />\n</aside>',
    },
  },
});
