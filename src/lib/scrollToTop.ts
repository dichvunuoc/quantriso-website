export function scrollToTop(smooth = true) {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: smooth ? 'smooth' : 'instant',
  });
}

export function scrollElementToTop(
  element: HTMLElement | null,
  smooth = true
) {
  if (!element) {
    scrollToTop(smooth);
    return;
  }
  element.scrollIntoView({
    behavior: smooth ? 'smooth' : 'instant',
    block: 'start',
  });
}
