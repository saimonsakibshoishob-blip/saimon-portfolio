import { notFound } from "next/navigation";
import { projects } from "../../../data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.title} — Saimon Sakib Shoishob` : "Not found" };
}

export default async function Project({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <main id="main" style={{maxWidth:860,margin:"0 auto",padding:"2rem 1.25rem 6rem"}}>
      <p><a href="/#projects">Back to projects</a></p>
      <h1 className="case-title">{p.title}</h1>
      <p className="meta">{p.type}, {p.year}. Tools: {p.tools.join(", ")}</p>

      {p.embed ? (
        <iframe className="embed" src={p.embed} title={p.title} loading="lazy" allowFullScreen />
      ) : p.image ? (
        <img className="shot" src={p.image} alt={`Screenshot of ${p.title}`} />
      ) : null}

      <section><h2>The question</h2><p className="lead">{p.problem}</p></section>
      <section><h2>What I did</h2><p className="lead">{p.approach}</p></section>
      <section>
        <h2>What I found</h2>
        {p.code && <p><a href={p.code}>View code</a></p>}
        <ul className="findings">{p.findings.map((f, i) => <li key={i}>{f}</li>)}</ul>
      </section>
    </main>
  );
}
