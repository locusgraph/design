import type * as React from "react";
import type { WikiBlock } from "../../model/types";
import type { WikiHandlerContext } from "../handler-context";
import { chooseMenuItem } from "../menu/choose-menu-item";

function handleMenuKey(context: WikiHandlerContext, block: WikiBlock, event: React.KeyboardEvent) {
  const menu = context.menu.current();
  if (!menu || menu.blockId !== block.id) return false;
  const count = context.menu.itemCount();
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const size = count || 1;
    const step = event.key === "ArrowDown" ? 1 : size - 1;
    context.menu.update({ ...menu, index: (menu.index + step) % size });
    return true;
  }
  if (event.key === "Enter" || event.key === "Tab") {
    if (count) {
      event.preventDefault();
      chooseMenuItem(context, menu.index);
      return true;
    }
    context.menu.close();
    return false;
  }
  if (event.key === "Escape") {
    event.preventDefault();
    context.menu.close();
    return true;
  }
  return false;
}

export { handleMenuKey };
