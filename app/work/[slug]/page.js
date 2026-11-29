
import { notFound } from "next/navigation";
import { projects } from "../../../data";

export default async function ProjectPage({ params }) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <header className="top">
        <a href="/" className="brand">
          SAIMON
        </a>

        <nav>
          <a href="/#projects">All Projects</a>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="section-block">
          <a className="btn outline" href="/#projects">
            ← Back to Projects
          </a>

          <div className="section-heading">
            <p className="section-kicker">
              {project.type} · {project.year}
            </p>

            <h1>{project.title}</h1>

            <p className="section-description">
              {project.summary}
            </p>
          </div>

          {project.image && (
            <div className="project-visual">
              <img
                className="shot"
                src={project.image}
                alt={`Preview of ${project.title}`}
              />
            </div>
          )}

          <div className="project-content">
            <div className="subsection-heading">
              <p className="section-kicker">PROJECT OVERVIEW</p>
              <h2>The Problem</h2>
            </div>

            <p>{project.problem}</p>

            <div className="subsection-heading">
              <p className="section-kicker">MY APPROACH</p>
              <h2>How I Built It</h2>
            </div>

            <p>{project.approach}</p>

            <div className="subsection-heading">
              <p className="section-kicker">KEY TAKEAWAYS</p>
              <h2>Findings</h2>
            </div>

            <ul className="stats">
              {project.findings.map((finding, index) => (
                <li key={index}>{finding}</li>
              ))}
            </ul>

            <div className="subsection-heading">
              <p className="section-kicker">PROJECT DETAILS</p>
              <h2>Tools & Technologies</h2>
            </div>

            <div className="chips">
              {project.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>

            <div className="subsection-heading">
              <p className="section-kicker">PROJECT HIGHLIGHTS</p>
              <h2>At a Glance</h2>
            </div>

            <ul className="stats">
              {project.stats.map((stat, index) => (
                <li key={index}>{stat}</li>
              ))}
            </ul>

            {project.embed && (
              <div className="subsection-heading">
                <p className="section-kicker">LIVE PROJECT</p>
                <h2>Explore the Dashboard</h2>

                <iframe
                  src={project.embed}
                  title={`${project.title} dashboard`}
                  width="100%"
                  height="600"
                  style={{ border: 0, borderRadius: "12px" }}
                  allowFullScreen
                />
              </div>
            )}

            <div className="cta">
              {project.code && (
                <a
                  className="btn solid"
                  href={project.code}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Source Code
                </a>
              )}

              <a className="btn outline" href="/#projects">
                Back to Portfolio
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Saimon Sakib. All rights reserved.</p>
      </footer>
    </>
  );
}
