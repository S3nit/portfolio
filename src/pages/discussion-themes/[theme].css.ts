import { topics } from "../../utils/discussions";

export function getStaticPaths() {
  return topics.flatMap(topic => (["light", "dark"] as const).map(mode => ({
    params: { theme: topic.key + "-" + mode },
    props: { label: topic.label, mode, colors: topic[mode] }
  })));
}

export function GET({ props }: { props: { label: string; mode: string; colors: readonly string[] } }) {
  const {label, mode, colors} = props;
  return new Response(`
@import url("https://giscus.app/themes/${mode}.css");
main {
  --paper: ${mode === "dark" ? "#18181b" : "#fff"};
  --ink: ${mode === "dark" ? "#f0f0f0" : "#191919"};
  --muted: ${mode === "dark" ? "#a1a1aa" : "#686868"};
  --line: ${mode === "dark" ? "#323236" : "#e5e5e2"};
  --color-canvas-default: transparent;
  --color-canvas-subtle: var(--paper);
  --color-fg-default: var(--ink);
  --color-fg-muted: var(--muted);
  --color-border-default: var(--line);
  --color-border-muted: var(--line);
}
main .gsc-main {
  display:flex; flex-flow:row wrap; align-items:center; justify-content:space-between;
  gap:10px 16px; font: 400 14px/1.55 system-ui,sans-serif; letter-spacing:-.015em;
}
main .gsc-comments {display:contents}
main .gsc-comments > :not(.gsc-header) {flex:1 0 100%;min-width:0;margin-top:0}
main .gsc-header, main .gsc-reactions {
  display:flex; flex-flow:row wrap; align-items:center; gap:8px; margin:0; padding:0; width:auto;
}
main .gsc-header {order:-1;flex-wrap:wrap}
main .gsc-reactions {flex:0 1 auto;margin-inline-start:auto;justify-content:flex-end}
#__next .gsc-reactions > div {flex-direction:row-reverse}
#__next .gsc-reactions .gsc-reactions-popover {
  inset:calc(100% + 8px) 0 auto auto;inset-inline-start:auto;inset-inline-end:0;transform-origin:top right;
  border-radius:14px;background:var(--paper);box-shadow:0 4px 16px #0001;
}
#__next .gsc-reactions .gsc-reactions-popover::before,
#__next .gsc-reactions .gsc-reactions-popover::after {display:none}
/* The picker is absolutely positioned inside an auto-sized iframe. */
main .gsc-main:has(.gsc-reactions details[open]) {row-gap:164px}
main .gsc-left-header {white-space:normal}
main .gsc-left-header > em:has(a[href="https://giscus.app"]) {display:none}
main .gsc-right-header .btn {font-size:12px;border-radius:99px;padding:5px 10px}
/* Override the widget's ID-scoped spacing so the icon shares the count's center. */
#__next .gsc-reactions > div {margin:0;flex:0 1 auto;flex-wrap:wrap;justify-content:flex-end}
#__next .gsc-reactions-button {display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0}
#__next .gsc-reactions-button svg {display:block;margin:0}
#__next .gsc-reactions-menu {display:flex;align-items:center}
#__next .gsc-comment .gsc-reactions-popover.right {inset-inline-start:auto;inset-inline-end:0}
#__next .gsc-comment-box-buttons a.btn-primary {gap:8px;margin:0;line-height:20px;border-radius:99px;min-height:40px}
#__next .gsc-comment-box-buttons a.btn-primary svg {display:block;width:16px;height:16px;margin:0;flex:none}
#__next .gsc-comment-box {border-radius:16px}
@media(pointer:coarse) {
  #__next .gsc-reactions-button {width:40px;height:40px}
  #__next .gsc-comment-box-buttons a.btn-primary {min-height:44px}
}
main .gsc-main h4,main .gsc-main h4 a {font-size:13px;font-weight:500;color:var(--muted);text-decoration:none}
main .gsc-comment-box {
  border:1px solid var(--line); border-radius:18px; background:var(--paper);
  box-shadow:0 2px 5px #00000004; padding:6px;
}
main .gsc-comment-box-tabs, main .gsc-comment-box-bottom, main .gsc-comment-box-textarea,
main .gsc-comment-box-textarea-extras,main .gsc-comment-box-preview {
  background:transparent; border:0; box-shadow:none;
}
main .gsc-comment-box:focus-within {border-color:${colors[0]}}
main .gsc-comment-box-tabs button {border-radius:12px;border-color:transparent;font-size:13px}
main .gsc-comment-box-bottom {padding:8px;align-items:center;margin:0}
main .gsc-comment-box-buttons .btn-primary {
  display:inline-flex; align-items:center; justify-content:center; min-height:38px;
  background:var(--ink);color:var(--paper);border:0;border-radius:99px;
  padding:8px 16px;font-size:13px;font-weight:550;margin:0;box-shadow:none;
}
main .gsc-comment-box-buttons .btn-primary:hover {opacity:.84}
main .gsc-comment-box-buttons .btn-primary:disabled {opacity:.45}
/* Keep the real OAuth link and remove the inactive editing tools for guests. */
main .gsc-comment-box:has(.gsc-comment-box-buttons a.btn-primary) > :is(.gsc-comment-box-tabs,.gsc-comment-box-main) {display:none}
main .gsc-comment-box-bottom:has(a.btn-primary) {display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px}
main .gsc-comment-box-bottom:has(a.btn-primary)::before {
  content:"Join the conversation";font-weight:500;padding-inline-start:6px;color:var(--ink);
}
@media(max-width:410px){
  main .gsc-comment-box-bottom:has(a.btn-primary) {justify-content:center}
  main .gsc-comment-box-bottom:has(a.btn-primary)::before {display:none}
  main .gsc-comment-box-buttons:has(a.btn-primary),main a.btn-primary {width:100%}
}
main .gsc-comment {background:transparent;border:0;border-top:1px solid var(--line);border-radius:0;padding-block:18px}
main .gsc-comment-header, main .gsc-reply-header {background:transparent;border:0}
main .gsc-reply-box {background:transparent}
main .gsc-reply-box button {border-radius:14px;padding:10px 14px;background:var(--paper)}
main .gsc-comment-content,main .gsc-reply-content {font-size:15px;line-height:1.65}
.gsc-comment-header, .gsc-comment-author { flex-wrap: wrap; row-gap: 6px; }
.gsc-comment-author::after {
  content: "${label}"; display: inline-block; margin-left: 6px; padding: 2px 9px;
  border-radius: 999px; background: ${colors[1]}; color: ${colors[0]};
  font: 600 12px/1.5 system-ui,sans-serif;
}
.gsc-replies { margin-inline-start: clamp(8px, 3vw, 28px); border-inline-start: 2px solid ${colors[1]}; }
.gsc-reply { position: relative; }
.gsc-reply + .gsc-reply { border-top: 1px solid var(--color-border-muted); }
`, { headers: { "Content-Type": "text/css; charset=utf-8", "Access-Control-Allow-Origin": "*" } });
}
