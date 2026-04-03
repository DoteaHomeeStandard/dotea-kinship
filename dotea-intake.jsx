import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500&display=swap');

  :root {
    --forest: #1C3A2E;
    --oat: #F5F1EA;
    --taupe: #C7B8A4;
    --settled: #9A7B5C;
    --cocoa: #5A3E2B;
    --earthbound: #3A271A;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .if-body {
    font-family: 'Jost', sans-serif;
    font-weight: 300;
    background: var(--oat);
    color: var(--earthbound);
    min-height: 100vh;
  }

  /* HEADER */
  .if-header {
    background: var(--earthbound);
    padding: 52px 32px 48px;
    text-align: center;
  }
  .if-header-label {
    font-size: 10px;
    letter-spacing: 0.45em;
    text-transform: uppercase;
    color: var(--taupe);
    margin-bottom: 16px;
  }
  .if-header-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(28px, 5vw, 44px);
    font-weight: 300;
    font-style: italic;
    color: var(--oat);
    line-height: 1.2;
    margin-bottom: 20px;
  }
  .if-header-sub {
    font-size: 13px;
    font-weight: 300;
    color: rgba(245,241,234,0.55);
    max-width: 440px;
    margin: 0 auto;
    line-height: 1.9;
  }

  /* COST NOTICE */
  .if-notice {
    background: var(--cocoa);
    padding: 20px 32px;
    text-align: center;
    border-bottom: 1px solid rgba(199,184,164,0.15);
  }
  .if-notice p {
    font-size: 12px;
    letter-spacing: 0.08em;
    color: var(--taupe);
    line-height: 1.7;
  }
  .if-notice strong {
    color: var(--oat);
    font-weight: 500;
  }

  /* FORM BODY */
  .if-form-wrap {
    max-width: 640px;
    margin: 0 auto;
    padding: 64px 32px 100px;
  }

  /* SECTION HEADERS */
  .if-section {
    margin-bottom: 52px;
  }
  .if-section-label {
    font-size: 9px;
    letter-spacing: 0.5em;
    text-transform: uppercase;
    color: var(--settled);
    margin-bottom: 32px;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(154,123,92,0.25);
  }

  /* FIELD */
  .if-field {
    margin-bottom: 36px;
  }
  .if-label {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(16px, 2.2vw, 20px);
    font-weight: 300;
    color: var(--earthbound);
    line-height: 1.45;
    margin-bottom: 6px;
    display: block;
  }
  .if-hint {
    font-size: 12px;
    font-weight: 300;
    color: rgba(58,39,26,0.5);
    margin-bottom: 12px;
    line-height: 1.7;
    font-style: italic;
  }
  .if-input {
    width: 100%;
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(154,123,92,0.35);
    padding: 10px 0;
    font-family: 'Jost', sans-serif;
    font-size: 14px;
    font-weight: 300;
    color: var(--earthbound);
    outline: none;
    transition: border-color 0.3s ease;
    -webkit-appearance: none;
    border-radius: 0;
  }
  .if-input:focus { border-bottom-color: var(--settled); }
  .if-input::placeholder { color: rgba(58,39,26,0.3); }

  .if-textarea {
    width: 100%;
    background: rgba(58,39,26,0.03);
    border: 1px solid rgba(154,123,92,0.25);
    border-radius: 0;
    padding: 16px;
    font-family: 'Jost', sans-serif;
    font-size: 14px;
    font-weight: 300;
    color: var(--earthbound);
    line-height: 1.85;
    outline: none;
    resize: vertical;
    min-height: 120px;
    transition: border-color 0.3s ease;
    -webkit-appearance: none;
  }
  .if-textarea:focus { border-color: var(--settled); }
  .if-textarea::placeholder { color: rgba(58,39,26,0.3); }

  /* RADIO / CHOICE */
  .if-choices {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 4px;
  }
  .if-choice {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 14px 18px;
    border: 1px solid rgba(154,123,92,0.2);
    cursor: pointer;
    transition: all 0.25s ease;
    background: transparent;
  }
  .if-choice:hover { background: rgba(154,123,92,0.05); border-color: rgba(154,123,92,0.4); }
  .if-choice.selected { background: rgba(58,39,26,0.06); border-color: var(--settled); }
  .if-choice-dot {
    width: 16px;
    height: 16px;
    border: 1px solid var(--taupe);
    border-radius: 50%;
    margin-top: 2px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.25s ease;
  }
  .if-choice.selected .if-choice-dot { border-color: var(--settled); background: var(--settled); }
  .if-choice-dot-inner {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--oat);
    opacity: 0;
    transition: opacity 0.2s ease;
  }
  .if-choice.selected .if-choice-dot-inner { opacity: 1; }
  .if-choice-text {
    font-size: 13px;
    font-weight: 300;
    color: var(--earthbound);
    line-height: 1.7;
  }

  /* CHECKBOX */
  .if-check-wrap {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    margin-top: 4px;
    cursor: pointer;
    padding: 16px 18px;
    border: 1px solid rgba(154,123,92,0.2);
    transition: all 0.25s ease;
  }
  .if-check-wrap:hover { background: rgba(154,123,92,0.05); }
  .if-check-wrap.checked { background: rgba(58,39,26,0.06); border-color: var(--settled); }
  .if-checkbox {
    width: 16px; height: 16px;
    border: 1px solid var(--taupe);
    flex-shrink: 0;
    margin-top: 2px;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.25s ease;
    font-size: 10px;
    color: var(--oat);
  }
  .if-check-wrap.checked .if-checkbox { background: var(--settled); border-color: var(--settled); }
  .if-check-text { font-size: 13px; font-weight: 300; color: var(--earthbound); line-height: 1.7; }

  /* DIVIDER */
  .if-hr { width: 44px; height: 1px; background: var(--taupe); margin: 52px 0; opacity: 0.4; }

  /* SUBMIT */
  .if-submit-wrap { text-align: center; margin-top: 56px; }
  .if-submit-note {
    font-size: 12px;
    color: rgba(58,39,26,0.45);
    letter-spacing: 0.05em;
    margin-bottom: 28px;
    line-height: 1.8;
  }
  .if-btn {
    padding: 18px 56px;
    background: var(--earthbound);
    color: var(--oat);
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    border: none;
    cursor: pointer;
    transition: background 0.35s ease;
    width: 100%;
    max-width: 360px;
  }
  .if-btn:hover { background: var(--cocoa); }
  .if-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  /* SUBMITTED */
  .if-submitted {
    text-align: center;
    padding: 80px 32px;
    max-width: 520px;
    margin: 0 auto;
  }
  .if-submitted-icon {
    font-family: 'Cormorant Garamond', serif;
    font-size: 40px;
    color: var(--settled);
    margin-bottom: 28px;
  }
  .if-submitted-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(26px, 4vw, 38px);
    font-weight: 300;
    font-style: italic;
    color: var(--earthbound);
    margin-bottom: 20px;
    line-height: 1.3;
  }
  .if-submitted-body {
    font-size: 14px;
    font-weight: 300;
    color: rgba(58,39,26,0.6);
    line-height: 1.9;
  }

  .if-footer {
    background: var(--earthbound);
    padding: 28px;
    text-align: center;
  }
  .if-fname {
    font-family: 'Cormorant Garamond', serif;
    font-size: 14px;
    letter-spacing: 0.3em;
    color: rgba(199,184,164,0.3);
  }

  .if-required { color: var(--settled); margin-left: 3px; }
  .if-char-count { font-size: 11px; color: rgba(58,39,26,0.35); text-align: right; margin-top: 6px; }
