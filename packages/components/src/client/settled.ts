async function settled(run: () => unknown) {
  try {
    await run();
    return true;
  } catch {
    return false;
  }
}

export { settled };
