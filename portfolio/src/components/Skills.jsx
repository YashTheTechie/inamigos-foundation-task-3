import { SKILLS } from "../Data/portfolioData";
import Section from "./Section";
import Icon from "./Icon";

export default function Skills() {
  return (
    <Section id="skills" title="Skills" lead="The tools I use most, grouped by what they do.">
      <div className="grid3">
        {SKILLS.map((g) => (
          <div className="card" key={g.t}>
            <h3>
              <Icon n={g.icon} /> {g.t}
            </h3>
            <ul className="chips">
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}