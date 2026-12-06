import { PROFILE, STATS, EXPERIENCE } from "../Data/portfolioData";
import Icon from "./Icon";

export default function Hero({ onNavigate }) {
  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="status">
              <span className="dot" /> Open to internships and full-time roles
            </div>
            <h1>
              Hi, I'm Yash. <span>I build web apps.</span>
            </h1>
            <p className="t">{PROFILE.tagline}</p>
            <div className="btns">
              <a className="btn pri" href="#projects" onClick={onNavigate("projects")}>
                View projects <Icon n="out" s={18} />
              </a>
              <a className="btn" href={PROFILE.resume} download="Yash_Kamble_Developer_Resume.pdf">
                <Icon n="down" s={18} /> Download resume
              </a>
              <a className="btn" href="#contact" onClick={onNavigate("contact")}>
                Contact me
              </a>
            </div>
            <div className="stats">
              {STATS.map((s) => (
                <div key={s.l}>
                  <b>{s.v}</b>
                  <small>{s.l}</small>
                </div>
              ))}
            </div>
          </div>

          <aside className="now" aria-label="Career timeline">
            <h3>Where I've worked</h3>
            <ol>
              {EXPERIENCE.map((x) => (
                <li key={x.org}>
                  <b>{x.role}</b>
                  <small>
                    {x.org} · {x.date.split(" · ")[0]}
                  </small>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}