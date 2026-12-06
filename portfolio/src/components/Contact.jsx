import { useState } from "react";
import { PROFILE } from "../Data/portfolioData";
import Section from "./Section";
import Icon from "./Icon";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [status, setStatus] = useState({ loading: false, ok: false, error: "" });

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const send = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, ok: false, error: "" });

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");

      setStatus({ loading: false, ok: true, error: "" });
      setForm({ name: "", email: "", msg: "" });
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
            <input required value={form.name} onChange={set("name")} autoComplete="name" />
          </label>
          <label>
            Your email
            <input
              required
              type="email"
              value={form.email}
              onChange={set("email")}
              autoComplete="email"
            />
          </label>
          <label>
            Message
            <textarea required value={form.msg} onChange={set("msg")} />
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