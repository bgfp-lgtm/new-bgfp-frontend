/**
 * Browsers download every <video poster> straight away, even far down the
 * page, where it competes with the main picture. This sets the poster only
 * once the video is within about a screen of view. Returns a clean-up.
 * Cards in a sideways-scrolling row pass the row's section as `watch`, so
 * every still is ready before anyone swipes to it.
 */
export function lazyPoster(
  el: HTMLVideoElement,
  poster?: string,
  watch: Element = el,
) {
  if (!poster) return () => {};
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      el.poster = poster;
      io.disconnect();
    },
    { rootMargin: "800px" },
  );
  io.observe(watch);
  return () => io.disconnect();
}
