/**
 * The project summary: when a visitor describes something they want built, the assistant's answer ends with a short
 * message about it that they can edit and send themselves, on WhatsApp or through the contact form. Loaded on demand
 * (panel.ts), only for an answer that has one (`show_contact_card` with `brief`; worker/src/chat/protocol.ts).
 * Nothing is sent or stored by the Worker: the text stays in this tab until the visitor presses send.
 * No run-time imports: the panel passes its DOM helpers in, so the two files share no third one (which everyone who opens
 * the chat would have to fetch).
 */
import type { ChatBrief, Lang } from "../../worker/src/chat/protocol";
import type * as Dom from "./dom";

const UI = {
  en: {
    title: "Your project, ready to send",
    note: "Edit it as you like. Nothing is sent until you press send.",
    whatsapp: "Send on WhatsApp",
    form: "Use in the contact form",
  },
  ar: {
    title: "ملخص مشروعك، جاهز للإرسال",
    note: "عدّله كما تشاء. لا يُرسل شيء قبل أن تضغط زر الإرسال.",
    whatsapp: "أرسله عبر واتساب",
    form: "انقله إلى نموذج التواصل",
  },
} as const;

/** The message's own words. */
const MESSAGE = {
  en: {
    hello: "Hi Hatem, I'd like to talk about a project. (from mohamedhatem.dev)",
    need: "What I need",
    users: "Who will use it",
    languages: "Languages",
    data: "Where the answers come from",
    timing: "Timing",
  },
  ar: {
    hello: "مرحبًا حاتم، أودّ الحديث معك عن مشروع. (من mohamedhatem.dev)",
    need: "ما أحتاجه",
    users: "من سيستخدمه",
    languages: "اللغات",
    data: "مصدر الإجابات",
    timing: "الموعد",
  },
} as const;
const FIELDS = ["need", "users", "languages", "data", "timing"] as const;

/** The summary as a message: a greeting, then one line per thing the visitor has said. */
export function briefMessage(brief: ChatBrief, lang: Lang): string {
  const m = MESSAGE[lang];
  return [m.hello, "", ...FIELDS.filter((f) => brief[f]).map((f) => `${m[f]}: ${brief[f]}`)].join("\n");
}

/**
 * The card, in the page's language (`lang`), around a message in the visitor's (`said`). `draft`: what the visitor had already changed (the card is drawn again when the conversation moves on),
 * kept through `onEdit`. `onForm`: "Use in the contact form" was pressed; `home`: the form is on this very page.
 */
export function briefCard(
  { h, icon }: Pick<typeof Dom, "h" | "icon">,
  brief: ChatBrief,
  lang: Lang,
  said: Lang,
  whatsapp: string,
  draft: string | undefined,
  onEdit: (text: string) => void,
  onForm: (text: string, home: boolean) => void,
): HTMLElement {
  const t = UI[lang];
  const text = h("textarea", { class: "br", maxlength: "1500", dir: "auto", "aria-label": t.title }, draft ?? briefMessage(brief, said));
  const wa = h("a", { class: "btn pri", target: "_blank", rel: "noopener noreferrer", "data-track": "brief_send", "data-at": "chat" }, icon("chat"), t.whatsapp);
  // A plain link to the form's section: the panel closes and scrolls there, or goes to the home page (panel.ts).
  const form = h("a", { class: "btn", href: `${lang === "ar" ? "/ar/" : "/"}#contact` }, icon("arrow", "fl"), t.form);
  const link = () => (wa.href = `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text.value.trim())}`);
  link();
  text.oninput = () => {
    link();
    onEdit(text.value);
  };
  form.onclick = () => onForm(text.value.trim(), form.pathname === location.pathname);
  return h("div", { class: "card" }, h("p", { class: "ch" }, t.title), text, h("p", { class: "note" }, t.note), h("div", { class: "acts" }, wa, form));
}
