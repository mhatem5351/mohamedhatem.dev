/**
 * Panel styles (shadow DOM). Colours, fonts, radii and motion come from the site's design tokens through the
 * short aliases the loader defines on :host (see index.ts); every alias has the brand fallback, so the widget
 * also looks right on a page without design/tokens.css. Kept compact by hand: this string ships as-is. Every line ends
 * in a backslash (a template-literal line continuation): one rule per line here, no newlines in the shipped string.
 * Forced colors (Windows High Contrast): controls and boxes without a visible border carry a transparent one, which
 * the system paints, so they keep an edge there and look unchanged otherwise; focus rings use Highlight.
 * Touch: hover styles only where hovering exists (no state sticks after a tap), :active pressed states everywhere,
 * 44 px targets in the phone sheet and on touch screens. The sheet (phones, short landscape) fits the visual
 * viewport (--vvh / --vvt, set while open by panel.ts; data-kb while the keyboard is up), slides up from the bottom
 * edge at full opacity and has a grab bar; below 375 px its header keeps to one line (no subtitle: it still describes
 * the dialog). Arabic (:host([dir=rtl])): DESIGN 4.3's scale (body 1rem/1.8, small text 13 px/1.7, headings 700
 * without tracking, labels 600: Plex Arabic ships 400/600/700), and an empty composer shows its placeholder from the
 * right (dir=auto resolves an empty field to ltr). Colour and the tap highlight are inherited from .pn: set them
 * again only on form controls, which don't inherit them.
 */