`;

const CHOICES = {
  how_found: [
    "Someone in my circle told me about this",
    "I found you through social media",
    "I came across your content",
    "Someone sent me the link directly",
  ],
  village_role: [
    "I'm usually the one holding everyone else together",
    "I've pulled back — it hurts less to need less",
    "I'm somewhere in between — it depends on the season",
    "I'm still learning what I have to give and receive",
  ],
  hardest: [
    "Asking for help without feeling like a burden",
    "Trusting that people will show up",
    "Finding women who are real, not performing",
    "Giving myself permission to need something",
  ],
  what_brings: [
    "I want friendships I can count on — not just follow",
    "I need women who understand this specific life",
    "I want my children to see me in real community",
    "I'm rebuilding after loss or a hard season",
    "I've never had a village and I'm ready to try",
  ],
  commitment: [
    "Yes — I show up even when it's inconvenient",
    "I'm working on it — I want to be that woman",
    "Honestly, I'm not sure yet",
  ],
};

function Choice({ options, value, onChange }) {
  return (
    <div className="if-choices">
      {options.map((opt) => (
        <div
          key={opt}
          className={`if-choice${value === opt ? " selected" : ""}`}
          onClick={() => onChange(opt)}
        >
          <div className="if-choice-dot">
            <div className="if-choice-dot-inner" />
          </div>
          <span className="if-choice-text">{opt}</span>
        </div>
      ))}
    </div>
  );
}

function Textarea({ value, onChange, placeholder, rows = 5, min = 0 }) {
  return (
    <div>
      <textarea
        className="if-textarea"
        rows={rows}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {min > 0 && (
        <p className="if-char-count">
          {value.length} characters {value.length < min ? `— at least ${min} to continue` : "✓"}
        </p>
      )}
    </div>
  );
}

export default function IntakeForm() {
  const [form, setForm] = useState({
    name: "", location: "", children: "", age_range: "",
    how_found: "", how_found_other: "",
    village_role: "",
    isolation: "",
    hardest: "",
    what_brings: "",
    what_brings_own: "",
    commitment: "",
    what_offer: "",
    hard_truth: "",
    anything_else: "",
    agrees_cost: false,
    agrees_presence: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (key) => (val) => setForm(f => ({ ...f, [key]: val }));
  const setE = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const canSubmit =
    form.name && form.location && form.children &&
    form.village_role && form.isolation.length > 80 &&
    form.hardest && form.what_brings &&
    form.commitment && form.what_offer.length > 80 &&
    form.hard_truth.length > 60 &&
    form.agrees_cost && form.agrees_presence;

  if (submitted) {
    return (
      <div className="if-body">
        <style>{styles}</style>
        <div className="if-header">
          <p className="if-header-label">Dotéa Kinship</p>
        </div>
        <div className="if-submitted">
          <div className="if-submitted-icon">✦</div>
          <h2 className="if-submitted-title">Your words have been received.</h2>
          <p className="if-submitted-body">
            Every application is read personally. If your heart aligns with ours,
            you will hear from us directly.<br /><br />
            Thank you for being honest. That already tells us something.
          </p>
        </div>
        <footer className="if-footer"><p className="if-fname">D O T É A &nbsp; K I N S H I P</p></footer>
      </div>
    );
  }

  return (
    <div className="if-body">
      <style>{styles}</style>

      <div className="if-header">
        <p className="if-header-label">Dotéa Kinship</p>
        <h1 className="if-header-title">The Intake Form</h1>
        <p className="if-header-sub">
          This isn't an application in the traditional sense.
          It's a conversation. Answer honestly — that's the only thing that matters here.
        </p>
      </div>

      <div className="if-notice">
        <p>
          <strong>Before you begin:</strong> Dotéa Kinship is a private, vetted community.
          Membership is <strong>$10/month</strong> after approval. This is not a free resource —
          it is a commitment. If that doesn't sit right, this may not be your season.
        </p>
      </div>

      <div className="if-form-wrap">

        {/* SECTION 1 — WHO YOU ARE */}
        <div className="if-section">
          <p className="if-section-label">Part One — Who You Are</p>

          <div className="if-field">
            <label className="if-label">Your name <span className="if-required">*</span></label>
            <input className="if-input" value={form.name} onChange={setE("name")} placeholder="First name is fine" />
          </div>

          <div className="if-field">
            <label className="if-label">Where are you located? <span className="if-required">*</span></label>
            <p className="if-hint">City and state — we're building toward in-person gatherings.</p>
            <input className="if-input" value={form.location} onChange={setE("location")} placeholder="e.g. Atlanta, GA" />
          </div>

          <div className="if-field">
            <label className="if-label">How many children do you have, and what are their ages? <span className="if-required">*</span></label>
            <input className="if-input" value={form.children} onChange={setE("children")} placeholder="e.g. 4 children, ages 2–14" />
          </div>

          <div className="if-field">
            <label className="if-label">How did you find your way here?</label>
            <div style={{marginTop:"12px"}}>
              <Choice options={CHOICES.how_found} value={form.how_found} onChange={set("how_found")} />
            </div>
          </div>
        </div>

        <div className="if-hr" />

        {/* SECTION 2 — YOUR VILLAGE HISTORY */}
        <div className="if-section">
          <p className="if-section-label">Part Two — Your Village History</p>

          <div className="if-field">
            <label className="if-label">Where do you tend to land in your relationships with other women? <span className="if-required">*</span></label>
            <p className="if-hint">Be honest. There's no right answer.</p>
            <div style={{marginTop:"12px"}}>
              <Choice options={CHOICES.village_role} value={form.village_role} onChange={set("village_role")} />
            </div>
          </div>

          <div className="if-field">
            <label className="if-label">Describe a moment — recent or old — when you felt most alone in your motherhood. <span className="if-required">*</span></label>
            <p className="if-hint">You don't have to perform strength here. Tell us what actually happened.</p>
            <Textarea value={form.isolation} onChange={set("isolation")} placeholder="Take your time with this one." rows={6} min={80} />
          </div>

          <div className="if-field">
            <label className="if-label">What has been the hardest part of building or keeping community? <span className="if-required">*</span></label>
            <div style={{marginTop:"12px"}}>
              <Choice options={CHOICES.hardest} value={form.hardest} onChange={set("hardest")} />
            </div>
          </div>

          <div className="if-field">
            <label className="if-label">Have you had a village before — even briefly? What happened to it?</label>
            <p className="if-hint">Friendships that dissolved, circles that fell apart, the cousin group chat that went quiet.</p>
            <Textarea value={form.hard_truth} onChange={set("hard_truth")} placeholder="Whatever comes up." rows={5} min={0} />
          </div>
        </div>

        <div className="if-hr" />

        {/* SECTION 3 — WHY YOU'RE HERE */}
        <div className="if-section">
          <p className="if-section-label">Part Three — Why You're Here</p>

          <div className="if-field">
            <label className="if-label">What brings you to Dotéa Kinship specifically? <span className="if-required">*</span></label>
            <div style={{marginTop:"12px"}}>
              <Choice options={CHOICES.what_brings} value={form.what_brings} onChange={set("what_brings")} />
            </div>
          </div>

          <div className="if-field">
            <label className="if-label">In your own words — what are you hoping to find here? <span className="if-required">*</span></label>
            <p className="if-hint">Not what you think we want to hear. What you actually need.</p>
            <Textarea value={form.what_offer} onChange={set("what_offer")} placeholder="Speak plainly." rows={6} min={80} />
          </div>

          <div className="if-field">
            <label className="if-label">What do you bring to a circle of women?</label>
            <p className="if-hint">This is not about credentials. Think about your presence, your gifts, what people lean on you for.</p>
            <Textarea value={form.anything_else} onChange={set("anything_else")} placeholder="Take your time." rows={5} />
          </div>
        </div>

        <div className="if-hr" />

        {/* SECTION 4 — THE HARD QUESTION */}
        <div className="if-section">
          <p className="if-section-label">Part Four — The Hard Question</p>

          <div className="if-field">
            <label className="if-label">
              The "Strong Black Woman" — do you wear that as armor, or has it been placed on you?
              <span className="if-required"> *</span>
            </label>
            <p className="if-hint">This is the question at the center of this community. We need your honest answer.</p>
            <Textarea value={form.hard_truth} onChange={set("hard_truth")} placeholder="There is no wrong answer. Just yours." rows={6} min={60} />
          </div>

          <div className="if-field">
            <label className="if-label">Are you willing to show up — even when it's inconvenient, even when life is full? <span className="if-required">*</span></label>
            <p className="if-hint">We aren't looking for perfect attendance. We're looking for intention.</p>
            <div style={{marginTop:"12px"}}>
              <Choice options={CHOICES.commitment} value={form.commitment} onChange={set("commitment")} />
            </div>
          </div>
        </div>

        <div className="if-hr" />

        {/* AGREEMENTS */}
        <div className="if-section">
          <p className="if-section-label">Before You Submit</p>

          <div className="if-field">
            <div
              className={`if-check-wrap${form.agrees_cost ? " checked" : ""}`}
              onClick={() => setForm(f => ({ ...f, agrees_cost: !f.agrees_cost }))}
            >
              <div className="if-checkbox">{form.agrees_cost ? "✓" : ""}</div>
              <span className="if-check-text">
                I understand that Dotéa Kinship is <strong>$10/month</strong> after approval.
                I am applying because I want community — not convenience.
              </span>
            </div>
          </div>

          <div className="if-field">
            <div
              className={`if-check-wrap${form.agrees_presence ? " checked" : ""}`}
              onClick={() => setForm(f => ({ ...f, agrees_presence: !f.agrees_presence }))}
            >
              <div className="if-checkbox">{form.agrees_presence ? "✓" : ""}</div>
              <span className="if-check-text">
                I understand this is a vetted, private sanctuary. What is shared here stays here.
                I commit to showing up with honesty, care, and respect for every woman in this circle.
              </span>
            </div>
          </div>
        </div>

        <div className="if-submit-wrap">
          <p className="if-submit-note">
            Every form is read personally.<br />
            You will hear back within 7 days.
          </p>
          <button
            className="if-btn"
            disabled={!canSubmit}
            onClick={() => setSubmitted(true)}
          >
            Submit My Application
          </button>
          {!canSubmit && (
            <p style={{marginTop:"14px", fontSize:"11px", color:"rgba(58,39,26,0.38)", letterSpacing:"0.04em"}}>
              Complete all required fields to continue.
            </p>
          )}
        </div>

      </div>

      <footer className="if-footer">
        <p className="if-fname">D O T É A &nbsp; K I N S H I P</p>
      </footer>
    </div>
  );
}
