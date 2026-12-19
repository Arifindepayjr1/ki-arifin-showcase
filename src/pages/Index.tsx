import avatar from "../assets/avatar.jpg";
import { plates } from "../components/Plates";
import { education, languages, profile, skills, softSkills, work } from "../data/profile";

const tabs = [
  ["Work", "#work"],
  ["Skills", "#skills"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

const Index = () => (
  <>
    <header className="cover">
      <a className="owner" href="#top">{profile.name}</a>
      <nav aria-label="Sections">
        {tabs.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
    </header>

    <main id="top" className="paper">
      <section className="sheet opening">
        <div>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          {profile.about.map((p) => <p key={p}>{p}</p>)}
          <p className="actions">
            <a className="button" href={profile.cv} download>Download my CV</a>
            <a href={profile.github} target="_blank" rel="noreferrer">See my GitHub</a>
          </p>
        </div>
        <div className="portrait">
          <img src={avatar} alt="Ki Arifin" width={960} height={1280} />
          <span className="stamp">Open to work</span>
        </div>
      </section>

      <section id="work" className="sheet">
        <h2>Work on the books</h2>
        {work.map((w) => (
          <article key={w.id} className="entry">
            <div className="when">
              <time>{w.period}</time>
              <span>{w.kind}</span>
            </div>
            <div>
              <h3>{w.title}</h3>
              <p className="role">{w.role}</p>
              <ul>{w.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <p className="stack">{w.stack.join(", ")}</p>
              <p className="actions">
                {w.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                ))}
              </p>
            </div>
            <div className="plate">{plates[w.id]}</div>
          </article>
        ))}
      </section>

      <section id="skills" className="sheet">
        <h2>Skills on account</h2>
        <dl className="rows">
          {[...skills, ["With people", softSkills] as const].map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.map((i) => <span key={i}>{i}</span>)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="education" className="sheet">
        <h2>Education and languages</h2>
        <dl className="rows">
          <div>
            <dt>{education.period}</dt>
            <dd className="study">
              <strong>{education.degree}</strong>
              {education.major}<br />{education.school}
            </dd>
          </div>
          {languages.map(([name, level]) => (
            <div key={name}><dt>{name}</dt><dd>{level}</dd></div>
          ))}
        </dl>
      </section>
    </main>

    <footer id="contact" className="back">
      <div>
        <h2>Let's open an account</h2>
        <p>Have a project or a role in mind? Write or call. I'm in {profile.location}.</p>
      </div>
      <address>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={`tel:${profile.phone.replace(/ /g, "")}`}>{profile.phone}</a>
        <a href={profile.github} target="_blank" rel="noreferrer">github.com/Arifindepayjr1</a>
        <a href={profile.cv} download>Download my CV (PDF)</a>
      </address>
    </footer>
  </>
);

export default Index;