export const PANEL_CSS = `\
[hidden]{display:none!important}\
.pn{box-sizing:border-box;position:fixed;z-index:var(--z);inset-block-end:calc(max(1rem,env(safe-area-inset-bottom)) + 4.5rem + 100dvh - var(--vvh,100dvh) - var(--vvt,0px));inset-inline-end:max(1rem,env(safe-area-inset-right));width:min(25rem,100vw - 2rem);height:min(42.5rem,max(18rem,var(--vvh,100dvh) - var(--mh-chat-top,4.75rem) - max(1rem,env(safe-area-inset-bottom)) - 4.5rem));display:flex;flex-direction:column;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:1.5rem;box-shadow:var(--sh);overflow:hidden;font:400 .9375rem/1.55 var(--font);-webkit-tap-highlight-color:transparent;visibility:hidden;opacity:0;transform:translateY(.75rem) scale(.98);transform-origin:bottom right;pointer-events:none;transition:opacity .18s var(--ease),transform .32s var(--ease),visibility 0s linear .32s}\
:host([dir=rtl]) .pn{transform-origin:bottom left}\
.pn[data-open]{visibility:visible;opacity:1;transform:none;pointer-events:auto;transition-delay:0s}\
:host([data-modal]) .b{visibility:hidden}\
@media (max-width:639.98px),(max-height:520px){.pn{inset:var(--vvt,0px) 0 auto;width:auto;height:var(--vvh,100%);border:0;border-radius:0;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);transform:translateY(100%);opacity:1}:host([data-kb]) .pn{padding-bottom:0}.hd{position:relative;touch-action:none;-webkit-user-select:none}.hd::before{content:"";position:absolute;inset:6px 0 auto;margin:auto;width:36px;height:5px;border-radius:3px;background:var(--line2)}}\
@media (max-height:520px){.di{display:none}.hd{padding-block:.5rem}}\
:host([data-kb]) .di{display:none}\
.hd{display:flex;align-items:center;gap:.75rem;padding:.875rem .75rem;padding-inline-start:1rem;border-bottom:1px solid var(--line);background:radial-gradient(18rem 7rem at var(--gx,0) 0,var(--glow),transparent 70%),var(--bg)}\
:host([dir=rtl]) .hd{--gx:100%}\
:host([dir=rtl]) .pn{font-size:1rem;line-height:1.8}\
:host([dir=rtl]) .ti{font-weight:700;letter-spacing:0}\
:host([dir=rtl]) :is(.di,.pv){font-size:.8125rem;line-height:1.7}\
:host([dir=rtl]) .chip{font-weight:600;line-height:1.6}\
.avw{position:relative;flex:none}\
.av{display:grid;place-items:center;width:2.5rem;height:2.5rem;border-radius:50%;object-fit:cover;background:var(--inv);color:var(--oninv);font:600 .8125rem/1 var(--fontd);box-shadow:0 0 0 2px var(--bg),0 0 0 3.5px var(--tintl)}\
.avw::after{content:"";position:absolute;inset-block-end:0;inset-inline-end:0;width:.625rem;height:.625rem;border-radius:50%;background:var(--teal);box-shadow:0 0 0 2px var(--bg)}\
.hx{flex:1;min-width:0}\
.ti{margin:0;font:600 1rem/1.3 var(--fontd);letter-spacing:-.01em}\
.di{margin:.125rem 0 0;font-size:.75rem;line-height:1.4;color:var(--mut)}\
.pv{margin:.5rem 0 0;font-size:.75rem;line-height:1.45;color:var(--mut)}\
@media (max-width:374.98px){.di{display:none}.ti{font-size:.875rem}}\
.ib,.go{flex:none;display:inline-grid;place-items:center;width:2.5rem;height:2.5rem;padding:0;border:1px solid transparent;border-radius:.75rem;background:none;color:var(--ink2);cursor:pointer;transition:.15s}\
:focus-visible{outline:2px solid var(--focus);outline-offset:2px}\
.off{margin:0;padding:.5rem 1rem;background:var(--warnt);font-size:.8125rem;border-bottom:1px solid var(--line)}\
.log{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:1.125rem 1rem;display:flex;flex-direction:column;gap:1rem;scrollbar-width:thin;scrollbar-color:var(--line2) transparent}\
.log:focus-visible{outline-offset:-3px;border-radius:.5rem}\
.msg{min-width:0}\
.u{align-self:flex-end;max-width:85%}\
.ub{margin:0;padding:.625rem .875rem;border:1px solid transparent;border-radius:1.125rem;border-end-end-radius:.375rem;background:var(--tint);white-space:pre-wrap;overflow-wrap:anywhere}\
.md{overflow-wrap:anywhere}\
.md p{margin:0 0 .625rem}\
.md :last-child{margin-bottom:0}\
.md ul,.md ol{margin:0 0 .625rem;padding-inline-start:1.25rem}\
.md li{margin:.25rem 0;padding-inline-start:.125rem}\
.md li::marker{color:var(--acc)}\
.md li>ul,.md li>ol{margin:.25rem 0 0}\
.md strong{font-weight:600}\
.md a{color:var(--acc);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.18em}\
.md code{font:.85em var(--mono);background:var(--bg2);padding:.1em .35em;border-radius:.375rem}\
.md pre{margin:0 0 .625rem;padding:.75rem .875rem;background:var(--bg2);border:1px solid var(--line);border-radius:.75rem;overflow-x:auto;font-size:.8125rem;line-height:1.5;text-align:left}\
.md pre code{background:none;padding:0;font-size:inherit}\
.md hr{border:0;border-top:1px solid var(--line);margin:.75rem 0}\
[lang=ar]{font-family:var(--fontar)}\
.nw{white-space:nowrap}\
.cursor{display:inline-block;width:.45em;height:1.05em;margin-inline-start:.15em;vertical-align:-.15em;border-radius:1px;background:var(--acc);animation:bl 1s steps(1) infinite}\
@keyframes bl{50%{opacity:0}}\
.th{display:flex;align-items:center;gap:.625rem;margin:0;color:var(--mut);font-size:.875rem}\
.dots{display:inline-flex;gap:.25rem}\
.dots i{width:.4375rem;height:.4375rem;border-radius:50%;background:var(--teal);animation:dt 1.2s ease-in-out infinite}\
.dots i+i{background:var(--saf);animation-delay:.15s}\
.dots i+i+i{background:var(--cor);animation-delay:.3s}\
@keyframes dt{0%,80%,100%{transform:scale(.55);opacity:.45}40%{transform:none;opacity:1}}\
.note{margin:.375rem 0 0;font-size:.75rem;color:var(--mut)}\
.u .note{text-align:end}\
.err{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem .75rem;margin-top:.5rem;padding:.625rem .75rem;border:1px solid transparent;border-radius:.875rem;background:var(--dtint);font-size:.875rem}\
.err p{margin:0;flex:1 1 12rem}\
.rt,.cb{display:inline-flex;align-items:center;gap:.375rem;min-height:2rem;padding:0 .75rem;border:1px solid var(--line2);border-radius:999px;background:var(--bg);color:var(--ink);font:500 .8125rem/1 var(--font);cursor:pointer}\
.rt:disabled{color:var(--mut);cursor:not-allowed}\
.ic{flex:none}\
.rt .ic,.cb .ic,.jump .ic{width:1rem;height:1rem}\
.tl{display:flex;flex-direction:column;align-items:flex-start;gap:.5rem;margin-top:.625rem}\
.card{align-self:stretch;padding:.875rem;border:1px solid var(--line);border-radius:1rem;background:var(--bg2)}\
.ch{margin:0 0 .625rem;font:600 .875rem/1.3 var(--fontd)}\
.acts{display:flex;flex-wrap:wrap;gap:.5rem}\
.btn{flex:1 1 0;min-width:max-content;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:.375rem;min-height:2.5rem;padding:0 .5rem;white-space:nowrap;border:1px solid var(--line2);border-radius:.75rem;background:var(--bg);color:var(--ink);font-weight:500;font-size:.875rem;text-decoration:none;transition:.15s}\
.btn.pri{background:var(--accs);border-color:var(--accs);color:var(--onacc)}\
.cr{display:flex;align-items:center;justify-content:space-between;gap:.5rem;margin-top:.625rem;padding-top:.625rem;border-top:1px solid var(--line);font-size:.8125rem}\
.cr+.cr{margin-top:.375rem;padding-top:0;border:0}\
.cr span[dir]{font-family:var(--mono);color:var(--ink2);overflow-wrap:anywhere}\
.cb{min-height:1.75rem;padding:0 .625rem;font-size:.75rem}\
.jump{display:inline-flex;align-items:center;gap:.375rem;min-height:2rem;padding:.25rem .875rem;border-radius:999px;background:var(--tint);border:1px solid var(--tintl);color:var(--acc);font-weight:500;font-size:.8125rem;text-decoration:none}\
:host([dir=rtl]) .fl{transform:scaleX(-1)}\
.chips{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.125rem}\
.chip{min-height:2.25rem;padding:.4375rem .875rem;border:1px solid var(--line2);border-radius:1.125rem;background:var(--bg);color:var(--ink2);font:500 .8125rem/1.35 var(--font);text-align:start;cursor:pointer;transition:.15s}\
.vf{margin:0;padding:.5rem 1rem 0;font-size:.8125rem;color:var(--mut);text-align:center}\
::slotted([slot=turnstile]){display:flex;justify-content:center;padding:0 .75rem}\
.cp{display:flex;flex-wrap:wrap;align-items:flex-end;gap:0 .5rem;padding:.75rem;border-top:1px solid var(--line);background:var(--bg)}\
.ln{flex:1 0 100%;margin:0;font-size:.8125rem;line-height:1.45}\
.ln:not(:empty){margin-bottom:.5rem;padding:.5rem .75rem;border:1px solid transparent;border-radius:.75rem;background:var(--warnt)}\
textarea{flex:1;min-width:0;min-height:2.75rem;max-height:9rem;margin:0;padding:.6875rem .875rem;resize:none;border:1px solid var(--lin);border-radius:.75rem;background:var(--bg);color:var(--ink);font:400 max(16px,.9375rem)/1.4 var(--font);box-sizing:border-box}\
::placeholder{color:var(--mut);opacity:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\
:placeholder-shown{direction:inherit}\
textarea:focus-visible{outline-color:transparent;border-color:var(--focus);box-shadow:0 0 0 3px var(--color-focus-halo)}\
.br{display:block;width:100%;min-height:8.5rem;max-height:12rem;resize:vertical;field-sizing:content}\
.br+.note{margin:.5rem 0 .75rem;font-size:.8125rem}\
.ct{align-self:center;padding:.125rem .375rem;border-radius:.375rem;color:var(--mut);font-size:.75rem}\
.ct.over{background:var(--dtint);color:var(--ink);font-weight:600}\
.go{width:2.75rem;height:2.75rem;background:var(--accs);color:var(--onacc)}\
.go:disabled{background:var(--bg2);color:var(--mut);cursor:not-allowed}\
.go.stop{background:var(--ink);color:var(--bg)}\
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\
.ud{display:flex;align-items:center;justify-content:space-between;gap:.5rem;margin:0;padding-block:.375rem}\
@media (hover:hover){.ib:hover{background:var(--bg2);color:var(--ink)}.md a:hover{text-decoration-thickness:2px}.rt:hover,.cb:hover,.btn:hover{border-color:var(--lin)}.btn.pri:hover,.go:enabled:hover{background:var(--acch);border-color:var(--acch)}.jump:hover{border-color:var(--acc)}.chip:hover{border-color:var(--tintl);background:var(--tint);color:var(--acc)}}\
.ib:active,.rt:active,.cb:active,.btn:active,.chip:active,.jump:active{background:var(--bg2)}.btn.pri:active,.go:active{background:var(--acch)}\
@media (max-width:639.98px),(max-height:520px),(pointer:coarse){.chip,.btn,.rt,.cb,.jump{min-height:2.75rem}.ib{width:2.75rem;height:2.75rem}.hd{gap:.5rem}}\
@media (forced-colors:active){:focus-visible{outline-color:Highlight}.cursor,.dots i{forced-color-adjust:none}}\
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}.pn{transform:none!important}}\
`;
