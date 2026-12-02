import { useEffect, useState } from "react";
import { fetchMembers } from "../api.js";
import { chipColor } from "./MembershipCard.jsx";

const TINTS = ["rose", "sage", "lavender", "butter", "sky"];

export default function Members({ onJoin }) {
  const [members, setMembers] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMembers()
      .then((d) => { setMembers(d.members); setStatus("ready"); })
      .catch((e) => { setError(e.message); setStatus("error"); });
  }, []);

  return (
    <main className="members">
      <h1>Meet the club</h1>
      <p className="lead">Only names, places and interests are shown here. Emails and phone numbers stay private.</p>

      {status === "loading" && <p className="note">Brewing the list...</p>}
      {status === "error" && <p className="note error">{error}</p>}
      {status === "ready" && members.length === 0 && (
        <div className="empty">
          <p>No members yet. Yours could be the first card on this wall.</p>
          <button className="btn" onClick={onJoin}>Create my membership</button>
        </div>
      )}

      <div className="member-grid">
        {members.map((m, idx) => (
          <article key={m._id} className={`mini ${TINTS[idx % TINTS.length]}`}>
            <div className="avatar small">{m.fullName.slice(0, 1).toUpperCase()}</div>
            <strong>{m.fullName}</strong>
            <span className="muted">{[m.city, m.country].filter(Boolean).join(", ")}</span>
            <div className="chips">
              {m.interests.slice(0, 3).map((i) => (
                <span key={i} className={`chip ${chipColor(i)}`}>{i}</span>
              ))}
            </div>
            <span className="muted tiny">
              Joined {new Date(m.createdAt).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })}
            </span>
          </article>
        ))}
      </div>
    </main>
  );
}
