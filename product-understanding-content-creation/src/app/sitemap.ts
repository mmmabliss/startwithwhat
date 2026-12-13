import { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { products } from "@/data/products";
import { articles } from "@/data/articles";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/products", "/resources", "/about", "/knowledge", "/contact", "/faq"];
  return [
    ...routes.map(path => ({ url: `${site.url}${path}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.7 })),
    ...products.map(p => ({ url: `${site.url}/products/${p.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...articles.map(a => ({ url: `${site.url}/knowledge/${a.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 }))
  ];
}
