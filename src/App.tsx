import { useMemo, useState } from "react";
import type { ReactNode } from "react";

type IconName =
  | "sparkles"
  | "search"
  | "compass"
  | "code"
  | "create"
  | "play"
  | "gift"
  | "feather"
  | "cloud"
  | "music"
  | "video"
  | "book"
  | "game"
  | "people"
  | "shield"
  | "arrow"
  | "menu"
  | "close"
  | "globe"
  | "check";

const iconContent: Record<IconName, ReactNode> = {
  sparkles: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5 5.5-2.1Z" /></>,
  code: <><path d="m8 8-4 4 4 4M16 8l4 4-4 4m-3-7-2 6" /></>,
  create: <><path d="m14 4 6 6M4 20l4.3-1 10.4-10.4a2.1 2.1 0 0 0-3-3L5.3 16 4 20Z" /><path d="M12 20h8" /></>,
  play: <><path d="m9 6 10 6-10 6V6Z" /><circle cx="12" cy="12" r="9" /></>,
  gift: <><path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14" /><path d="M12 7H8.5a2.5 2.5 0 1 1 2.4-3.2L12 7Zm0 0h3.5a2.5 2.5 0 1 0-2.4-3.2L12 7Z" /></>,
  feather: <><path d="M20 4C11 4 5 8 5 15c0 2 1 4 3 5 7 0 11-6 12-16Z" /><path d="M4 21c3-5 7-8 12-11" /></>,
  cloud: <><path d="M7 18h10a4 4 0 0 0 .4-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9Z" /><path d="M12 12v7m-3-3 3 3 3-3" /></>,
  music: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>,
  video: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m10 9 5 3-5 3V9Z" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z" /><path d="M4 16h16M8 7h7" /></>,
  game: <><path d="M7 8h10a4 4 0 0 1 3.8 5l-1 3.2a2 2 0 0 1-3.3.8L14 14h-4l-2.5 3a2 2 0 0 1-3.3-.8l-1-3.2A4 4 0 0 1 7 8Z" /><path d="M7 10v4m-2-2h4m7-1h.01M18 13h.01" /></>,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1H3Zm12-11a3 3 0 1 0 0-6m1 9a6 6 0 0 1 5 6v1h-3" /></>,
  shield: <><path d="M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  arrow: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
  check: <path d="m5 12 4 4L19 6" />,
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconContent[name]}
    </svg>
  );
}

const departments: {
  name: string;
  description: string;
  icon: IconName;
  tone: string;
}[] = [
  { name: "VAMDOM AI", description: "Think, write, and build with AI.", icon: "sparkles", tone: "blue" },
  { name: "VAMDOM SEARCH", description: "A clearer way to find your next.", icon: "search", tone: "violet" },
  { name: "VAMDOM BROWSER", description: "Your space to explore the web.", icon: "compass", tone: "cyan" },
  { name: "VAMDOM CODE", description: "Make ideas real, one line at a time.", icon: "code", tone: "pink" },
  { name: "VAMDOM CREATE", description: "A canvas for whatever comes next.", icon: "create", tone: "orange" },
  { name: "VAMDOM WATCH", description: "Stories worth settling in for.", icon: "play", tone: "blue" },
  { name: "VAMDOM DATA REWARDS", description: "Rewards designed for connection.", icon: "gift", tone: "green" },
  { name: "VAMDOM LITE", description: "More of the web, using less data.", icon: "feather", tone: "cyan" },
  { name: "VAMDOM CLOUD", description: "Your work, ready when you are.", icon: "cloud", tone: "violet" },
  { name: "VAMDOM MUSIC", description: "A soundtrack for every kind of day.", icon: "music", tone: "pink" },
  { name: "VAMDOM VIDEO", description: "A place for your moving pictures.", icon: "video", tone: "orange" },
  { name: "VAMDOM ACADEMY", description: "Curiosity has room to grow.", icon: "book", tone: "green" },
  { name: "VAMDOM GAMES", description: "Play, pause, and play again.", icon: "game", tone: "blue" },
  { name: "VAMDOM SOCIAL", description: "Find your people and your signal.", icon: "people", tone: "violet" },
  { name: "VAMDOM SECURITY", description: "Privacy and protection by design.", icon: "shield", tone: "cyan" },
];

const highlights = [
  { number: "15", label: "departments envisioned" },
  { number: "01", label: "foundation stage" },
  { number: "0", label: "live connected services" },
];

