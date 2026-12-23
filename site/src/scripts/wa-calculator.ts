/** The WhatsApp cost calculator in the guide (components/demo/WhatsAppCalculator.astro). The sums: lib/whatsapp-cost.ts. */
import { formatDollars, monthlyCost, parseReplies } from "~/lib/whatsapp-cost";
import { track } from "./track";

const form = document.querySelector<HTMLFormElement>("[data-wa-calc]");
if (form) {
  const country = form.querySelector<HTMLSelectElement>("[data-country]")!;
  const replies = form.querySelector<HTMLInputElement>("[data-replies]")!;
  const total = form.querySelector<HTMLElement>("[data-total]")!;
  const working = form.querySelector<HTMLElement>("[data-working]")!;
  let last = parseReplies(replies.value) ?? 0;
  const show = () => {
    last = parseReplies(replies.value || "0") ?? last;
    const perReply = Number(country.value);
    const cost = monthlyCost(perReply, last);
    total.textContent = formatDollars(cost.total);
    working.textContent = form.dataset.sum!.replace("{charged}", cost.charged.toLocaleString("en-US")).replace("{rate}", `$${(perReply / 10_000).toFixed(4)}`);
  };
  form.addEventListener("input", show);
  form.addEventListener("input", () => track("demo_use", "guide"), { once: true });
  // The field shows the number that was used: thousands separated, letters gone, the limit applied.
  replies.addEventListener("blur", () => (replies.value = last.toLocaleString("en-US")));
  form.addEventListener("submit", (e) => e.preventDefault());
  show();
}
