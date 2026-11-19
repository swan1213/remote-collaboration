import { news } from "../data/content";
import { Arrow, Reveal, SectionHead } from "./ui";

const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" });

export default function News() {
  return (
    <section className="section news" id="news">
      <div className="container">
        <SectionHead kicker="News" title="What's new at the studio">
          <a href="#contact" className="link-arrow">Get updates <Arrow /></a>
        </SectionHead>
        <ol className="news-list">
          {news.map((item, i) => (
            <Reveal as="li" key={item.date + i} delay={i * 80}>
              <time dateTime={item.date}>{fmt.format(new Date(item.date))}</time>
              <span className={`tag${item.tone ? ` tag-${item.tone}` : ""}`}>{item.tag}</span>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
