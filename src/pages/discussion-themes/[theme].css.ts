import { topics } from "../../utils/discussions";

export function getStaticPaths() {
  return topics.flatMap(topic => (["light", "dark"] as const).flatMap(mode => [false, true].map(compact => ({
    params: { theme: topic.key + "-" + mode + (compact ? "-compact" : "") },
    props: { label: topic.label, mode, colors: topic[mode], compact }
  }))));
}

export function GET({ props }: { props: { label: string; mode: string; colors: readonly string[]; compact: boolean } }) {
  const {label, mode, colors, compact} = props;
  return new Response(`
@import url("https://giscus.app/themes/${mode}.css");
main {
  --paper: ${mode === "dark" ? "#191d24" : "#fff"};
  --ink: ${mode === "dark" ? "#edf0f5" : "#191919"};
  --muted: ${mode === "dark" ? "#adb5c1" : "#686868"};
  --line: ${mode === "dark" ? "#303640" : "#e5e5e2"};
  --color-canvas-default: transparent;
  --color-canvas-overlay: var(--paper);
  --color-accent-fg: ${mode === "dark" ? "#99b7ff" : "#315bce"};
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

/* One clean discussion surface. The avatar visually anchors the author and body. */
main .gsc-timeline:not(.hidden) {
  position:relative; gap:20px; padding:16px; border:1px solid var(--line);
  background:var(--paper); border-radius:16px;
  --thread-avatar:36px; --thread-indent:48px; --thread-spine:17px;
}
#__next .gsc-timeline > .gsc-comment {
  position:relative; padding:0; margin:0; border:0; background:transparent; min-width:0;
}
#__next .gsc-timeline > .gsc-comment > div {
  position:relative; background:transparent; border:0; border-radius:0; min-width:0;
}
#__next .gsc-comment-header {
  margin-inline-start:var(--thread-indent); min-height:26px; padding:0;
  border:0; background:transparent; align-items:flex-start;
}
#__next .gsc-comment-author, #__next .gsc-reply-author {
  display:flex; align-items:center; flex-wrap:wrap; column-gap:8px; row-gap:3px; min-width:0;
}
#__next .gsc-comment-author-avatar img {
  position:absolute; inset-inline-start:0; top:0; width:var(--thread-avatar); height:var(--thread-avatar);
  margin:0; border-radius:50%; object-fit:cover; z-index:1;
}
#__next .gsc-comment-author-avatar, #__next .gsc-reply-author a:first-child {
  color:var(--ink); font-size:13px; font-weight:650; min-width:0;
}
#__next .gsc-comment-author time, #__next .gsc-reply-author time {font-size:11px;color:var(--muted)}
.gsc-comment-author::after {
  content: "${label}"; display:inline-block; padding:2px 8px; border-radius:999px;
  background:${colors[1]}; color:${colors[0]}; font:600 10px/1.45 system-ui,sans-serif;
}
#__next .gsc-comment-content {
  position:relative; margin-inline-start:var(--thread-indent); padding:2px 0 7px;
  font-size:14px; line-height:1.55; min-width:0; overflow-wrap:anywhere;
}
#__next .gsc-comment-content > :last-child, #__next .gsc-reply-content > :last-child {margin-bottom:0}
#__next .gsc-comment-footer {
  position:relative; margin:0 0 0 var(--thread-indent); padding:0 0 8px; gap:8px; flex-wrap:wrap;
  align-items:center; justify-content:flex-start;
}
#__next .gsc-comment-reactions, #__next .gsc-comment-replies-count {margin:0;align-items:center;gap:5px}
#__next .gsc-comment-replies-count {color:var(--muted);font-size:11px}
#__next .gsc-comment-footer button, #__next .gsc-reply-footer button {font-size:12px}
/* GitHub app-issued tokens cannot upvote discussion comments. Keep supported reactions. */
#__next .gsc-upvote-button {display:none !important}
#__next .gsc-comment > div:has(.gsc-replies) > :is(.gsc-comment-content,.gsc-comment-footer)::before {
  content:""; position:absolute; inset-inline-start:calc(var(--thread-spine) - var(--thread-indent)); top:0; bottom:0;
  border-inline-start:1.5px solid var(--line); pointer-events:none;
}
#__next .gsc-comment > div:has(.gsc-replies) > .gsc-comment-content::before {top:8px}
/* GitHub replies share one actual nesting level; each branch curves into its avatar. */
#__next .gsc-replies {
  margin:0 0 0 var(--thread-spine); padding:0; border:0; background:transparent; border-radius:0;
}
#__next .gsc-replies > :not(.gsc-reply) {border-inline-start:1.5px solid var(--line);margin-bottom:0}
#__next .gsc-reply {
  position:relative; margin:0; padding:4px 0 12px 27px; border:0; background:transparent;
}
#__next .gsc-reply .gsc-tl-line {display:none}
#__next .gsc-reply::before {
  content:""; position:absolute; inset-inline-start:0; top:0; width:27px; height:20px;
  border-inline-start:1.5px solid var(--line); border-bottom:1.5px solid var(--line);
  border-end-start-radius:12px; pointer-events:none;
}
#__next .gsc-reply:not(:last-child)::after {
  content:""; position:absolute; top:0; bottom:0; inset-inline-start:0;
  border-inline-start:1.5px solid var(--line); pointer-events:none;
}
#__next .gsc-reply:last-child {padding-bottom:0}
#__next .gsc-reply-author-avatar img {width:32px;height:32px;object-fit:cover}
#__next .gsc-reply-header {margin:0 0 3px; padding:0; border:0; min-height:20px; background:transparent}
#__next .gsc-reply-content {font-size:14px;line-height:1.55;padding-bottom:4px;overflow-wrap:anywhere}
#__next .gsc-reply-reactions {margin:0;align-items:center}
#__next .gsc-reply-box, #__next .gsc-comment-box-is-reply {
  margin-inline-start:var(--thread-indent); width:calc(100% - var(--thread-indent));
  padding:0; background:transparent; border:0;
}
#__next .gsc-reply-box button {border-radius:99px;padding:5px 9px;background:transparent;font-size:12px;color:var(--muted)}
#__next .gsc-comment-box-is-reply .gsc-comment-box-tabs {border-top:0}
@media(max-width:420px) {
  main .gsc-timeline:not(.hidden) {padding:12px;--thread-avatar:32px;--thread-indent:42px;--thread-spine:15px;gap:18px}
  #__next .gsc-reply {padding-inline-start:21px}
  #__next .gsc-reply::before {width:21px}
  #__next .gsc-reply-author-avatar img {width:28px;height:28px}
  #__next .gsc-comment-content,#__next .gsc-reply-content {font-size:13px}
}
${compact ? `
/* Limit only top-level threads, not their replies or the sign-in/composer. */
#__next .gsc-timeline > .gsc-comment ~ .gsc-comment ~ .gsc-comment,
#__next .gsc-timeline > .gsc-pagination {display:none !important}
#__next .gsc-timeline:has(> .gsc-comment ~ .gsc-comment ~ .gsc-comment),
#__next .gsc-timeline:has(> .gsc-pagination) {padding-bottom:16px}
#__next .gsc-timeline:has(> .gsc-comment ~ .gsc-comment ~ .gsc-comment)::after,
#__next .gsc-timeline:has(> .gsc-pagination)::after {
  content:""; position:absolute; inset: auto 1px 1px; height:44px; border-radius:0 0 15px 15px;
  background:linear-gradient(to bottom,transparent 0%,color-mix(in srgb,var(--paper) 55%,transparent) 70%,var(--paper) 100%); pointer-events:none;
}
` : ""}
`, { headers: { "Content-Type": "text/css; charset=utf-8", "Access-Control-Allow-Origin": "*" } });
}
