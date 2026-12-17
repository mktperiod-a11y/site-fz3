"use client";

import { useEffect } from "react";

type Layer = { dataLayer?: Record<string, unknown>[] };

export function ClickTracker() {
  useEffect(() => {
    const send = (e: MouseEvent) => {
      if (e.type === "auxclick" && e.button !== 1) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.dataset.webhard) return;
      const url = new URL(link.href, location.href);
      const box = link.closest<HTMLElement>("[data-place]");
      const place = box?.dataset.place ?? "other";
      const links = box ? [...box.querySelectorAll<HTMLAnchorElement>('a[href]:not([aria-hidden="true"])')] : [];
      const position = links.indexOf(link) + 1 || undefined;
      const slug = url.origin === location.origin ? url.pathname.match(/^\/rankings\/([^/]+)\/?$/)?.[1] : undefined;
      const event = slug
        ? { event: "ranking_click", place, ranking: slug, position, tab: box?.dataset.tab }
        : url.origin !== location.origin ? { event: "outbound_click", place, link_domain: url.hostname.replace(/^www\./, "") } : null;
      if (event) ((window as unknown as Layer).dataLayer ??= []).push(event);
    };
    document.addEventListener("click", send);
    document.addEventListener("auxclick", send);
    return () => {
      document.removeEventListener("click", send);
      document.removeEventListener("auxclick", send);
    };
  }, []);
  return null;
}
