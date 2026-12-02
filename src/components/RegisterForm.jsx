import { useState } from "react";
import { registerUser } from "../api.js";
import { COUNTRIES, GENDERS, INTERESTS, EMPTY_FORM } from "../data.js";

function strength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score; // 0 - 4
}
const STRENGTH_LABELS = ["Too short", "Weak", "Okay", "Good", "Strong"];

function validate(f) {
  const e = {};
  if (f.fullName.trim().length < 2) e.fullName = "Please enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email like name@example.com.";
  if (!/^\+?[\d\s-]{7,18}$/.test(f.phone)) e.phone = "Enter a valid phone number (7 to 18 digits).";
  if (f.password.length < 6) e.password = "Use at least 6 characters.";
  if (f.confirmPassword !== f.password) e.confirmPassword = "Passwords do not match.";
  if (!f.gender) e.gender = "Pick one option.";
  if (!f.dateOfBirth) e.dateOfBirth = "Select your date of birth.";
  else if (new Date(f.dateOfBirth) > new Date()) e.dateOfBirth = "Date of birth cannot be in the future.";
  if (!f.country) e.country = "Choose your country.";
  if (!f.agreeToTerms) e.agreeToTerms = "Please accept the terms to continue.";
  return e;
}

function Field({ label, error, children, hint }) {
  return (
    <label className="field">
      <span className="label">{label}</span>
      {children}
      {hint && !error && <small className="hint">{hint}</small>}
      {error && <small className="err">{error}</small>}
    </label>
  );
}

export default function RegisterForm({ form, setForm, onSeeMembers }) {
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(null);

  const today = new Date().toISOString().split("T")[0];
  const score = strength(form.password);

  const set = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    set(name, type === "checkbox" ? checked : value);
  };

  const toggleInterest = (i) =>
    set("interests", form.interests.includes(i) ? form.interests.filter((x) => x !== i) : [...form.interests, i]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    try {
      const { confirmPassword, ...payload } = form; // do not send the confirm field
      const data = await registerUser(payload);
      setSuccess(data.user);
      setForm(EMPTY_FORM);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="success">
        <div className="tick">✓</div>
        <h2>You're in, {success.fullName.split(" ")[0]}!</h2>
        <p>Your details are safely stored. We registered <strong>{success.email}</strong>.</p>
        <div className="row">
          <button className="btn" onClick={onSeeMembers}>See the members</button>
          <button className="btn ghost" onClick={() => setSuccess(null)}>Add another person</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <h2>Create your membership</h2>
      <p className="sub">It takes about a minute. Fields with * are required.</p>

      <div className="grid">
        <Field label="Full name *" error={errors.fullName}>
          <input name="fullName" value={form.fullName} onChange={onChange} placeholder="Ayesha Khan" autoComplete="name" />
        </Field>
        <Field label="Email *" error={errors.email}>
          <input name="email" type="email" value={form.email} onChange={onChange} placeholder="ayesha@example.com" autoComplete="email" />
        </Field>
        <Field label="Phone *" error={errors.phone}>
          <input name="phone" type="tel" value={form.phone} onChange={onChange} placeholder="+92 300 1234567" autoComplete="tel" />
        </Field>
        <Field label="Date of birth *" error={errors.dateOfBirth}>
          <input name="dateOfBirth" type="date" max={today} value={form.dateOfBirth} onChange={onChange} />
        </Field>

        <Field label="Password *" error={errors.password}>
          <div className="pw">
            <input name="password" type={showPw ? "text" : "password"} value={form.password} onChange={onChange} placeholder="At least 6 characters" autoComplete="new-password" />
            <button type="button" className="eye" onClick={() => setShowPw((s) => !s)}>
              {showPw ? "Hide" : "Show"}
            </button>
          </div>
          {form.password && (
            <div className="meter" aria-live="polite">
              <div className="bars">
                {[1, 2, 3, 4].map((n) => (
                  <i key={n} className={n <= score ? `on s${score}` : ""} />
                ))}
              </div>
              <small>{STRENGTH_LABELS[score]}</small>
            </div>
          )}
        </Field>
        <Field label="Confirm password *" error={errors.confirmPassword}>
          <input name="confirmPassword" type={showPw ? "text" : "password"} value={form.confirmPassword} onChange={onChange} placeholder="Type it once more" autoComplete="new-password" />
        </Field>

        <Field label="Country *" error={errors.country}>
          <select name="country" value={form.country} onChange={onChange}>
            <option value="">Select country</option>
            {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="City">
          <input name="city" value={form.city} onChange={onChange} placeholder="Karachi" autoComplete="address-level2" />
        </Field>
      </div>

      <fieldset className="block">
        <legend className="label">Gender *</legend>
        <div className="pills">
          {GENDERS.map((g) => (
            <label key={g} className={form.gender === g ? "pill on" : "pill"}>
              <input type="radio" name="gender" value={g} checked={form.gender === g} onChange={onChange} />
              {g}
            </label>
          ))}
        </div>
        {errors.gender && <small className="err">{errors.gender}</small>}
      </fieldset>

      <fieldset className="block">
        <legend className="label">Interests</legend>
        <div className="pills">
          {INTERESTS.map((i) => (
            <button type="button" key={i} className={form.interests.includes(i) ? "pill on" : "pill"} onClick={() => toggleInterest(i)}>
              {i}
            </button>
          ))}
        </div>
      </fieldset>

      <Field label="About you" hint={`${form.bio.length}/200`}>
        <textarea name="bio" rows="3" maxLength="200" value={form.bio} onChange={onChange} placeholder="Tea or coffee? Tell us something small." />
      </Field>

      <label className="check">
        <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={onChange} />
        <span>Send me the monthly club letter</span>
      </label>
      <label className="check">
        <input type="checkbox" name="agreeToTerms" checked={form.agreeToTerms} onChange={onChange} />
        <span>I agree to the terms and privacy policy *</span>
      </label>
      {errors.agreeToTerms && <small className="err">{errors.agreeToTerms}</small>}

      {serverError && <div className="alert" role="alert">{serverError}</div>}

      <button className="btn wide" disabled={loading}>
        {loading ? "Saving your details..." : "Create my membership"}
      </button>
    </form>
  );
}
