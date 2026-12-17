import { Intro, Site } from "@/components/Site";
import { pages } from "@/content/site";
import { pageMeta } from "./metadata";
export const metadata = pageMeta("/404");
export default function NotFound() {
  return (
    <Site path="/404">
      <Intro {...pages["/404"]} />
      <a href="/">Back to iamduke.xyz</a>
    </Site>
  );
}
