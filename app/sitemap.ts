import type { MetadataRoute } from "next";
import { readdirSync, existsSync } from "node:fs";
import path from "node:path";

const BASE_URL = process.env.APP_URL || process.env.NEXT_PUBLIC_SITE_URL;

const APP_DIR = existsSync(path.join(process.cwd(), "app"))
  ? path.join(process.cwd(), "app")
  : path.join(process.cwd(), "app");

function getRoutes(dir: string, routes: string[] = []): string[] {
  const entries = readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      // Ignore private folders and parallel routes
      if (entry.name.startsWith("_") || entry.name.startsWith("@")) {
        continue;
      }

      getRoutes(fullPath, routes);
    }

    // Discover all page files
    if (/^page\.(tsx|ts|jsx|js)$/.test(entry.name)) {
      const relativePath = path.relative(APP_DIR, dir);

      const route = relativePath
        .split(path.sep)
        .filter(Boolean)
        // Ignore route groups
        .filter((segment) => !/^\(.*\)$/.test(segment))
        .join("/");

      // Dynamic routes need actual slugs, not [slug] templates
      if (route && route.includes("[")) continue;

      routes.push(route ? `/${route}` : "");
    }
  }

  return routes;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = getRoutes(APP_DIR);

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
