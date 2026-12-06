import { PROFILE } from "../Data/portfolioData";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© 2026 {PROFILE.name}</span>
        <span>Built with React</span>
      </div>
    </footer>
  );
}