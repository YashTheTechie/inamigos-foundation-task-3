import { PROJECTS } from "../Data/portfolioData";
import Section from "./Section";
import Icon from "./Icon";

export default function Projects() {
  return (
    <Section id="projects" title="Projects" lead="Full-stack apps I designed, built and shipped.">
      <div className="grid2">
        {PROJECTS.map((p) => (
          <article className="card proj" key={p.t}>
            <div>
              <h3>{p.t}</h3>
              <div className="k">{p.k}</div>
            </div>
            <p>{p.d}</p>
            <ul className="chips">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="links">
              <a href={p.code} target="_blank" rel="noreferrer">
                <Icon n="github" s={18} /> Code
              </a>
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer">
                  <Icon n="out" s={18} /> Live demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}