import { useState } from "react";
import MembershipCard from "./components/MembershipCard.jsx";
import RegisterForm from "./components/RegisterForm.jsx";
import Members from "./components/Members.jsx";
import { EMPTY_FORM } from "./data.js";

export default function App() {
  const [tab, setTab] = useState("join");
  const [form, setForm] = useState(EMPTY_FORM);

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">☕</span>
          <span>Oatmilk Club</span>
        </div>
        <nav className="tabs" aria-label="Sections">
          <button className={tab === "join" ? "tab active" : "tab"} onClick={() => setTab("join")}>
            Join
          </button>
          <button className={tab === "members" ? "tab active" : "tab"} onClick={() => setTab("members")}>
            Members
          </button>
        </nav>
      </header>

      {tab === "join" ? (
        <main className="layout">
          <section className="intro">
            <h1>Pull up a chair. Your membership card is already warm.</h1>
            <p className="lead">
              Fill in the form and watch your card take shape. Everything you type is saved
              securely, and your password is always stored scrambled.
            </p>
            <MembershipCard form={form} />
          </section>
          <section className="panel">
            <RegisterForm
              form={form}
              setForm={setForm}
              onSeeMembers={() => setTab("members")}
            />
          </section>
        </main>
      ) : (
        <Members onJoin={() => setTab("join")} />
      )}

      <footer className="footer">Made with MongoDB, Express, React and Node</footer>
    </div>
  );
}
