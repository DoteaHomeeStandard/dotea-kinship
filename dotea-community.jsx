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

  .ck-body {
    font-family: 'Jost', sans-serif;
    font-weight: 300;
    background: var(--oat);
    color: var(--earthbound);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  /* NAV */
  .ck-nav {
    background: var(--earthbound);
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 56px;
    position: sticky;
    top: 0;
    z-index: 100;
    border-bottom: 1px solid rgba(199,184,164,0.1);
  }
  .ck-nav-brand {
    font-family: 'Cormorant Garamond', serif;
    font-size: 15px;
    letter-spacing: 0.25em;
    color: rgba(199,184,164,0.7);
    cursor: pointer;
  }
  .ck-nav-rooms {
    display: flex;
    gap: 4px;
  }
  .ck-nav-btn {
    padding: 6px 12px;
    font-family: 'Jost', sans-serif;
    font-size: 10px;
    font-weight: 400;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgba(199,184,164,0.5);
    background: transparent;
    border: none;
    cursor: pointer;
    transition: color 0.2s ease;
    white-space: nowrap;
  }
  .ck-nav-btn:hover { color: var(--taupe); }
  .ck-nav-btn.active { color: var(--oat); }
  .ck-nav-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: var(--settled);
    display: inline-block;
    margin-left: 4px;
    vertical-align: middle;
  }

  /* MOBILE NAV */
  .ck-mobile-nav {
    display: none;
    background: var(--earthbound);
    border-top: 1px solid rgba(199,184,164,0.1);
    padding: 8px 16px;
    gap: 4px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  @media(max-width: 600px) {
    .ck-nav-rooms { display: none; }
    .ck-mobile-nav { display: flex; }
  }

  /* LAYOUT */
  .ck-layout {
    display: flex;
    flex: 1;
    max-width: 900px;
    margin: 0 auto;
    width: 100%;
    padding: 0 16px;
    gap: 28px;
    padding-top: 32px;
    padding-bottom: 60px;
  }

  /* SIDEBAR */
  .ck-sidebar {
    width: 200px;
    flex-shrink: 0;
  }
  @media(max-width: 700px) { .ck-sidebar { display: none; } }

  .ck-sidebar-section { margin-bottom: 32px; }
  .ck-sidebar-label {
    font-size: 9px;
    letter-spacing: 0.45em;
    text-transform: uppercase;
    color: var(--settled);
    margin-bottom: 12px;
  }
  .ck-sidebar-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px;
    font-size: 12px;
    font-weight: 400;
    color: rgba(58,39,26,0.6);
    cursor: pointer;
    transition: all 0.2s ease;
    border-radius: 2px;
    margin-bottom: 2px;
  }
  .ck-sidebar-item:hover { background: rgba(154,123,92,0.08); color: var(--earthbound); }
  .ck-sidebar-item.active { background: rgba(154,123,92,0.12); color: var(--earthbound); font-weight: 500; }
  .ck-sidebar-icon { font-size: 14px; width: 18px; text-align: center; }
  .ck-sidebar-badge {
    margin-left: auto;
    font-size: 9px;
    background: var(--settled);
    color: var(--oat);
    padding: 2px 6px;
    border-radius: 10px;
  }

  /* MAIN */
  .ck-main { flex: 1; min-width: 0; }

  /* HOME */
  .ck-home-welcome {
    background: var(--earthbound);
    border-radius: 2px;
    padding: 32px 28px;
    margin-bottom: 24px;
    position: relative;
    overflow: hidden;
  }
  .ck-home-welcome::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 90% 50%, rgba(154,123,92,0.12) 0%, transparent 60%);
    pointer-events: none;
  }
  .ck-welcome-label {
    font-size: 9px;
    letter-spacing: 0.45em;
    text-transform: uppercase;
    color: var(--taupe);
    margin-bottom: 12px;
    opacity: 0.6;
  }
  .ck-welcome-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(22px, 3.5vw, 30px);
    font-weight: 300;
    font-style: italic;
    color: var(--oat);
    line-height: 1.3;
    margin-bottom: 14px;
  }
  .ck-welcome-body {
    font-size: 13px;
    font-weight: 300;
    color: rgba(245,241,234,0.6);
    line-height: 1.9;
    max-width: 480px;
  }
  .ck-welcome-sig {
    margin-top: 20px;
    font-family: 'Cormorant Garamond', serif;
    font-size: 15px;
    font-style: italic;
    color: var(--taupe);
  }

  /* THIS WEEK */
  .ck-week {
    background: white;
    border: 1px solid rgba(154,123,92,0.15);
    border-radius: 2px;
    padding: 24px 28px;
    margin-bottom: 20px;
  }
  .ck-week-label {
    font-size: 9px;
    letter-spacing: 0.45em;
    text-transform: uppercase;
    color: var(--settled);
    margin-bottom: 20px;
  }
  .ck-event {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 14px 0;
    border-bottom: 1px solid rgba(154,123,92,0.1);
  }
  .ck-event:last-child { border-bottom: none; }
  .ck-event-day {
    min-width: 44px;
    text-align: center;
  }
  .ck-event-day-name {
    font-size: 9px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--settled);
  }
  .ck-event-day-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 26px;
    font-weight: 300;
    color: var(--earthbound);
    line-height: 1;
  }
  .ck-event-content { flex: 1; }
  .ck-event-room {
    font-size: 9px;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--taupe);
    margin-bottom: 4px;
  }
  .ck-event-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 17px;
    font-weight: 400;
    color: var(--earthbound);
    margin-bottom: 4px;
  }
  .ck-event-desc {
    font-size: 12px;
    color: rgba(58,39,26,0.5);
    line-height: 1.7;
  }
  .ck-event-badge {
    font-size: 10px;
    padding: 3px 10px;
    border: 1px solid rgba(154,123,92,0.3);
    color: var(--settled);
    white-space: nowrap;
    align-self: center;
  }

  /* ROOM PAGE */
  .ck-room-header {
    margin-bottom: 24px;
    padding-bottom: 20px;
    border-bottom: 1px solid rgba(154,123,92,0.15);
  }
  .ck-room-label {
    font-size: 9px;
    letter-spacing: 0.45em;
    text-transform: uppercase;
    color: var(--settled);
    margin-bottom: 8px;
  }
  .ck-room-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(26px, 4vw, 36px);
    font-weight: 300;
    font-style: italic;
    color: var(--earthbound);
    margin-bottom: 10px;
  }
  .ck-room-desc {
    font-size: 13px;
    font-weight: 300;
    color: rgba(58,39,26,0.55);
    line-height: 1.85;
    max-width: 480px;
  }

  /* PORCH — posts */
  .ck-post {
    background: white;
    border: 1px solid rgba(154,123,92,0.12);
    border-radius: 2px;
    padding: 22px 24px;
    margin-bottom: 14px;
  }
  .ck-post-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
  }
  .ck-avatar {
    width: 36px; height: 36px;
    border-radius: 50%;
    background: var(--taupe);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Cormorant Garamond', serif;
    font-size: 15px;
    color: var(--earthbound);
    flex-shrink: 0;
  }
  .ck-post-name {
    font-size: 13px;
    font-weight: 500;
    color: var(--earthbound);
  }
  .ck-post-meta {
    font-size: 11px;
    color: rgba(58,39,26,0.4);
    margin-top: 2px;
  }
  .ck-post-body {
    font-size: 14px;
    font-weight: 300;
    color: var(--earthbound);
    line-height: 1.85;
  }
  .ck-post-actions {
    display: flex;
    gap: 16px;
    margin-top: 16px;
    padding-top: 14px;
    border-top: 1px solid rgba(154,123,92,0.08);
  }
  .ck-post-action {
    font-size: 11px;
    letter-spacing: 0.08em;
    color: rgba(58,39,26,0.4);
    cursor: pointer;
    transition: color 0.2s ease;
    background: none;
    border: none;
    font-family: 'Jost', sans-serif;
  }
  .ck-post-action:hover { color: var(--settled); }

  /* COMPOSE */
  .ck-compose {
    background: white;
    border: 1px solid rgba(154,123,92,0.15);
    border-radius: 2px;
    padding: 20px 24px;
    margin-bottom: 20px;
  }
  .ck-compose-label {
    font-size: 9px;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: var(--settled);
    margin-bottom: 12px;
  }
  .ck-compose-input {
    width: 100%;
    background: var(--oat);
    border: 1px solid rgba(154,123,92,0.2);
    padding: 12px 16px;
    font-family: 'Jost', sans-serif;
    font-size: 13px;
    font-weight: 300;
    color: var(--earthbound);
    line-height: 1.75;
    resize: none;
    outline: none;
    transition: border-color 0.25s ease;
    min-height: 80px;
  }
  .ck-compose-input:focus { border-color: var(--settled); }
  .ck-compose-input::placeholder { color: rgba(58,39,26,0.3); }
  .ck-compose-footer {
    display: flex;
    justify-content: flex-end;
    margin-top: 10px;
  }
  .ck-btn-sm {
    padding: 9px 24px;
    background: var(--earthbound);
    color: var(--oat);
    font-family: 'Jost', sans-serif;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    border: none;
    cursor: pointer;
    transition: background 0.3s ease;
  }
  .ck-btn-sm:hover { background: var(--cocoa); }

  /* COMING SOON ROOM */
  .ck-coming-soon {
    background: white;
    border: 1px solid rgba(154,123,92,0.12);
    border-radius: 2px;
    padding: 48px 28px;
    text-align: center;
  }
  .ck-cs-icon {
    font-family: 'Cormorant Garamond', serif;
    font-size: 32px;
    color: var(--taupe);
    margin-bottom: 20px;
  }
  .ck-cs-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(20px, 3vw, 26px);
    font-weight: 300;
    font-style: italic;
    color: var(--earthbound);
    margin-bottom: 14px;
  }
  .ck-cs-body {
    font-size: 13px;
    font-weight: 300;
    color: rgba(58,39,26,0.55);
    line-height: 1.9;
    max-width: 380px;
    margin: 0 auto 28px;
  }
  .ck-cs-input {
    width: 100%;
    max-width: 360px;
    background: var(--oat);
    border: 1px solid rgba(154,123,92,0.25);
    padding: 12px 16px;
    font-family: 'Jost', sans-serif;
    font-size: 13px;
    font-weight: 300;
    color: var(--earthbound);
    outline: none;
    transition: border-color 0.25s ease;
    display: block;
    margin: 0 auto 12px;
  }
  .ck-cs-input:focus { border-color: var(--settled); }
  .ck-cs-input::placeholder { color: rgba(58,39,26,0.3); }
  .ck-btn-ghost {
    padding: 10px 28px;
    background: transparent;
    border: 1px solid rgba(154,123,92,0.4);
    color: var(--settled);
    font-family: 'Jost', sans-serif;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  .ck-btn-ghost:hover { background: var(--settled); color: var(--oat); }

  /* FOOTER */
  .ck-footer {
    background: var(--earthbound);
    padding: 20px 24px;
    text-align: center;
    border-top: 1px solid rgba(199,184,164,0.08);
    margin-top: auto;
  }
  .ck-fname {
    font-family: 'Cormorant Garamond', serif;
    font-size: 12px;
    letter-spacing: 0.3em;
    color: rgba(199,184,164,0.25);
  }
`;

const ROOMS = [
  { id: "home",       icon: "✦",  label: "Home"          },
  { id: "porch",      icon: "⌂",  label: "The Porch",    badge: "3" },
  { id: "hearth",     icon: "♨",  label: "The Hearth"    },
  { id: "larder",     icon: "◈",  label: "The Larder"    },
  { id: "apothecary", icon: "✿",  label: "The Apothecary"},
  { id: "reunion",    icon: "◯",  label: "The Reunion"   },
];

const SEED_POSTS = [
  {
    id: 1, initial: "T", name: "Tee — Founder",
    time: "Just now",
    body: "Welcome home. I've been waiting for you. Take a breath. Look around. You belong here.\n\nIntroduce yourself when you're ready — your name, where you're from, how many little ones you're carrying. Nothing more than that unless you want to give it.",
  },
  {
    id: 2, initial: "A", name: "Aisha M.",
    time: "2 hours ago",
    body: "Aisha, Atlanta. Three boys — 4, 7, and 11. I found this through a friend who said I needed to stop pretending I was fine. She was right. Happy to be here.",
  },
  {
    id: 3, initial: "D", name: "Dominique R.",
    time: "5 hours ago",
    body: "Dominique. Chicago. Two girls, one on the way. I've been looking for something like this for a long time without knowing what I was looking for. This is it.",
  },
];

const WEEK_EVENTS = [
  { day: "MON", num: "07", room: "The Porch", title: "Introductions Open", desc: "Share who you are. No performance needed.", badge: "Active" },
  { day: "WED", num: "09", room: "The Hearth", title: "First Sip & Talk — TBD", desc: "Topic will be set by the village. Watch for the poll.", badge: "Coming" },
  { day: "SAT", num: "12", room: "The Reunion", title: "Interest Form Open", desc: "Help us plan the first in-person gathering.", badge: "Coming" },
];

export default function CommunityPages() {
  const [active, setActive] = useState("home");
  const [posts, setPosts] = useState(SEED_POSTS);
  const [draft, setDraft] = useState("");
  const [inputStates, setInputStates] = useState({});

  const postMessage = () => {
    if (!draft.trim()) return;
    setPosts(p => [{
      id: Date.now(), initial: "Y", name: "You",
      time: "Just now", body: draft.trim(),
    }, ...p]);
    setDraft("");
  };

  const saveInput = (key, val) => setInputStates(s => ({ ...s, [key]: val }));

  const nav = (id) => setActive(id);

  return (
    <div className="ck-body">
      <style>{styles}</style>

      {/* NAV */}
      <nav className="ck-nav">
        <span className="ck-nav-brand" onClick={() => nav("home")}>D O T É A</span>
        <div className="ck-nav-rooms">
          {ROOMS.map(r => (
            <button key={r.id} className={`ck-nav-btn${active === r.id ? " active" : ""}`} onClick={() => nav(r.id)}>
              {r.label}{r.badge && <span className="ck-nav-dot" />}
            </button>
          ))}
        </div>
      </nav>

      {/* MOBILE NAV */}
      <div className="ck-mobile-nav">
        {ROOMS.map(r => (
          <button key={r.id} className={`ck-nav-btn${active === r.id ? " active" : ""}`} onClick={() => nav(r.id)}>
            {r.icon} {r.label}
          </button>
        ))}
      </div>

      <div className="ck-layout">

        {/* SIDEBAR */}
        <aside className="ck-sidebar">
          <div className="ck-sidebar-section">
            <p className="ck-sidebar-label">Rooms</p>
            {ROOMS.map(r => (
              <div key={r.id} className={`ck-sidebar-item${active === r.id ? " active" : ""}`} onClick={() => nav(r.id)}>
                <span className="ck-sidebar-icon">{r.icon}</span>
                {r.label}
                {r.badge && <span className="ck-sidebar-badge">{r.badge}</span>}
              </div>
            ))}
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="ck-main">

          {/* HOME */}
          {active === "home" && (
            <div>
              <div className="ck-home-welcome">
                <p className="ck-welcome-label">From Tee</p>
                <h2 className="ck-welcome-title">You made it home.</h2>
                <p className="ck-welcome-body">
                  I built this because I needed it. Because I was tired of carrying the weight of a full life in rooms full of women who couldn't quite see me. I wanted something real. Something that required something of all of us.<br /><br />
                  You're here because I read your words and I believed them. Now let's build this together.
                </p>
                <p className="ck-welcome-sig">— Tee</p>
              </div>

              <div className="ck-week">
                <p className="ck-week-label">This Week in the Village</p>
                {WEEK_EVENTS.map((e, i) => (
                  <div key={i} className="ck-event">
                    <div className="ck-event-day">
                      <p className="ck-event-day-name">{e.day}</p>
                      <p className="ck-event-day-num">{e.num}</p>
                    </div>
                    <div className="ck-event-content">
                      <p className="ck-event-room">{e.room}</p>
                      <p className="ck-event-title">{e.title}</p>
                      <p className="ck-event-desc">{e.desc}</p>
                    </div>
                    <span className="ck-event-badge">{e.badge}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* THE PORCH */}
          {active === "porch" && (
            <div>
              <div className="ck-room-header">
                <p className="ck-room-label">⌂ The Porch</p>
                <h2 className="ck-room-title">Welcome home. Start here.</h2>
                <p className="ck-room-desc">
                  This is where you arrive. Introduce yourself. Read who else is here.
                  No performance. Just your name, your people, and a little of your heart.
                </p>
              </div>

              <div className="ck-compose">
                <p className="ck-compose-label">Introduce Yourself</p>
                <textarea
                  className="ck-compose-input"
                  placeholder="Your name, where you're from, how many children you have. Whatever else feels right."
                  value={draft}
                  onChange={e => setDraft(e.target.value)}
                />
                <div className="ck-compose-footer">
                  <button className="ck-btn-sm" onClick={postMessage}>Post</button>
                </div>
              </div>

              {posts.map(p => (
                <div key={p.id} className="ck-post">
                  <div className="ck-post-header">
                    <div className="ck-avatar">{p.initial}</div>
                    <div>
                      <p className="ck-post-name">{p.name}</p>
                      <p className="ck-post-meta">{p.time}</p>
                    </div>
                  </div>
                  <p className="ck-post-body" style={{whiteSpace:"pre-line"}}>{p.body}</p>
                  <div className="ck-post-actions">
                    <button className="ck-post-action">♡ Hold space</button>
                    <button className="ck-post-action">↩ Reply</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* THE HEARTH */}
          {active === "hearth" && (
            <div>
              <div className="ck-room-header">
                <p className="ck-room-label">♨ The Hearth</p>
                <h2 className="ck-room-title">Where we gather weekly.</h2>
                <p className="ck-room-desc">
                  Every week — a Sip & Talk, a "me too" conversation, a moment to breathe together.
                  No performance. No agenda. Just women being honest with each other.
                </p>
              </div>
              <div className="ck-coming-soon">
                <div className="ck-cs-icon">♨</div>
                <h3 className="ck-cs-title">The first fire hasn't been lit yet.</h3>
                <p className="ck-cs-body">
                  The Hearth opens when the village is ready. Help shape what we talk about first.
                  What's the conversation you've been needing to have?
                </p>
                <textarea
                  className="ck-cs-input"
                  style={{minHeight:"80px", resize:"vertical"}}
                  placeholder="The topic I need us to talk about is..."
                  value={inputStates.hearth || ""}
                  onChange={e => saveInput("hearth", e.target.value)}
                />
                <button className="ck-btn-ghost">Submit Your Topic</button>
              </div>
            </div>
          )}

          {/* THE LARDER */}
          {active === "larder" && (
            <div>
              <div className="ck-room-header">
                <p className="ck-room-label">◈ The Larder</p>
                <h2 className="ck-room-title">What we share, we multiply.</h2>
                <p className="ck-room-desc">
                  Bulk buys. Recipes passed down and recipes discovered. The practical abundance
                  of women who know that sharing is not losing — it's building.
                </p>
              </div>
              <div className="ck-coming-soon">
                <div className="ck-cs-icon">◈</div>
                <h3 className="ck-cs-title">The shelves are waiting to be filled.</h3>
                <p className="ck-cs-body">
                  Tell us what you want in The Larder — recipes, bulk-buy coordination,
                  food resources, something else entirely. This room belongs to you.
                </p>
                <textarea
                  className="ck-cs-input"
                  style={{minHeight:"80px", resize:"vertical"}}
                  placeholder="I'd love to see in The Larder..."
                  value={inputStates.larder || ""}
                  onChange={e => saveInput("larder", e.target.value)}
                />
                <button className="ck-btn-ghost">Share Your Idea</button>
              </div>
            </div>
          )}

          {/* THE APOTHECARY */}
          {active === "apothecary" && (
            <div>
              <div className="ck-room-header">
                <p className="ck-room-label">✿ The Apothecary</p>
                <h2 className="ck-room-title">What our grandmothers knew.</h2>
                <p className="ck-room-desc">
                  Herbal wisdom. Natural remedies. Family wellness passed hand to hand
                  the way it always should have been. What do you carry from your lineage?
                </p>
              </div>
              <div className="ck-coming-soon">
                <div className="ck-cs-icon">✿</div>
                <h3 className="ck-cs-title">The medicine hasn't been gathered yet.</h3>
                <p className="ck-cs-body">
                  What do you know? What did someone teach you that the world tried to make you forget?
                  Help us build this room from the ground up.
                </p>
                <textarea
                  className="ck-cs-input"
                  style={{minHeight:"80px", resize:"vertical"}}
                  placeholder="Something I carry from my lineage is..."
                  value={inputStates.apothecary || ""}
                  onChange={e => saveInput("apothecary", e.target.value)}
                />
                <button className="ck-btn-ghost">Offer Your Knowledge</button>
              </div>
            </div>
          )}

          {/* THE REUNION */}
          {active === "reunion" && (
            <div>
              <div className="ck-room-header">
                <p className="ck-room-label">◯ The Reunion</p>
                <h2 className="ck-room-title">Where the digital bond becomes real.</h2>
                <p className="ck-room-desc">
                  Monthly. In the park. Potluck and presence. You bring what you have.
                  We bring what we are. The children run. The food gets passed. The village shows itself.
                </p>
              </div>
              <div className="ck-coming-soon">
                <div className="ck-cs-icon">◯</div>
                <h3 className="ck-cs-title">The first Reunion is being planned.</h3>
                <p className="ck-cs-body">
                  Help us find the right time and place. Fill out the interest form
                  and we'll build the first gathering around what works for the village.
                </p>
                <input
                  className="ck-cs-input"
                  placeholder="Your city / neighborhood"
                  value={inputStates.reunion_city || ""}
                  onChange={e => saveInput("reunion_city", e.target.value)}
                />
                <input
                  className="ck-cs-input"
                  placeholder="Best day of the week for you"
                  value={inputStates.reunion_day || ""}
                  onChange={e => saveInput("reunion_day", e.target.value)}
                />
                <button className="ck-btn-ghost">Submit Interest</button>
              </div>
            </div>
          )}

        </main>
      </div>

      <footer className="ck-footer">
        <p className="ck-fname">D O T É A &nbsp; K I N S H I P</p>
      </footer>
    </div>
  );
}
