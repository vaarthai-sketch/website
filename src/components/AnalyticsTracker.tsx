"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackPageView } from "@/lib/analytics";

/**
 * Single client-side page_view tracker for Next.js App Router.
 * Uses requestAnimationFrame so document.title has settled after client navigation
 * and StrictMode double-mounts cancel cleanly, guaranteeing exactly one page_view
 * per genuine route load, SPA navigation, or Tamil <-> English switch.
 */
export function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    const frameId = window.requestAnimationFrame(() => {
      trackPageView(pathname);
    });
    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [pathname]);

  return null;
}
