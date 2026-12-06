import { EXPERIENCE } from "../Data/portfolioData";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience" lead="Most recent first.">
      <ul className="tl">
        {EXPERIENCE.map((x) => (
          <li key={x.org}>
            <h3>{x.role}</h3>
            <div className="org">{x.org}</div>
            <div className="dt">{x.date}</div>
            <ul>
              {x.pts.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}