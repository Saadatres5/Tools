import type { MetadataRoute } from "next";
import { freeTools } from "@/data/free-tools";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) {
    return [];
  }

  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/contact` },
    { url: `${siteUrl}/privacy` },
    ...freeTools
      .filter((tool) => tool.status === "beta")
      .map((tool) => ({ url: `${siteUrl}/tools/${tool.slug}` })),
  ];
}
