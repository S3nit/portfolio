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
main { --color-canvas-default: transparent; --color-canvas-subtle: ${mode === "dark" ? "#18181b" : "#f5f5f2"}; }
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
