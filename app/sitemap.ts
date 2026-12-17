import { origin, pages } from "@/content/site";
export const dynamic = "force-static";
export default function sitemap() {
  return Object.keys(pages)
    .filter((p) => p !== "/404")
    .map((path) => ({ url: origin + path }));
}
