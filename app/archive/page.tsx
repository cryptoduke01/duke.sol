import { Site, Intro, SectionLabel } from "@/components/Site";
import { ProjectRow } from "@/components/Rows";
import { pages, byYear, projects } from "@/content/site";
import { pageMeta } from "../metadata";
export const metadata = pageMeta("/archive");
export default function Archive() {
  return (
    <Site path="/archive">
      <Intro {...pages["/archive"]} />
      {byYear(
        projects.filter((item) => !item.selected),
        (item) => item.year,
      ).map((group) => (
        <section key={group.year}>
          <SectionLabel>{group.year}</SectionLabel>
          {group.items.map((item) => (
            <ProjectRow item={item} key={item.slug} />
          ))}
        </section>
      ))}
    </Site>
  );
}
