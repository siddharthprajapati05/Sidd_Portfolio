import { achievements } from "~/data/achievements";
import { Counter } from "~/components/universe/Counter";

export function Achievements() {
  return (
    <section id="achievements" className="universe-section milestone-section">
      <div className="universe-shell">
        <div className="section-intro">
          <p className="eyebrow">Milestones · Accomplishments · Recognition</p>
          <h2 data-entrance>Achievements<span>.</span></h2>
        </div>
        <div className="milestone-list">
          {achievements.map((entry) => {
            const count = entry.title.match(/^\d+\+/)?.[0];
            return (
              <article key={entry.id} data-entrance>
                <span className="milestone-figure" aria-hidden={!count}>{count ? <Counter value={count} /> : entry.icon}</span>
                <div>
                  <p className="eyebrow">{entry.category}</p>
                  <h3>{entry.title}</h3>
                  <p className="milestone-topic">{entry.topic}</p>
                  <p>{entry.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
