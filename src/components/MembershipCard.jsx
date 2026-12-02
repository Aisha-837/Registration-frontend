import { INTERESTS } from "../data.js";

const CHIP_COLORS = ["rose", "sage", "lavender", "butter", "sky"];

export const chipColor = (name) => CHIP_COLORS[Math.max(0, INTERESTS.indexOf(name)) % CHIP_COLORS.length];

function initials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return (parts[0][0] + (parts[1]?.[0] || "")).toUpperCase();
}

export default function MembershipCard({ form }) {
  const place = [form.city, form.country].filter(Boolean).join(", ");
  const since = new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" });

  return (
    <div className="card-wrap" aria-label="Live preview of your membership card">
      <div className="card-back" />
      <article className="member-card">
        <div className="card-top">
          <div className="avatar">{initials(form.fullName)}</div>
          <div className="card-name">
            <strong>{form.fullName || "Your name"}</strong>
            <span>{form.email || "you@example.com"}</span>
          </div>
        </div>

        <p className="card-bio">{form.bio || "A line about you will appear here."}</p>

        <div className="chips">
          {form.interests.length === 0 && <span className="chip ghost">Pick a few interests</span>}
          {form.interests.map((i) => (
            <span key={i} className={`chip ${chipColor(i)}`}>{i}</span>
          ))}
        </div>

        <div className="card-bottom">
          <span>{place || "Somewhere lovely"}</span>
          <span>Member since {since}</span>
        </div>
      </article>
    </div>
  );
}
