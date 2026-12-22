import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
 return [{ url: "https://github.com/caesarsydney7-crypto/caesar-mwebembezi-portfolio", lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
