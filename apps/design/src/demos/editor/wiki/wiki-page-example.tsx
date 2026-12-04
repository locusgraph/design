import {
  Avatar,
  AvatarFallback,
  Badge,
  type WikiBlock,
  WikiEditor,
  type WikiEditorApi,
  WikiPage,
  WikiPageCover,
  WikiPageHeader,
  WikiPageList,
  WikiPageProperties,
  WikiPageProperty,
  type WikiPageSize,
  WikiPageVerified,
} from "@locusgraph/components";
import {
  UserCircle as OwnerIcon,
  CalendarCheck as VerifiedIcon,
  Eye as VisibilityIcon,
} from "@phosphor-icons/react/ssr";
import * as React from "react";
import { pageListItems, peersFor, wikiPages, wikiPeople } from "./wiki-content";

type WikiPageExampleProps = {
  initialDocument: () => WikiBlock[];
  size?: WikiPageSize;
  cover?: string | null;
  readOnly?: boolean;
  columns?: boolean;
  fullWidth?: boolean;
  properties?: boolean;
  presence?: boolean;
  stale?: boolean;
};

const listViews = [
  { value: "recent", label: "Recent" },
  {
    value: "review",
    label: "Needs review",
    empty: "Every page has been checked in the last 60 days.",
  },
];

const today = new Date(2026, 11, 4);

function WikiPageExample({
  initialDocument,
  size = "m",
  cover: initialCover = "interactive",
  readOnly,
  columns,
  fullWidth,
  properties = true,
  presence,
  stale,
}: WikiPageExampleProps) {
  const [doc, setDoc] = React.useState(initialDocument);
  const [cover, setCover] = React.useState(initialCover);
  const [icon, setIcon] = React.useState("🚀");
  const [title, setTitle] = React.useState("Shipping a change");
  const [description, setDescription] = React.useState("");
  const [verified, setVerified] = React.useState(
    stale ? new Date(2026, 8, 1) : new Date(2026, 10, 20)
  );
  const editor = React.useRef<WikiEditorApi>(null);
  const peers = presence ? peersFor(doc) : undefined;

  return (
    <WikiPage
      size={size}
      fullWidth={fullWidth}
      className="w-full"
      cover={
        cover ? <WikiPageCover cover={cover} readOnly={readOnly} onCoverChange={setCover} /> : null
      }
    >
      <WikiPageHeader
        title={title}
        description={description}
        icon={icon}
        readOnly={readOnly}
        hasCover={!!cover}
        onTitleChange={setTitle}
        onDescriptionChange={setDescription}
        onIconChange={setIcon}
        onAddCover={() => setCover("interactive")}
        onSubmit={() => editor.current?.focusStart()}
      />
      {properties ? (
        <WikiPageProperties>
          <WikiPageProperty label="Owner" icon={OwnerIcon}>
            <Avatar className="size-5">
              <AvatarFallback className="text-[0.55rem]">AR</AvatarFallback>
            </Avatar>
            Ana Ruiz
          </WikiPageProperty>
          <WikiPageProperty label="Verified" icon={VerifiedIcon}>
            <WikiPageVerified
              date={verified}
              now={today}
              onVerify={readOnly ? undefined : () => setVerified(today)}
            />
          </WikiPageProperty>
          <WikiPageProperty label="Visibility" icon={VisibilityIcon}>
            <Badge variant="secondary">Team</Badge>
          </WikiPageProperty>
        </WikiPageProperties>
      ) : null}
      <WikiEditor
        apiRef={editor}
        value={doc}
        onValueChange={setDoc}
        readOnly={readOnly}
        columns={columns}
        pages={wikiPages}
        people={wikiPeople}
        peers={peers}
        className="mt-6"
        renderPageList={(block, update) => (
          <WikiPageList
            views={listViews}
            view={block.view ?? "recent"}
            onViewChange={(view) => update({ view })}
            items={block.view === "review" ? [] : pageListItems}
            readOnly={readOnly}
          />
        )}
      />
    </WikiPage>
  );
}

export { WikiPageExample };
