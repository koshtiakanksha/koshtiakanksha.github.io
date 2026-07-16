import { useEffect, useState } from "react";
import { mediumArticles } from "../content/writing";
import type { WritingItem } from "../content/types";

interface FeedState {
  items: WritingItem[];
  live: boolean;
}

// Attempts to fetch the live Medium feed via a public RSS->JSON proxy, then
// de-duplicates the many re-published versions of the same story. Falls back to
// the curated list on any failure so the section always renders.
export function useMediumFeed(): FeedState {
  const [state, setState] = useState<FeedState>({
    items: mediumArticles,
    live: false,
  });

  useEffect(() => {
    const controller = new AbortController();
    const url =
      "https://api.rss2json.com/v1/api.json?rss_url=" +
      encodeURIComponent("https://medium.com/feed/@koshtiakanksha12");

    fetch(url, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("bad status"))))
      .then((data: { items?: Array<{ title: string; link: string; pubDate: string; description?: string }> }) => {
        if (!data?.items?.length) return;
        const seen = new Set<string>();
        const items: WritingItem[] = [];
        for (const it of data.items) {
          const key = it.title.trim().toLowerCase();
          if (seen.has(key)) continue;
          seen.add(key);
          const curated = mediumArticles.find(
            (m) => m.title.trim().toLowerCase() === key,
          );
          items.push({
            title: it.title,
            outlet: "Medium",
            date: curated?.date ?? formatDate(it.pubDate),
            url: it.link.split("?")[0],
            blurb: curated?.blurb ?? stripHtml(it.description ?? "").slice(0, 160) + "…",
          });
        }
        if (items.length) setState({ items: items.slice(0, 6), live: true });
      })
      .catch(() => {
        /* keep curated fallback */
      });

    return () => controller.abort();
  }, []);

  return state;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function formatDate(input: string): string {
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
