/**
 * The career video's player (components/story/StoryVideo.astro). One state on the root, read by styles/film.css:
 *   idle      the poster, nothing downloaded
 *   preview   running by itself, without sound, because most of it is on screen
 *   playing / paused   the visitor is in charge
 *   ended     the poster again, with what to do next
 *   failed    the film didn't load: a sentence and a way to read it
 * Once the visitor has pressed anything, the film never starts by itself again; it still pauses when it leaves the
 * screen, and goes on when it comes back if it was running.
 */
import { motionPaused } from "./motion-pref";
import { track, type EventName } from "./track";

type State = "idle" | "preview" | "playing" | "paused" | "ended" | "failed";

/** iPhones have no full screen for a page's own element, only for the video itself. */
type AppleVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

const clock = (s: number): string => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const saysNo = (query: string): boolean => matchMedia(query).matches;

/** False for visitors who asked for less motion or less data, and while the site's motion is paused. */
function mayStartItself(): boolean {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return !saysNo("(prefers-reduced-motion: reduce)") && !saysNo("(prefers-reduced-data: reduce)") && !connection?.saveData && !motionPaused();
}

/** "/story/?t=12" → 12 */
export function momentOf(search: string, duration: number): number {
  const t = Number(/^(\d+(?:\.\d+)?)s?$/.exec(new URLSearchParams(search).get("t") ?? "")?.[1]);
  return t > 0 && t < duration ? t : 0;
}

