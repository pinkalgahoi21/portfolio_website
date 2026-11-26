import { siteUrl } from "../data/portfolio";
export const dynamic = "force-static";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: siteUrl + "/sitemap.xml",
  };
}
