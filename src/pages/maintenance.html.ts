import page from "../../maintenance.html?raw";

// Preview the standalone page without switching the portfolio into maintenance mode.
export function GET() {
  return new Response(page.replace("()=>location.reload()", "()=>location.assign('./')"), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
