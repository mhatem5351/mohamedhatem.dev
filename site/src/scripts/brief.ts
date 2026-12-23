/**
 * The project brief (views/StartPage.astro): the answers become the message, the message goes into the links. All rules
 * are in lib/brief.ts. Nothing is stored and nothing is sent from here: WhatsApp and the mail app open with the text, and
 * the contact form takes it over (`mh:prefill`), each still waiting for the visitor to press send.
 */
import { briefMessage, messageLink, needFromUrl, type BriefAnswers } from "~/lib/brief";
import { track } from "./track";

const form = document.querySelector<HTMLElement>("[data-brief]");
if (form) {
  const locale = form.dataset.lang === "ar" ? "ar" : "en";
  const draft = form.querySelector<HTMLTextAreaElement>("[data-draft]")!;
  const again = form.querySelector<HTMLButtonElement>("[data-rewrite]")!;
  const cut = form.querySelector<HTMLElement>("[data-cut]")!;
  const copy = form.querySelector<HTMLElement>("[data-copy]")!;
  const critical = form.querySelector<HTMLInputElement>('[name="critical"]')!;
  const links = [...form.querySelectorAll<HTMLAnchorElement>("[data-send]")];
  const facts = [...form.querySelectorAll<HTMLElement>("[data-for]")];
  /** The visitor changed the text by hand: new answers no longer overwrite it, a button offers to. */
  let edited = false;
  let started = false;
  let done = false;

  const answers = (): BriefAnswers => Object.fromEntries([...form.querySelectorAll<HTMLInputElement>("input[type=radio]:checked, input[type=text]")].filter((i) => i.value).map((i) => [i.name, i.value])) as BriefAnswers;

  function setLinks(): void {
    let short = false;
    for (const a of links) {
      const l = messageLink(a.dataset.base!, draft.value.trim());
      a.href = l.href;
      short ||= l.cut;
    }
    cut.hidden = !short;
    copy.dataset.copy = draft.value.trim();
  }
  function write(): void {
    const a = answers();
    if (!edited) draft.value = briefMessage(a, locale);
    again.hidden = !edited;
    critical.closest(".bq")!.classList.toggle("is-set", !!critical.value.trim());
    for (const f of facts) f.hidden = f.dataset.for !== a.need;
    setLinks();
  }

  // The address answers the first question, unless the browser already brought the visitor's own answers back.
  const need = needFromUrl(location.href);
  if (need && !answers().need) form.querySelector<HTMLInputElement>(`[name="need"][value="${need}"]`)!.checked = true;
  write();

  form.addEventListener("input", (e) => {
    if (e.target === draft) {
      edited = draft.value.trim() !== briefMessage(answers(), locale);
      again.hidden = !edited;
      setLinks();
    } else write();
    if (!started) track("brief_start", "brief");
    started = true;
    const a = answers();
    if (!done && a.need && a.channel && a.source && a.language && a.timing) {
      done = true;
      track("brief_done", "brief");
    }
  });
  again.addEventListener("click", () => {
    edited = false;
    write();
    draft.focus();
  });
  // Return in the one-line field puts a phone's keyboard away.
  critical.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.isComposing) critical.blur();
  });
  form.querySelector("[data-to-form]")!.addEventListener("click", (e) => {
    e.preventDefault();
    track("brief_send", "brief");
    document.dispatchEvent(new CustomEvent("mh:prefill", { detail: { topic: "project", message: draft.value.trim() } }));
  });
  // Back from WhatsApp or a case study: the browser restores the answers after this script ran.
  addEventListener("pageshow", () => write());
}
