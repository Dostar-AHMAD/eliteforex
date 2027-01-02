import { useEffect } from "react";
import { SITE_URL, notFoundMeta, pageMeta } from "@/data/seo";

function setTag(selector: string, tag: string, attrs: Record<string, string>) {
  const el = document.head.querySelector(selector) ?? document.head.appendChild(document.createElement(tag));
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
}

/** Keeps the title, description and canonical link right as visitors move between pages. */
export function usePageMeta(location: string) {
  useEffect(() => {
    const path = location.replace(/\/+$/, "") || "/";
    const known = pageMeta[path];
    const { title, description } = known ?? notFoundMeta;
    document.title = title;
    setTag('meta[name="description"]', "meta", { name: "description", content: description });
    if (known) {
      setTag('link[rel="canonical"]', "link", { rel: "canonical", href: SITE_URL + path });
      document.head.querySelector('meta[name="robots"]')?.remove();
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove();
      setTag('meta[name="robots"]', "meta", { name: "robots", content: "noindex" });
    }
  }, [location]);
}
