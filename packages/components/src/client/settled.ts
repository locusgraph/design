async function settled(run: () => unknown) {
  try {
    await run();
    return true;
  } catch (error) {
    globalThis.reportError?.(error);
    return false;
  }
}

export { settled };
