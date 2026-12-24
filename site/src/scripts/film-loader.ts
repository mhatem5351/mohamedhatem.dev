/**
 * Fetches the player (./film.ts) when the career video is about one screen away, or at once when someone presses it, a
 * part of it, or a link elsewhere on the page that starts it (`data-film-part="0"`). Small on purpose: it is the only
 * film code a page runs for a visitor who never comes to the video.
 */
export function watchFilms(): void {
  for (const root of document.querySelectorAll<HTMLElement>("[data-film]")) {
    let loading = false;
    const load = (press?: MouseEvent) => {
      if (loading) return;
      loading = true;
      io.disconnect();
      document.removeEventListener("click", pressed, true);
      void import("./film").then(({ startFilm }) => {
        startFilm(root);
        // The press that came before the player: play it again, now that something listens.
        (press?.target as Element | undefined)?.closest<HTMLElement>("button, [data-film-part]")?.click();
      });
    };
    const pressed = (e: MouseEvent) => {
      const it = e.target instanceof Element && e.target.closest("button, [data-film-part]");
      if (!it || (!root.contains(it) && !it.matches("[data-film-part]")) || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      load(e);
    };
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && load(), { rootMargin: "100% 0px" });
    io.observe(root);
    document.addEventListener("click", pressed, true);
  }
}
