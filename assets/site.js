// Reveals [data-reveal] elements once they scroll into view.
// The .has-reveal class is set in the document head (layout.html) so the
// elements are hidden before first paint. Without JavaScript — or if this
// file fails to load — the CSS never hides them and the section stays visible.
const root = document.documentElement;
const items = [...document.querySelectorAll("[data-reveal]")];

// Tell the head fallback that this file ran, so it keeps .has-reveal.
root.classList.add("reveal-ready");

const reveal = (el) => el.classList.add("is-revealed");

if (items.length && root.classList.contains("has-reveal")) {
  if (!("IntersectionObserver" in window)) {
    items.forEach(reveal);
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.05, rootMargin: "0px" }
    );

    items.forEach((item) => observer.observe(item));
  }
} else {
  items.forEach(reveal);
}
