/** Join an owned portal's exit lifecycle before checking its removal. */
export async function settlePortalAnimations(
  element: Element | null,
  subtree = true,
) {
  if (!element) return;
  // Removing a portal may cancel its animation; DOM assertions still govern
  // whether dismissal completed successfully.
  await Promise.allSettled(
    element.getAnimations({ subtree }).map((animation) => animation.finished),
  );
}