export function startFilm(root: HTMLElement): void {
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const video = $<AppleVideo>("video");
  const stage = $(".film__stage");
  const plate = $(".film__plate");
  const seek = $<HTMLInputElement>("[data-film-seek]");
  const playBtn = $<HTMLButtonElement>("[data-film-play]");
  const muteBtn = $<HTMLButtonElement>("[data-film-mute]");
  const fullBtn = $<HTMLButtonElement>("[data-film-full]");
  const now = $("[data-film-now]");
  const parts = [...document.querySelectorAll<HTMLAnchorElement>("[data-film-part]")];
  const list = [...root.querySelectorAll<HTMLAnchorElement>("[data-film-part]")];
  const starts = list.map((a) => Number(a.dataset.filmPart));
  const nodes = [...root.querySelectorAll<HTMLElement>("[data-start]")];
  const duration = Number(seek.max);
  /** A link to a moment starts there; "Play with sound" then starts there too. */
  const from = root.classList.contains("film--story") ? momentOf(location.search, duration) : 0;

  let state: State = "idle";
  let touched = false;
  let resume = false;
  let inView = false;
  let frame = 0;
  let shownPart = -1;

  const counted = new Set<EventName>();
  const count = (event: EventName) => {
    if (counted.has(event)) return;
    counted.add(event);
    track(event, "story");
  };

  const set = (next: State) => {
    state = next;
    root.dataset.state = next;
    const running = next === "preview" || next === "playing";
    playBtn.setAttribute("aria-label", (running ? playBtn.dataset.pause : playBtn.dataset.play)!);
    if (running !== root.hasAttribute("data-running")) document.dispatchEvent(new CustomEvent("mh:film", { detail: { running } }));
    root.toggleAttribute("data-running", running);
    if (running) frame ||= requestAnimationFrame(tick);
  };
  const sound = () => {
    root.toggleAttribute("data-muted", video.muted);
    muteBtn.setAttribute("aria-label", (video.muted ? muteBtn.dataset.on : muteBtn.dataset.off)!);
  };

  /** Moves the wire, the clock and the marked part to the film's position. */
  const draw = (at = video.currentTime) => {
    root.style.setProperty("--film-at", `${Math.min(100, (at / duration) * 100)}%`);
    if (document.activeElement !== seek || root.hasAttribute("data-running")) seek.value = String(at);
    const text = clock(Math.min(at, duration));
    if (now.textContent !== text || shownPart < 0) {
      now.textContent = text;
      const part = Math.max(0, starts.findLastIndex((s) => s <= at + 0.05));
      seek.setAttribute(
        "aria-valuetext",
        seek.dataset.text!.replace("{now}", text).replace("{total}", clock(duration)).replace(/: \{chapter\}/, list[part] ? `: ${list[part].lastElementChild!.textContent}` : ""),
      );
      if (part !== shownPart) {
        shownPart = part;
        nodes.forEach((n) => n.toggleAttribute("data-past", Number(n.dataset.start) <= at + 0.05));
        list.forEach((a, i) => (i === part && state !== "idle" ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
        showPart(list[part]);
      }
    }
  };
  /** On phones the parts are a strip that scrolls sideways: the running one is kept in sight (never the page itself). */
  const showPart = (a: HTMLElement | undefined) => {
    const strip = a?.closest("ol");
    if (!a || !strip || strip.scrollWidth <= strip.clientWidth + 1 || state === "idle") return;
    const delta = a.getBoundingClientRect().left + a.offsetWidth / 2 - (strip.getBoundingClientRect().left + strip.clientWidth / 2);
    strip.scrollBy({ left: delta, behavior: saysNo("(prefers-reduced-motion: reduce)") ? "auto" : "smooth" });
  };
  const tick = () => {
    frame = 0;
    if (!root.hasAttribute("data-running")) return;
    draw();
    frame = requestAnimationFrame(tick);
  };

  const goTo = (seconds: number) => {
    // Before the film's header is in, iPhones ignore a new position: set it when they can take it.
    if (video.readyState === 0) video.addEventListener("loadedmetadata", () => void (video.currentTime = seconds), { once: true });
    else video.currentTime = seconds;
    draw(seconds);
  };

  /** The visitor's own start: with sound, from `at` (undefined: where it stands). */
  const play = (at?: number, withSound = true) => {
    touched = true;
    resume = false;
    if (withSound) {
      video.muted = false;
      count("video_sound");
    }
    sound();
    if (at !== undefined) goTo(at);
    // Already running (the silent start): the video says nothing new, so the state is ours to change.
    if (!video.paused) set("playing");
    video.play().catch((e: DOMException) => {
      // A browser that allows no sound here: go on without it, the button stays.
      if (e.name === "NotAllowedError" && !video.muted) {
        touched = false;
        video.muted = true;
        sound();
        void video.play().catch(() => set("idle"));
      }
    });
  };
  const preview = () => {
    video.muted = true;
    sound();
    if (from && video.currentTime === 0) goTo(from);
    // Refused (low power mode, a browser setting): the poster and its button stay.
    video.play().catch(() => {});
  };
  const pause = () => {
    touched = true;
    resume = false;
    video.pause();
  };

  /* ---------- the video's own events ---------- */
  video.addEventListener("play", () => {
    set(touched ? "playing" : "preview");
  });
  video.addEventListener("playing", () => {
    root.removeAttribute("data-wait");
    root.setAttribute("data-shown", "");
    count("video_play");
  });
  video.addEventListener("waiting", () => root.setAttribute("data-wait", ""));
  video.addEventListener("pause", () => {
    root.removeAttribute("data-wait");
    if (!video.ended && state !== "failed") set("paused");
    draw();
  });
  video.addEventListener("seeked", () => draw());
  video.addEventListener("volumechange", sound);
  video.addEventListener("ended", () => {
    count("video_end");
    set("ended");
    root.removeAttribute("data-shown");
    draw(duration);
    if (document.fullscreenElement === plate) void document.exitFullscreen();
  });
  // Neither file could be played: the last <source> says so. A film that breaks off later reports on the video itself.
  const failed = () => {
    set("failed");
    root.removeAttribute("data-shown");
    const box = $("[data-film-failed]");
    box.textContent = box.dataset.text!;
  };
  video.querySelector("source:last-of-type")!.addEventListener("error", failed);
  video.addEventListener("error", failed);

  /* ---------- what the visitor presses ---------- */
  for (const b of root.querySelectorAll("[data-film-start]"))
    b.addEventListener("click", () => {
      const again = state === "ended";
      play(again ? 0 : from);
      // The pressed button goes away: the keyboard stays in the player.
      playBtn.focus({ preventScroll: true });
    });
  const toggle = () => {
    if (state === "preview" || state === "playing") pause();
    else if (state === "ended") play(0, !video.muted);
    else play(state === "idle" ? from : undefined, state === "idle" || !video.muted);
  };
  playBtn.addEventListener("click", toggle);
  // On the picture itself: the silent preview gets its sound, a running film stops, a stopped one goes on.
  video.addEventListener("click", () => (state === "preview" ? play(from) : toggle()));
  muteBtn.addEventListener("click", () => {
    if (state === "idle" || state === "ended") return play(state === "ended" ? 0 : from);
    touched = true;
    video.muted = !video.muted;
    if (!video.muted) count("video_sound");
    if (state === "preview") set("playing");
  });
  seek.addEventListener("input", () => {
    touched = true;
    goTo(Number(seek.value));
    root.style.setProperty("--film-at", `${(Number(seek.value) / duration) * 100}%`);
  });
  seek.addEventListener("change", () => {
    if (state === "idle" || state === "ended") play(Number(seek.value));
    else if (state === "preview") set("playing");
  });
  // The slider's own steps are 0.1 s, for a smooth drag; with the keyboard, 5 s a press.
  seek.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5, PageUp: 10, PageDown: -10 }[e.key];
    if (!step) return;
    e.preventDefault();
    touched = true;
    goTo(Math.min(duration - 0.5, Math.max(0, video.currentTime + step)));
    seek.value = String(video.currentTime);
    if (state === "preview") set("playing");
  });
  for (const a of parts)
    a.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      play(Number(a.dataset.filmPart));
      // From the text under the film: back up to the picture.
      if (!root.contains(a) || stage.getBoundingClientRect().top < 0) {
        stage.scrollIntoView({ block: "center", behavior: saysNo("(prefers-reduced-motion: reduce)") ? "auto" : "smooth" });
        if (!root.contains(a)) playBtn.focus({ preventScroll: true });
      }
    });

  /* ---------- full screen ---------- */
  const full = () => document.fullscreenElement === plate;
  if (plate.requestFullscreen && document.fullscreenEnabled) {
    fullBtn.addEventListener("click", () => void (full() ? document.exitFullscreen() : plate.requestFullscreen()).catch(() => {}));
    document.addEventListener("fullscreenchange", () => fullBtn.setAttribute("aria-label", (full() ? fullBtn.dataset.exit : fullBtn.dataset.enter)!));
  } else if (video.webkitEnterFullscreen) {
    fullBtn.addEventListener("click", () => {
      if (state === "idle" || state === "ended") play(state === "ended" ? 0 : from);
      if (video.readyState > 0) video.webkitEnterFullscreen!();
      else video.addEventListener("loadedmetadata", () => video.webkitEnterFullscreen!(), { once: true });
    });
  } else fullBtn.hidden = true;

  /* ---------- on screen or not ---------- */
  const settle = () => {
    const running = root.hasAttribute("data-running");
    if (inView && !document.hidden) {
      if (resume) {
        resume = false;
        void video.play().catch(() => {});
      } else if (state === "idle" && !touched && mayStartItself()) preview();
    } else if (running && !full() && document.pictureInPictureElement !== video) {
      resume = true;
      video.pause();
    }
  };
  new IntersectionObserver(
    ([e]) => {
      const { intersectionRatio, intersectionRect, rootBounds } = e!;
      // Most of the picture, or most of a screen lower than the picture. It stops only when little of it is left.
      const most = intersectionRatio >= 0.6 || (!!rootBounds && intersectionRect.height >= rootBounds.height * 0.6);
      const next = most || (inView && intersectionRatio >= 0.25);
      if (next === inView) return;
      inView = next;
      settle();
    },
    { threshold: [0, 0.1, 0.25, 0.4, 0.6, 0.8, 1] },
  ).observe(stage);
  document.addEventListener("visibilitychange", settle);

  /* ---------- turned phones ---------- */
  // The two shapes are two files; the browser chooses once. Another shape is loaded at the same second, but never in
  // full screen, where turning the phone is how people make the film larger.
  const phone = matchMedia("(max-width: 39.99rem)");
  phone.addEventListener("change", () => {
    if (state === "idle" || state === "failed" || full()) return;
    const at = video.currentTime;
    const running = root.hasAttribute("data-running");
    video.load();
    if (state !== "ended") goTo(at);
    if (running) void video.play().catch(() => {});
  });

  /* ---------- ready ---------- */
  for (const node of nodes) node.style.left = `${(Number(node.dataset.start) / duration) * 100}%`;
  video.controls = false;
  video.muted = true;
  sound();
  draw(from);
  root.setAttribute("data-ready", "");
}