function App() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const filteredDepartments = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return normalizedQuery
      ? departments.filter((department) =>
          `${department.name} ${department.description}`.toLowerCase().includes(normalizedQuery),
        )
      : departments;
  }, [query]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <a className="brand" href="#home" aria-label="VAMDOM home" onClick={closeMenu}>
          <span className="brand-mark"><Icon name="sparkles" size={23} /></span>
          <span>VAMDOM<span className="brand-period">.</span></span>
        </a>

        <div className="sidebar-label">YOUR NEXT STARTS HERE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-item nav-item-active" href="#home" onClick={closeMenu}>
            <Icon name="compass" /><span>Overview</span>
          </a>
          <a className="nav-item" href="#departments" onClick={closeMenu}>
            <Icon name="sparkles" /><span>Departments</span><span className="nav-count">15</span>
          </a>
          <a className="nav-item" href="#status" onClick={closeMenu}>
            <Icon name="globe" /><span>Build status</span>
          </a>
        </nav>

        <div className="sidebar-divider" />
        <div className="sidebar-label department-label">THE VAMDOM UNIVERSE</div>
        <nav className="department-nav" aria-label="Planned departments">
          {departments.map((department) => (
            <a key={department.name} href="#departments" className="department-nav-item" onClick={closeMenu}>
              <span className={`nav-dot dot-${department.tone}`} />
              <span>{department.name.replace("VAMDOM ", "")}</span>
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="preview-card">
            <span className="preview-card-icon"><Icon name="sparkles" size={17} /></span>
            <div>
              <strong>Early preview</strong>
              <p>VAMDOM is at the foundation stage.</p>
            </div>
            <span className="status-pulse" aria-label="Preview build active" />
          </div>
          <span className="sidebar-version">VAMDOM preview <span>·</span> v0.1</span>
        </div>
      </aside>

      {menuOpen && <button className="mobile-backdrop" onClick={closeMenu} aria-label="Close navigation" />}

      <div className="main-column">
        <header className="topbar">
          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
          <div className="breadcrumb"><span>VAMDOM</span><span className="breadcrumb-slash">/</span><strong>Overview</strong></div>
          <a className="topbar-status" href="#status"><span className="status-pulse" /> Preview build</a>
        </header>

        <main id="main">
          <section className="hero-section" id="home">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> A NEW DIGITAL UNIVERSE</div>
              <h1>More room<br />to <span className="gradient-word">imagine.</span></h1>
              <p className="hero-description">
                AI, creativity, discovery, and the open web — coming together in one place made for what’s next.
              </p>
              <div className="hero-actions">
                <a className="primary-button" href="#departments">
                  Explore the vision <Icon name="arrow" size={18} />
                </a>
                <a className="text-button" href="#status">See what’s in progress</a>
              </div>
              <div className="hero-footnote"><span className="tiny-sparkle">✳</span> The beginning of something big.</div>
            </div>

            <div className="hero-art" aria-label="Abstract VAMDOM platform preview artwork" role="img">
              <div className="art-glow" />
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="art-core"><div className="core-shine" /><Icon name="sparkles" size={42} /></div>
              <div className="float-chip chip-ai"><span className="chip-icon chip-blue"><Icon name="sparkles" size={15} /></span><span>AI, reimagined</span></div>
              <div className="float-chip chip-create"><span className="chip-icon chip-pink"><Icon name="create" size={15} /></span><span>Make something</span></div>
              <div className="float-chip chip-web"><span className="chip-icon chip-green"><Icon name="globe" size={15} /></span><span>Explore freely</span></div>
              <div className="art-caption"><span className="caption-dot" /> YOUR WORLD, IN PROGRESS</div>
              <span className="art-star star-one">✳</span>
              <span className="art-star star-two">✦</span>
            </div>

            <div className="hero-bottom-line">
              <span><span className="line-indicator" /> STAGE 01 <span className="line-divider">/</span> THE FOUNDATION</span>
              <span className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></span>
            </div>
          </section>

          <section className="intro-row" id="status">
            <div className="section-intro">
              <div className="eyebrow"><span className="eyebrow-line" /> BUILT WITH INTENTION</div>
              <h2>One platform.<br /><span>So many possibilities.</span></h2>
              <p>VAMDOM brings the tools and experiences people use every day under one roof. We’re starting with the foundation — and being clear about what’s here today.</p>
            </div>
            <div className="metrics-card" aria-label="Project status">
              {highlights.map((highlight, index) => (
                <div className="metric" key={highlight.label}>
                  <span className={`metric-number ${index === 0 ? "metric-accent" : ""}`}>{highlight.number}</span>
                  <span className="metric-label">{highlight.label}</span>
                </div>
              ))}
              <div className="metric-note"><Icon name="check" size={15} /><span>No mock services. Just the start.</span></div>
            </div>
          </section>

          <section className="departments-section" id="departments">
            <div className="departments-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> 15 WAYS TO EXPLORE</div>
                <h2>Meet the <span>departments.</span></h2>
                <p>Each one has a place in the VAMDOM vision. They’re planned, not launched — yet.</p>
              </div>
              <label className="department-search">
                <Icon name="search" size={18} />
                <input
                  type="search"
                  placeholder="Find a department"
                  aria-label="Find a department"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><Icon name="close" size={15} /></button>}
              </label>
            </div>
            {filteredDepartments.length > 0 ? (
              <div className="department-grid">
                {filteredDepartments.map((department, index) => (
                  <article className="department-card" key={department.name} style={{ animationDelay: `${Math.min(index, 8) * 35}ms` }}>
                    <div className={`department-icon icon-${department.tone}`}><Icon name={department.icon} size={21} /></div>
                    <div className="department-card-content">
                      <div className="department-title-row">
                        <h3>{department.name}</h3>
                        <span className="planned-label">Planned</span>
                      </div>
                      <p>{department.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-search">
                <Icon name="search" size={22} />
                <p>No departments match “{query}”.</p>
                <button onClick={() => setQuery("")}>Clear search</button>
              </div>
            )}
          </section>

          <section className="build-note">
            <div className="build-note-mark"><Icon name="sparkles" size={20} /></div>
            <div>
              <span className="build-note-kicker">A NOTE ON THIS PREVIEW</span>
              <p>This is the VAMDOM foundation and homepage. AI, browsing, rewards, and other services are not connected yet. We’ll build each with real integrations and clearly communicate any web-app limitations.</p>
            </div>
            <a href="#home" aria-label="Back to top"><Icon name="arrow" size={17} /></a>
          </section>
        </main>

        <footer className="footer">
          <a className="footer-brand" href="#home">VAMDOM<span>.</span></a>
          <span>Made for what’s next.</span>
          <span>Foundation preview <span className="footer-dot">·</span> 2026</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
