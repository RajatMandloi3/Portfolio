import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import data from "./data.json";
import "./style.css";
const { profile, roles, projects } = data;
const allSkills = [
  ...new Set([
    ...roles.flatMap((r) => r.skills),
    "CI/CD",
    "Artificial Intelligence",
    "Model Context Protocol (MCP)",
  ]),
];
function App() {
  const [path, setPath] = useState(location.pathname);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(null);
  const role = roles.find((r) => "/" + r.id === path);
  const resumePage = path === "/resumes";
  const unknown = path !== "/" && !role && !resumePage;
  useEffect(() => {
    const fn = () => {
      setPath(location.pathname);
      setFilter("all");
      setExpanded(null);
    };
    addEventListener("popstate", fn);
    return () => removeEventListener("popstate", fn);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);
  useEffect(() => {
    document.title =
      (role?.title || "Software Engineer") + " | " + profile.name;
  }, [role]);
  function go(e, url) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    history.pushState({}, "", url);
    setPath(url);
    setFilter("all");
    setExpanded(null);
    setMenu(false);
    window.scrollTo(0, 0);
  }
  const link = (url, label, cls = "") => (
    <a className={cls} href={url} onClick={(e) => go(e, url)}>
      {label}
    </a>
  );
  const resume = (r) => "/resumes/" + r.id + ".pdf";
  const visible = role
    ? role.projects
    : filter === "all"
      ? [0, 1, 2, 3]
      : roles.find((r) => r.id === filter).projects;
  return (
    <>
      <header>
        <div className="navwrap">
          {link("/", "rm.", "logo")}
          <button
            className="mobile"
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
          >
            Menu
          </button>
          <nav className={menu ? "show" : ""}>
            {link("/", "Home")}
            {link("/resumes", "Resumes")}
            <a
              href={resumePage ? "/#work" : "#work"}
              onClick={() => setMenu(false)}
            >
              Work
            </a>
            <a href="#contact" onClick={() => setMenu(false)}>
              Contact
            </a>
          </nav>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </div>
      </header>
      <main>
        {unknown && <p>Page not found. {link("/", "Return home")}</p>}
        {!resumePage && !unknown && (
          <>
            <section className="hero">
              <div>
                <span className="eyebrow">
                  ● INDORE, INDIA / SOFTWARE ENGINEER
                </span>
                <h1>
                  {role ? (
                    role.title
                  ) : (
                    <>
                      Building digital experiences{" "}
                      <em>that work beautifully.</em>
                    </>
                  )}
                </h1>
                <p>
                  {role
                    ? role.summary
                    : "I’m Rajat Mandloi, a Senior Full Stack Developer with 4+ years of experience building scalable applications across gaming and eCommerce."}
                </p>
                <div className="actions">
                  <a
                    className="primary"
                    href={role ? resume(role) : profile.resume}
                    download
                  >
                    Download resume ↓
                  </a>
                  <a className="secondary" href="#work">
                    Explore work ↗
                  </a>
                </div>
              </div>
              <div className="orb">
                <div className="ring" />
                <div className="ring inner" />
                <strong>
                  RM<em>.</em>
                </strong>
                <span className="float one">React.js</span>
                <span className="float two">Node.js</span>
                <span className="float three">PostgreSQL</span>
                <span className="float four">AWS</span>
                <span className="float five">AI Integrations</span>
              </div>
            </section>
            <div className="strip">
              <span>4.5+ YEARS EXPERIENCE</span>
              <span>10+ PROVABLY FAIR GAMES</span>
              <span>5+ AUTH MECHANISMS</span>
            </div>
          </>
        )}
        {!unknown && (
          <section id="profiles">
            <div className="eyebrow">01 / PROFESSIONAL PROFILES</div>
            <h2>
              {resumePage
                ? "Choose a resume."
                : "One developer. Multiple expertise."}
            </h2>
            <p>
              Explore a role-specific profile or download its tailored resume.
            </p>
            <div className="grid roles">
              {roles.map((r, i) => (
                <article key={r.id} className={role === r ? "selected" : ""}>
                  <small>0{i + 1} / SPECIALIZATION</small>
                  <h3>{r.title}</h3>
                  <p>{r.summary}</p>
                  <div className="actions">
                    {link("/" + r.id, "View profile ↗", "secondary")}
                    <a href={resume(r)} target="_blank" rel="noreferrer">
                      View PDF
                    </a>
                    <a href={resume(r)} download>
                      ↓ PDF
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p>
              <a href={profile.resume} target="_blank" rel="noreferrer">
                View original full stack resume ↗
              </a>
            </p>
          </section>
        )}
        {!resumePage && !unknown && (
          <>
            <section id="work">
              <div className="eyebrow">02 / SELECTED WORK</div>
              <h2>Projects & experience.</h2>
              {!role && (
                <div className="actions filters">
                  {[{ id: "all", title: "All" }, ...roles].map((r) => (
                    <button
                      key={r.id}
                      className={filter === r.id ? "active" : ""}
                      onClick={() => setFilter(r.id)}
                    >
                      {r.title}
                    </button>
                  ))}
                </div>
              )}
              <div className="grid projects">
                {visible.map((i) => {
                  const p = projects[i];
                  return (
                    <article key={i}>
                      <div className="art">
                        <svg viewBox="0 0 300 100" aria-hidden="true">
                          <g stroke="currentColor" fill="none" opacity=".6">
                            <path d="M25 25L150 50 275 25M25 75L150 50 275 75" />
                            <rect
                              x="120"
                              y="30"
                              width="60"
                              height="40"
                              rx="8"
                            />
                            {[25, 275].flatMap((x) =>
                              [25, 75].map((y) => (
                                <circle key={x + "," + y} cx={x} cy={y} r="9" />
                              )),
                            )}
                          </g>
                        </svg>
                      </div>
                      <small>
                        {p.category} {p.duration && " · " + p.duration}
                      </small>
                      <h3>{p.name}</h3>
                      <p>{p.points[0]}</p>
                      <button
                        aria-expanded={expanded === i}
                        onClick={() => setExpanded(expanded === i ? null : i)}
                      >
                        {expanded === i ? "Hide details" : "View case study ↗"}
                      </button>
                      {expanded === i && (
                        <ul>
                          {p.points.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      )}
                      {p.url && (
                        <p>
                          <a href={p.url} target="_blank" rel="noreferrer">
                            Project website ↗
                          </a>
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
            <section>
              <div className="eyebrow">03 / TOOLKIT</div>
              <h2>Technologies I work with.</h2>
              <div className="chips">
                {(role ? role.skills : allSkills).map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </section>
            <section>
              <div className="eyebrow">04 / CAREER</div>
              <h2>Professional journey.</h2>
              <div className="grid">
                <article>
                  <small>AUG 2022 – PRESENT</small>
                  <h3>Senior Full Stack Developer</h3>
                  <p>Gammastack Services Pvt. Limited</p>
                  <p>
                    Gaming integrations, crypto payments, authorization, rewards
                    and leaderboard systems.
                  </p>
                </article>
                <article>
                  <small>JAN 2022 – MAY 2022</small>
                  <h3>Software Development Intern</h3>
                  <p>Systango</p>
                  <p>
                    Next.js auction management system, JavaScript Ping Pong game
                    and responsive UI development.
                  </p>
                </article>
                <article>
                  <small>EDUCATION</small>
                  <h3>MCA · 2022</h3>
                  <p>DAVV, Indore</p>
                  <h3>B.Sc · 2019</h3>
                  <p>Govt. Holkar Science College, Indore</p>
                </article>
              </div>
            </section>
          </>
        )}
        <section id="contact" className="contact">
          <div className="eyebrow">LET’S CONNECT</div>
          <h2>
            Let's build something <em>meaningful.</em>
          </h2>
          <p>{profile.email}</p>
          <div className="actions">
            <a className="primary" href={"mailto:" + profile.email}>
              Email me ↗
            </a>
            <a
              className="secondary"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              className="secondary"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </section>
      </main>
      <footer>
        © {new Date().getFullYear()} {profile.name}{" "}
        <a href="#">Back to top ↑</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
