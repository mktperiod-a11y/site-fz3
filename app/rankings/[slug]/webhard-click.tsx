"use client";

import { useEffect } from "react";

type Layer = { dataLayer?: Record<string, unknown>[] };

export function WebhardClick() {
  useEffect(() => {
    const send = (e: MouseEvent) => {
      if (e.type === "auxclick" && e.button !== 1) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[data-webhard]");
      if (!link) return;
      const w = window as unknown as Layer;
      (w.dataLayer ??= []).push({
        event: "webhard_click",
        webhard_name: link.dataset.webhard,
        webhard_rank: Number(link.dataset.rank) || undefined,
      });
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
