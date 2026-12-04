import type * as React from "react";
import type { WikiBlock } from "../../model/types";
import type { WikiHandlerContext } from "../handler-context";
import { handleEditKey } from "./edit-keys";
import { handleEnterKey } from "./enter-key";
import { handleMarkdownPrefix, handleShortcutKey } from "./format-keys";
import { handleMenuKey } from "./menu-keys";

function handleKeyDown(
  context: WikiHandlerContext,
  block: WikiBlock,
  element: HTMLDivElement,
  event: React.KeyboardEvent
) {
  if (event.nativeEvent.isComposing || event.keyCode === 229) return;
  if (handleMenuKey(context, block, event)) return;
  if (handleShortcutKey(context, block, element, event)) return;
  if (handleMarkdownPrefix(context, block, element, event)) return;
  if (handleEnterKey(context, block, element, event)) return;
  handleEditKey(context, block, element, event);
}

export { handleKeyDown };
