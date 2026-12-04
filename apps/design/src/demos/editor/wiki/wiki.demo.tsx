import { createBlock, WikiEditor, WikiPageList, wikiCovers } from "@locusgraph/components";
import * as React from "react";
import { defineDemo, select, toggle } from "../../../registry/define-demo";
import { blockGallery, columnsDocument, pageListItems, richDocument } from "./wiki-content";
import { WikiPageExample } from "./wiki-page-example";

const sizes = ["m", "s", "l"] as const;
const covers = [
  "interactive",
  ...Object.keys(wikiCovers).filter((name) => name !== "interactive"),
  "none",
] as const;
const contents = ["rich", "blocks", "empty"] as const;

const documents = {
  rich: richDocument,
  blocks: blockGallery,
  empty: () => [createBlock()],
};

function Blocks() {
  const [doc, setDoc] = React.useState(blockGallery);
  return <WikiEditor value={doc} onValueChange={setDoc} className="w-full max-w-2xl" />;
}

function Columns() {
  return (
    <WikiPageExample initialDocument={columnsDocument} columns cover={null} properties={false} />
  );
}

function ReadOnly() {
  return <WikiPageExample initialDocument={richDocument} readOnly cover="memory" />;
}

function Empty() {
  return <WikiPageExample initialDocument={documents.empty} cover={null} properties={false} />;
}

function Stale() {
  return <WikiPageExample initialDocument={richDocument} cover={null} stale presence />;
}

function PageList() {
  const [view, setView] = React.useState("recent");
  return (
    <WikiPageList
      className="w-full max-w-xl"
      views={[
        { value: "recent", label: "Recent" },
        {
          value: "review",
          label: "Needs review",
          empty: "Every page has been checked in the last 60 days.",
        },
      ]}
      view={view}
      onViewChange={setView}
      items={view === "review" ? [] : pageListItems}
    />
  );
}

export default defineDemo({
  title: "Wiki",
  isNew: true,
  previewHeight: "tall",
  description:
    "A block editor for team pages. Type / for blocks, @ to mention someone, [[ to link a page. Markdown shortcuts work as you type, blocks drag by their handle, and the page wraps it with a cover, an icon, a title and properties.",
  controls: {
    content: select(contents),
    size: select(sizes),
    cover: select(covers),
    readOnly: toggle(false),
    columns: toggle(false),
    fullWidth: toggle(false),
    properties: toggle(true),
    presence: toggle(false),
  },
  playground: ({ content, size, cover, readOnly, columns, fullWidth, properties, presence }) => (
    <WikiPageExample
      key={`${content}-${cover}-${readOnly}`}
      initialDocument={documents[content]}
      size={size}
      cover={cover === "none" ? null : cover}
      readOnly={readOnly}
      columns={columns}
      fullWidth={fullWidth}
      properties={properties}
      presence={presence}
    />
  ),
  code: ({ size, cover, readOnly, columns }) =>
    `const [doc, setDoc] = useState(() => markdownToBlocks(markdown, { pages, people }));\n\n<WikiPage size="${size}"${cover === "none" ? "" : ` cover={<WikiPageCover cover="${cover}" onCoverChange={setCover} />}`}>\n  <WikiPageHeader title={title} icon="🚀" onTitleChange={setTitle} onIconChange={setIcon} />\n  <WikiPageProperties>\n    <WikiPageProperty label="Verified" icon={CalendarCheckIcon}>\n      <WikiPageVerified date={verifiedAt} onVerify={verify} />\n    </WikiPageProperty>\n  </WikiPageProperties>\n  <WikiEditor value={doc} onValueChange={setDoc} pages={pages} people={people}${readOnly ? " readOnly" : ""}${columns ? " columns" : ""} />\n</WikiPage>`,
  props: [
    { name: "WikiEditor.value", type: "WikiBlock[]" },
    { name: "WikiEditor.defaultValue", type: "WikiBlock[]" },
    { name: "WikiEditor.onValueChange", type: "(doc: WikiBlock[]) => void" },
    { name: "WikiEditor.readOnly", type: "boolean", defaultValue: "false" },
    { name: "WikiEditor.columns", type: "boolean", defaultValue: "false" },
    { name: "WikiEditor.people", type: "WikiPerson[]", defaultValue: "[]" },
    { name: "WikiEditor.pages", type: "WikiPageRef[]", defaultValue: "[]" },
    { name: "WikiEditor.peers", type: "Record<string, WikiPeer[]>" },
    { name: "WikiEditor.pageHref", type: "(id: string) => string", defaultValue: "#id" },
    { name: "WikiEditor.onMentionClick", type: "(kind, id) => void" },
    { name: "WikiEditor.renderPageList", type: "(block, update) => ReactNode" },
    { name: "WikiEditor.apiRef", type: "Ref<{ focusStart(): void }>" },
    { name: "WikiPage.size", type: "s | m | l", defaultValue: "m" },
    { name: "WikiPage.fullWidth", type: "boolean", defaultValue: "false" },
    { name: "WikiPageCover.cover", type: "keyof wikiCovers | CSS background" },
    { name: "WikiPageHeader.title", type: "string" },
    { name: "WikiPageHeader.icon", type: "string" },
    { name: "WikiPageVerified.staleAfterDays", type: "number", defaultValue: "60" },
    { name: "WikiPageList.views", type: "WikiPageListView[]" },
    { name: "WikiPageList.limit", type: "number", defaultValue: "6" },
  ],
  examples: {
    Blocks: {
      description:
        "Every block type: headings, lists, to-dos, a toggle, quote, callout, code, divider, a page link and a video prompt.",
      component: Blocks,
    },
    Columns: {
      description: "Each heading starts a section; sections sit two to a row on wide screens.",
      component: Columns,
    },
    ReadOnly: {
      description: "Nothing edits. Links open on a plain click and the gutter is hidden.",
      component: ReadOnly,
    },
    Empty: {
      description: "A new page: one empty line that hints at the slash menu.",
      component: Empty,
    },
    Stale: {
      description:
        "Verified more than 60 days ago, so the seal turns warn. A teammate is on the first section.",
      component: Stale,
    },
    PageList: {
      description: "The page list embed on its own, with view tabs, a count and Show all.",
      component: PageList,
    },
  },
  composition: {
    name: "WikiPage",
    children: [
      { name: "WikiPageCover" },
      { name: "WikiPageHeader", children: [{ name: "WikiIconPicker" }] },
      {
        name: "WikiPageProperties",
        children: [{ name: "WikiPageProperty", children: [{ name: "WikiPageVerified" }] }],
      },
      { name: "WikiEditor", children: [{ name: "WikiPageList" }] },
    ],
  },
});
