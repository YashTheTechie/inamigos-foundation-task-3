import { useState } from "react";
import { NAV } from "../Data/portfolioData";
import Icon from "./Icon";

export default function Navbar({ active, theme, toggleTheme, onNavigate }) {
  const [open, setOpen] = useState(false);

  const handleLinkClick = (id) => (e) => {
    setOpen(false);
    onNavigate(id)(e);
  };

  return (
    <header className="hd">
      <div className="wrap">
        <a href="#home" className="logo" onClick={handleLinkClick("home")}>
          Yash Kamble
        </a>
        <div className="tools">
          <nav className={"nav" + (open ? " open" : "")} aria-label="Main">
            {NAV.map((id) => (
              <a
                key={id}
                href={"#" + id}
                className={active === id ? "on" : ""}
                onClick={handleLinkClick(id)}
              >
                {id}
              </a>
            ))}
          </nav>
          <button
            className="ib"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggleTheme}
          >
            <Icon n={theme === "dark" ? "sun" : "moon"} />
          </button>
          <button
            className="ib burger"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon n={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}