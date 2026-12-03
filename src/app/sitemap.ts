import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { TECHNICIANS } from "@/data/technicians";
import { JOURNAL_ARTICLES } from "@/data/journal";

export const dynamic = "force-static";

const BASE_URL = "https://flowridge.fortpixel.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/residential",
    "/commercial",
    "/maintenance",
    "/urgent-repairs",
    "/our-team",
    "/cost-estimator",
    "/request-service",
    "/request-summary",
    "/service-areas",
    "/journal",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-01"),
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${BASE_URL}/services/${s.slug}`,
    lastModified: new Date("2026-12-01"),
  }));

  const techRoutes = TECHNICIANS.map((t) => ({
    url: `${BASE_URL}/our-team/${t.slug}`,
    lastModified: new Date("2026-12-01"),
  }));

  const journalRoutes = JOURNAL_ARTICLES.map((a) => ({
    url: `${BASE_URL}/journal/${a.slug}`,
    lastModified: new Date("2026-12-01"),
  }));

  return [...staticRoutes, ...serviceRoutes, ...techRoutes, ...journalRoutes];
}
