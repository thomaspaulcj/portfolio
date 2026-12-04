// How strongly the light field glows for a scroll position: full at the top
// and bottom of the page, dimmed in between so the content stays readable.
export function glowAt(scrollY, viewport, pageHeight) {
  const span = viewport * 0.9;
  const end = pageHeight - viewport;
  if (!(span > 0) || !(end > 0)) return 1;
  const clamp = (value) => Math.min(1, Math.max(0, value));
  const top = 1 - clamp(scrollY / span);
  const bottom = clamp((scrollY - (end - span)) / span);
  return Math.max(top, bottom);
}
