type WikiBlockType =
  | "p"
  | "h1"
  | "h2"
  | "h3"
  | "bullet"
  | "numbered"
  | "todo"
  | "toggle"
  | "quote"
  | "callout"
  | "code"
  | "divider"
  | "link"
  | "video"
  | "pages";

type WikiVideo = { id: string; start?: number };

type WikiBlock = {
  id: string;
  type: WikiBlockType;
  html: string;
  indent?: number;
  checked?: boolean;
  open?: boolean;
  emoji?: string;
  view?: string;
  pageId?: string;
  video?: WikiVideo;
  wide?: boolean;
  placeholder?: string;
};

type WikiPageRef = { id: string; title: string; icon?: string };

type WikiPerson = { id: string; name: string; description?: string; initials?: string };

type WikiPeer = { id: string; name: string; color: string };

type WikiMentionKind = "person" | "page";

type WikiGap = "first" | "tight" | "text" | "block" | "after-heading" | "heading";

type WikiSection = { key: string; wide: boolean; items: { block: WikiBlock; index: number }[] };

type WikiFocus = { id: string; at: number | "start" | "end" };

export type {
  WikiBlock,
  WikiBlockType,
  WikiFocus,
  WikiGap,
  WikiMentionKind,
  WikiPageRef,
  WikiPeer,
  WikiPerson,
  WikiSection,
  WikiVideo,
};
