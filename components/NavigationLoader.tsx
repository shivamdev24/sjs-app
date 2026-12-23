"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import LatticeLoader from "@/components/LatticeLoader/LatticeLoader";

export default function NavigationLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams.toString()}`;

  const [loading, setLoading] = useState(false);
  const [lastRouteKey, setLastRouteKey] = useState(routeKey);

  // Hide the loader once the route has changed (adjusted during render, not in an effect)
  if (routeKey !== lastRouteKey) {
    setLastRouteKey(routeKey);
    setLoading(false);
  }

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download")) return;

      const url = new URL(link.href);
      // Same page or hash-only change: no route change will happen
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      )
        return;

      setLoading(true);
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  if (!loading) return null;

  return (
    <div className="loader">
      <LatticeLoader
        status="working"
        label="Loading"
        showTimer={false}
        elapsed={undefined}
        style={undefined}
      />
    </div>
  );
}
