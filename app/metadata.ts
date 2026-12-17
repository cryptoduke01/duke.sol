import type { Metadata } from "next";
import { pages, profile, socialRoles } from "@/content/site";
export function pageMeta(path: keyof typeof pages): Metadata {
  const page = pages[path];
  const image = {
    url: path === "/cv" ? "/cv-og.png?v=4" : "/og.png?v=4",
    width: 1200,
    height: 630,
    alt: `${profile.name} · ${socialRoles}${path === "/cv" ? " · CV" : ""}`,
  };
  const title = page.title;
  const description = "description" in page ? page.description : undefined;
  const preview = {
    title: path === "/" ? profile.name : title,
    description: path === "/" ? socialRoles : description,
    images: [image],
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...preview, url: path },
    twitter: {
      ...preview,
      card: "summary_large_image",
      creator:
        "@" +
        new URL(profile.links.find((x) => x.label === "X")!.url).pathname.slice(
          1,
        ),
    },
  };
}
