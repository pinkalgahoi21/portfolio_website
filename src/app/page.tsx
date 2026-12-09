import Image from "next/image";
import {
  Github,
  Linkedin,
  CodeXml,
  Mail,
  Phone,
  Download,
  MapPin,
  Layers,
  Webhook,
  Sprout,
  MailCheck,
  ChevronDown,
  Award,
  ExternalLink,
} from "lucide-react";
import {
  portfolio as p,
  basePath,
  siteUrl,
  type Project,
} from "../data/portfolio";
import { Header, CopyEmail, Section } from "../components/Interface";
import { Processor } from "../components/Processor";
function Social() {
  return (
    <div className="social">
      {(
        [
          [Github, "GitHub", p.links.GitHub],
          [Linkedin, "LinkedIn", p.links.LinkedIn],
          [CodeXml, "LeetCode", p.links.LeetCode],
          [Mail, "Email", "mailto:" + p.email],
        ] as const
      ).map(([Icon, label, url]) => (
        <a href={url} key={label} aria-label={label} title={label}>
          <Icon />
        </a>
      ))}
    </div>
  );
}
function Chips({ items }: { items: string[] }) {
  return (
    <div className="chips">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
function ProjectCard({ item: q, index }: { item: Project; index: number }) {
  const Icon = [Webhook, Sprout, MailCheck][index] ?? Webhook;
  return (
    <article className="project">
      <div className="projectTop">
        <div className="iconbox">
          <Icon />
        </div>
        <small>{q.date}</small>
      </div>
      <h3>{q.title}</h3>
      {q.subtitle && <small className="subtitle">{q.subtitle}</small>}
      <p>{q.pitch}</p>
      <Chips items={q.stack} />
      {(q.github || q.demo) && (
        <div className="projectLinks">
          {q.github && (
            <a
              className="btn"
              href={q.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github /> GitHub
            </a>
          )}
          {q.demo && (
            <a
              className="btn primary"
              href={q.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink /> Live Demo
            </a>
          )}
        </div>
      )}
      <details>
        <summary>
          Project details <ChevronDown />
        </summary>
        <ul>
          {q.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        {q.architecture && (
          <>
            <h4>Architecture</h4>
            <ol className="flow">
              {q.architecture.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ol>
          </>
        )}
      </details>
    </article>
  );
}
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: p.name,
            url: siteUrl,
            email: p.email,
            description: p.summary,
          }),
        }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" className="wrap">
        <section id="home" className="hero">
          <div>
            <span className="badge">
              <i />
              {p.status}
            </span>
            <h1>
              {p.name}
              <em>.</em>
            </h1>
            <p className="tag">{p.tagline}</p>
            <p className="value">{p.value}</p>
            <div className="actions">
              <a className="btn primary" href="#projects">
                <Layers /> View Projects
              </a>
              <a className="btn" href={basePath + p.links.resume} download>
                <Download /> Download Resume
              </a>
            </div>
            <div className="meta">
              <Social />
              <span>
                <MapPin /> {p.location}
              </span>
            </div>
          </div>
          <Processor />
        </section>
        <Section name="About">
          <div className="about">
            <div className="about-profile">
              <Image
                src={basePath + "/pinkal-gahoi.webp"}
                alt={p.name}
                width={96}
                height={96}
                unoptimized
              />
              <p>{p.summary}</p>
            </div>
            <aside>
              <h3>At a glance</h3>
              <dl>
                {[
                  ["Degree", p.education[0][1]],
                  ["University", p.education[0][0]],
                  ["CGPA", p.education[0][3].replace(/^CGPA:\s*/i, "")],
                  ["Graduation", p.education[0][2].slice(-4)],
                  ["Focus", "Backend, Distributed Systems & AI"],
                  ["LeetCode", "250 problems solved"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </Section>
        <Section name="Projects">
          <div className="projects">
            {p.projects.map((q, i) => (
              <ProjectCard key={q.title} item={q} index={i} />
            ))}
          </div>
        </Section>
        <Section name="Skills">
          <div className="skills">
            {Object.entries(p.skills).map(([k, v]) => (
              <article key={k} className={v.length > 6 ? "skills-wide" : undefined}>
                <h3>{k}</h3>
                <Chips items={v} />
              </article>
            ))}
          </div>
        </Section>
        <Section name="Education">
          <div className="timeline">
            {p.education.map(([school, degree, date, score]) => (
              <article key={degree}>
                <small>{date}</small>
                <h3>{degree}</h3>
                <p>{school}</p>
                <strong>{score}</strong>
              </article>
            ))}
          </div>
        </Section>
        <Section name="Certifications & Achievements" id="achievements">
          <div className="certs">
            {p.achievements.map((item) => (
              <article className="cert" key={item.title}>
                {item.kind === "cert" ? <Award /> : <CodeXml />}
                <div>
                  <small>{item.meta}</small>
                  <h3>{item.title}</h3>
                  {item.detail && <p>{item.detail}</p>}
                </div>
              </article>
            ))}
          </div>
        </Section>
        <Section name="Contact">
          <p>{p.contact}</p>
          <div className="actions">
            <a className="btn primary" href={"mailto:" + p.email}>
              <Mail />
              {p.email}
            </a>
            <CopyEmail />
            <a className="btn" href={"tel:" + p.phone.replace(/\s/g, "")}>
              <Phone aria-hidden="true" /> {p.phone}
            </a>
          </div>
          <Social />
        </Section>
      </main>
      <footer>
        <div className="wrap">
          © {new Date().getFullYear()} {p.name}
          <span>Built with Next.js &amp; Tailwind</span>
        </div>
      </footer>
    </>
  );
}
