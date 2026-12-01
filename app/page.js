
import {
  profile,
  education,
  philosophy,
  toolkit,
  experience,
  analysis,
  projects,
  certificates
} from "../data";

const links = [
  ["About", "about"],
  ["Analysis Work", "analysis-work"],
  ["Projects", "projects"],
  ["Certificates", "certificates"],
  ["Contact", "contact"]
];

function AnalysisIcon({ tag }) {
  const category = String(tag || "").toLowerCase();

  let graphic;

  if (category.includes("business")) {
    graphic = (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
      </>
    );
  } else if (
    category.includes("preparation") ||
    category.includes("data") ||
    category.includes("clean")
  ) {
    graphic = (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>
    );
  } else {
    graphic = (
      <>
        <path d="M4 20V4M4 20h17M8 16v-4M13 16V7M18 16v-7" />
      </>
    );
  }

  return (
    <span className="analysis-icon" aria-hidden="true">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {graphic}
      </svg>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <header className="top" id="top">
        <a href="#top" className="brand">
          {profile.name.split(" ")[0]}
        </a>
        <nav>
          {links.map(([l, id]) => (
            <a key={id} href={`#${id}`}>{l}</a>
          ))}
        </nav>
      </header>

      <main id="main">
        <section className="hero">
          <div>
            <p className="name">{profile.name}</p>
            <h1>{profile.role}</h1>
            <p className="loc">Based in {profile.location}</p>
            <p className="lead">{profile.intro}</p>
            <p className="cta">
              <a className="btn solid" href="#projects">View my work</a>
              <a className="btn solid" href="#contact">Contact me</a>
              <a className="btn solid" href={profile.resume}>Resume</a>
            </p>
          </div>

          {profile.portrait ? (
            <img
              className="portrait"
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
            />
          ) : (
            <div className="portrait ph" aria-hidden="true" />
          )}
        </section>

        <section id="about">
          <h2>About me</h2>

          <h3>Education</h3>
          {education.map((e, i) => (
            <p key={i} className="item">
              <span className="muted">{e.period}</span><br />
              <strong>{e.degree}</strong><br />
              {e.school}
            </p>
          ))}

          <h3>How I think</h3>
          <p className="lead">{philosophy.text}</p>
          <blockquote>{philosophy.quote}</blockquote>

          <h3>How I work</h3>
          <div className="grid3">
            {toolkit.map((t) => (
              <div key={t.group} className="card">
                <h4>{t.group}</h4>
                <ul>
                  {t.items.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <h3>Work experience</h3>
          <ol className="timeline">
            {experience.map((e, i) => (
              <li key={i}>
                <h4>{e.role}</h4>
                <p className="experience-org">{e.org} | {e.period}</p>
                <ul className="experience-details">
                  {e.note.split("\n").map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="analysis-work" className="alternate-section">
          <div className="section-heading">
            <h2>Analysis Work</h2>
            <p className="section-description">
              Business problems I've broken down with data
            </p>
          </div>

          <div className="analysis-grid">
            {analysis.map((a, i) => (
              <article key={i} className="card analysis-card">
                <div className="analysis-category">
                  <AnalysisIcon tag={a.tag} />
                  <span>{a.tag}</span>
                </div>

                <h3>{a.title}</h3>

                <p className="analysis-description">
                  <strong>Analysed:</strong> {a.analysed}
                </p>

                <div className="chips">
                  {a.skills.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects">
          <h2>My projects</h2>
          <p className="muted">
            Dashboards and analysis, with the full case study behind each one
          </p>

          {projects.map((p) => (
            <article key={p.slug} className="project">
              <div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <p className="muted">{p.tools.join(" · ")}</p>
                <ul className="stats">
                  {p.stats.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <p className="cta">
                  <a className="btn solid" href={`/work/${p.slug}`}>
                    Read case study
                  </a>
                  {p.code && (
                    <a className="btn" href={p.code}>View code</a>
                  )}
                </p>
              </div>

              {p.image ? (
                <img
                  className="shot"
                  src={p.image}
                  alt={`Screenshot of ${p.title}`}
                />
              ) : (
                <div className="shot ph" aria-hidden="true" />
              )}
            </article>
          ))}
        </section>

        <section id="certificates">
          <h2>Certificates</h2>

          <div className="certificate-grid">
            {certificates.map((c, i) => (
              <article key={i} className="certificate-card">
                {c.image && (
                  <div className="certificate-image-wrap">
                    <span className="certificate-badge">
                      <span className="certificate-check">✓</span>
                      COMPLETED
                    </span>
                    <img
                      className="certificate-thumb"
                      src={c.image}
                      alt={`${c.title} certificate`}
                    />
                  </div>
                )}

                <h4>{c.title}</h4>
                <p className="certificate-issuer">{c.issuer}</p>
                <p className="certificate-date">Issued: {c.issued}</p>

                {c.description && (
                  <p className="certificate-description">
                    {c.description}
                  </p>
                )}

                {(c.href || c.image) && (
                  <a
                    className="certificate-link"
                    href={c.href || c.image}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View credential ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Get in touch</h2>
          <p className="lead">
            Open to marketing and management trainee opportunities.
            If you have a role where data drives decisions, I'd like to hear about it.
          </p>

          <p className="cta">
            <a className="btn solid" href={`mailto:${profile.email}`}>Email me</a>
            <a className="btn solid" href={profile.linkedin}>LinkedIn</a>
            {profile.github && (
              <a className="btn solid" href={profile.github}>GitHub</a>
            )}
          </p>
        </section>
      </main>

      <footer>© 2026 {profile.name}</footer>
    </>
  );
}
