import { useState } from "react";
import { PROFILE } from "../Data/portfolioData";
import Section from "./Section";
import Icon from "./Icon";

// Remove any trailing slash so the URL is built correctly
const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

const EMPTY_FORM = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState({ loading: false, ok: false, error: "" });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const send = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, ok: false, error: "" });

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Field names match what server.js expects: name, email, message
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      // Safely parse the response (Vercel error pages may not be JSON)
      let data = {};
      try {
        data = await res.json();
      } catch {
        /* ignore non-JSON response */
      }

      if (!res.ok) throw new Error(data.error || "Something went wrong.");

      setStatus({ loading: false, ok: true, error: "" });
      setForm(EMPTY_FORM);
    } catch (err) {
      setStatus({ loading: false, ok: false, error: err.message });
    }
  };

  return (
    <Section
      id="contact"
      title="Contact"
      lead="Have a role, project or question? Send a message and I'll reply by email."
    >
      <div className="contact">
        <div className="cl">
          <a href={"mailto:" + PROFILE.email}>
            <Icon n="mail" /> {PROFILE.email}
          </a>
          <a href={"tel:" + PROFILE.phone.replace(/\s/g, "")}>
            <Icon n="phone" /> {PROFILE.phone}
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <Icon n="linkedin" /> LinkedIn
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            <Icon n="github" /> GitHub
          </a>
          <div>
            <Icon n="pin" /> {PROFILE.location}
          </div>
        </div>

        <form onSubmit={send}>
          <label>
            Your name
            <input
              required
              name="name"
              value={form.name}
              onChange={set("name")}
              autoComplete="name"
            />
          </label>
          <label>
            Your email
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={set("email")}
              autoComplete="email"
            />
          </label>
          <label>
            Message
            <textarea
              required
              name="message"
              value={form.message}
              onChange={set("message")}
            />
          </label>

          <button className="btn pri btn-start" type="submit" disabled={status.loading}>
            <Icon n="send" s={18} /> {status.loading ? "Sending..." : "Send message"}
          </button>

          {status.ok && (
            <p style={{ color: "#1fa971", margin: 0, fontWeight: 500 }}>
              Message sent! I&apos;ll get back to you soon.
            </p>
          )}
          {status.error && (
            <p style={{ color: "#e5484d", margin: 0, fontWeight: 500 }}>
              {status.error}
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}