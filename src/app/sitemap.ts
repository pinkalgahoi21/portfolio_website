import { siteUrl } from "../data/portfolio";
export const dynamic = "force-static";
export default function sitemap() {
  return [{ url: siteUrl + "/" }];
}
