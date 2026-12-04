"use client";

import { useSyncExternalStore } from "react";

function subscribeToNothing() {
  return () => {};
}

function useIsClient() {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false
  );
}

export { useIsClient };
