import { Site, Intro, SectionLabel } from "@/components/Site";
import { WritingRow } from "@/components/Rows";
import { pages, published, byYear, writing, talks } from "@/content/site";
import { pageMeta } from "../metadata";
export const metadata = pageMeta("/writing");
export default function Writing() {
  return (
    <Site path="/writing">
      <Intro {...pages["/writing"]} />
      {byYear(published(writing), (item) => Number(item.date.slice(0, 4))).map(
        (group) => (
          <section key={group.year}>
            <SectionLabel>{group.year}</SectionLabel>
            {group.items.map((item) => (
              <WritingRow item={item} key={item.title} />
            ))}
          </section>
        ),
      )}
      <section>
        <SectionLabel>Talks and interviews</SectionLabel>
        {published(talks).map((item) => (
          <WritingRow item={item} key={item.title} />
        ))}
      </section>
    </Site>
  );
}
