import { PROFILE, EDUCATION } from "../Data/portfolioData";
import Section from "./Section";
import Icon from "./Icon";

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="about">
        <div>
          <p>{PROFILE.summary}</p>
          <p>
            I'm based in {PROFILE.location} and currently pursuing an MCA while working on real client projects. I enjoy taking a rough idea, shipping a first version fast and improving it from feedback.
          </p>
        </div>
        <div className="edu">
          {EDUCATION.map((e) => (
            <div key={e.t}>
              <span className="ic">
                <Icon n="cap" />
              </span>
              <span>
                <b>{e.t}</b>
                <small>{e.s}</small>
                <small>{e.d}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}