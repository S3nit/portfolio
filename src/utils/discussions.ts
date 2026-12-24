import { giscus } from "../data/profile";

export const topics = [
  { key: "general", label: "General", hint: "Ask a question or share feedback.", draft: "My question or feedback", light: ["#214ca6","#e5eeff"], dark: ["#bdd2ff","#1b335f"] },
  { key: "ideas", label: "Ideas", hint: "Suggest a change and explain who it would help.", draft: "My suggestion\n\nWho it helps\n\nHow it could work", light: ["#12614d","#daf6eb"], dark: ["#99e8c8","#123e35"] },
  { key: "bugs", label: "Bugs", hint: "Share steps to reproduce the problem. Leave out private details.", draft: "Steps to reproduce\n\nExpected result\n\nActual result\n\nBrowser or device", light: ["#a73538","#ffe6e5"], dark: ["#ffbfb9","#56292f"] },
] as const;

type Categories = { repositoryId: string; categories: { id: string; name: string }[] };
let lookup: Promise<Categories | null> | undefined;

// Resolve public IDs once per build. No access token is sent to the browser.
export function getCategories() {
  return lookup ??= (async () => {
    try {
      const url = new URL("https://giscus.app/api/discussions/categories");
      url.searchParams.set("repo", giscus.repo);
      const response = await fetch(url, { signal: AbortSignal.timeout(9000) });
      if (!response.ok) throw new Error("Giscus returned HTTP " + response.status);
      const result = await response.json() as Categories;
      if (!result.repositoryId || !Array.isArray(result.categories)) throw new Error("Missing repository data");
      return result;
    } catch (error) {
      console.warn("Discussion setup unavailable. Check Giscus installation and rebuild.", error);
      return null;
    }
  })();
}
