/**
 * useSmoothScroll – returns a click handler that smoothly scrolls
 * to a hash target (e.g. "#about") with an offset for the fixed navbar.
 */
export function useSmoothScroll(offset = 80) {
  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;

    const top = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top, behavior: "smooth" });
  };

  return scrollTo;
}
